import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const StudentDetailsScreen = () => {
  const [selectedStatus, setSelectedStatus] = useState('Update Status');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isStudentDropdownOpen, setIsStudentDropdownOpen] = useState(false);
  const [progressValue, setProgressValue] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [currentAssignment, setCurrentAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [managerCompany, setManagerCompany] = useState(null);
  const { user } = useAuth();
  const { navigate } = useNavigation();

  useEffect(() => {
    loadManagerData();
  }, []);

  const loadManagerData = async () => {
    try {
      setLoading(true);
      // Get the correct UserID - handle both PascalCase and camelCase
      const userId = user?.UserID ?? user?.userID ?? user?.id;
      
      if (!userId) {
        console.warn('StudentDetailsScreen: No UserID found');
        setLoading(false);
        return;
      }

      // Load manager's companies
      const companies = await apiService.getCompaniesByManager(userId);
      console.log('StudentDetailsScreen: Companies loaded:', companies);
      
      if (companies && companies.length > 0) {
        const firstCompany = companies[0];
        setManagerCompany(firstCompany);
        
        // Load all assignments for this company
        const companyId = firstCompany.companyID ?? firstCompany.CompanyID;
        const companyAssignments = await apiService.getAssignmentsByCompany(companyId);
        console.log('StudentDetailsScreen: Assignments loaded:', companyAssignments);
        
        // Filter active assignments (status 1 = Assigned, 2 = In Progress)
        const activeAssignments = (companyAssignments || []).filter(a => {
          const status = a.status ?? a.Status ?? 0;
          return status === 1 || status === 2; // Only show Assigned or In Progress
        });
        
        // Normalize assignments
        const normalizedAssignments = activeAssignments.map(a => ({
          assignmentID: a.assignmentID ?? a.AssignmentID,
          studentID: a.studentID ?? a.StudentID,
          companyID: a.companyID ?? a.CompanyID,
          studentName: a.studentName ?? a.StudentName,
          companyName: a.companyName ?? a.CompanyName,
          status: a.status ?? a.Status ?? 1,
          progress: a.progress ?? a.Progress ?? 0,
          assignedDate: a.assignedDate ?? a.AssignedDate,
          startDate: a.startDate ?? a.StartDate,
          endDate: a.endDate ?? a.EndDate,
          certificateIssued: a.certificateIssued ?? a.CertificateIssued ?? false,
        }));
        
        setAssignments(normalizedAssignments);
        
        // Set first assignment as current if available
        if (normalizedAssignments.length > 0) {
          setCurrentAssignment(normalizedAssignments[0]);
        }
      }
    } catch (error) {
      console.error('StudentDetailsScreen: Error loading data:', error);
      Alert.alert('Error', 'Failed to load assignments. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = ['In-Progress', 'Completed'];

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
    setIsDropdownOpen(false);
  };

  const handleUpdateProgress = async () => {
    if (!currentAssignment) {
      Alert.alert('Error', 'No student assignment selected.');
      return;
    }

    if (selectedStatus === 'Update Status') {
      Alert.alert('Error', 'Please select a status');
      return;
    }

    try {
      setUpdating(true);
      
      const assignmentId = currentAssignment.assignmentID;
      let newStatus = currentAssignment.status;
      let newProgress = currentAssignment.progress;

      if (selectedStatus === 'In-Progress') {
        const progress = parseInt(progressValue, 10);
        const currentProgress = currentAssignment.progress ?? 0;
        
        if (isNaN(progress)) {
          Alert.alert('Error', 'Please enter a valid progress value');
          setUpdating(false);
          return;
        }
        
        if (progress <= currentProgress) {
          Alert.alert('Error', `Progress must be greater than current progress (${currentProgress}%). Please enter a value between ${currentProgress + 1}% and 100%`);
          setUpdating(false);
          return;
        }
        
        if (progress > 100) {
          Alert.alert('Error', 'Progress cannot exceed 100%. Please enter a value between ' + (currentProgress + 1) + '% and 100%');
          setUpdating(false);
          return;
        }
        
        newStatus = 2; // In Progress
        newProgress = progress;
      } else if (selectedStatus === 'Completed') {
        newStatus = 3; // Completed
        newProgress = 100;
      }

      // Update assignment - Use PascalCase for C# backend
      const updatedAssignment = {
        AssignmentID: assignmentId,
        StudentID: currentAssignment.studentID,
        CompanyID: currentAssignment.companyID,
        StudentName: currentAssignment.studentName,
        CompanyName: currentAssignment.companyName,
        AssignedDate: currentAssignment.assignedDate,
        StartDate: currentAssignment.startDate,
        EndDate: currentAssignment.endDate,
        Status: newStatus,
        Progress: newProgress,
        CertificateIssued: currentAssignment.certificateIssued ?? false,
      };

      await apiService.updateAssignment(assignmentId, updatedAssignment);

      // Update local state
      const updated = {
        ...currentAssignment,
        status: newStatus,
        progress: newProgress,
      };
      setCurrentAssignment(updated);

      // Update assignments list
      setAssignments(prevAssignments =>
        prevAssignments.map(a => 
          a.assignmentID === assignmentId ? updated : a
        )
      );

      Alert.alert('Success', selectedStatus === 'Completed' 
        ? 'Internship marked as completed!' 
        : `Progress updated to ${newProgress}%`);
      
      // Reset form
      setSelectedStatus('Update Status');
      setProgressValue('');
    } catch (error) {
      console.error('StudentDetailsScreen: Error updating progress:', error);
      Alert.alert('Error', 'Failed to update progress. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  const handleIssueCertificate = async () => {
    if (!currentAssignment) {
      Alert.alert('Error', 'No assignment selected');
      return;
    }

    if (currentAssignment.status !== 3) {
      Alert.alert('Error', 'Internship must be completed before issuing certificate');
      return;
    }
    
    try {
      setUpdating(true);
      
      // Update assignment to mark certificate as issued
      const assignmentId = currentAssignment.assignmentID;
      const updatedAssignment = {
        AssignmentID: assignmentId,
        StudentID: currentAssignment.studentID,
        CompanyID: currentAssignment.companyID,
        StudentName: currentAssignment.studentName,
        CompanyName: currentAssignment.companyName,
        AssignedDate: currentAssignment.assignedDate,
        StartDate: currentAssignment.startDate,
        EndDate: currentAssignment.endDate,
        Status: currentAssignment.status,
        Progress: currentAssignment.progress,
        CertificateIssued: true,
      };

      await apiService.updateAssignment(assignmentId, updatedAssignment);

      // Update student's certificate status
      const studentId = currentAssignment.studentID;
      const student = await apiService.getStudent(studentId);
      
      if (student) {
        const updatedStudent = {
          StudentID: student.studentID ?? student.StudentID,
          UserID: student.userID ?? student.UserID,
          Name: student.name ?? student.Name,
          RegNo: student.regNo ?? student.RegNo,
          Technology: student.technology ?? student.Technology,
          HasShownInterest: student.hasShownInterest ?? student.HasShownInterest,
          AssignedCompanyID: student.assignedCompanyID ?? student.AssignedCompanyID,
          AssignedCompanyName: student.assignedCompanyName ?? student.AssignedCompanyName,
          InternshipStatus: student.internshipStatus ?? student.InternshipStatus,
          CertificateStatus: 3, // Issued
        };
        
        await apiService.updateStudent(studentId, updatedStudent);
      }

      // Update local state
      setCurrentAssignment({
        ...currentAssignment,
        certificateIssued: true,
      });

      Alert.alert('Success', 'Certificate issued successfully!');
    } catch (error) {
      console.error('StudentDetailsScreen: Error issuing certificate:', error);
      Alert.alert('Error', 'Failed to issue certificate. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#667EEA" />
        <Text style={styles.loadingText}>Loading assignments...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigate('ManagerDashboard')}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Student Details</Text>
      </View>

      {/* Student Selection Dropdown */}
      {assignments.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Student Assignment</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setIsStudentDropdownOpen(!isStudentDropdownOpen)}
          >
            <Text style={styles.dropdownText}>
              {currentAssignment?.studentName ?? 'Select Student'}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
          
          {isStudentDropdownOpen && (
            <View style={styles.dropdownOptions}>
              {assignments.map((assignment) => (
                <TouchableOpacity
                  key={assignment.assignmentID}
                  style={[
                    styles.dropdownOption,
                    currentAssignment?.assignmentID === assignment.assignmentID && styles.selectedOption
                  ]}
                  onPress={() => {
                    setCurrentAssignment(assignment);
                    setIsStudentDropdownOpen(false);
                    setSelectedStatus('Update Status');
                    setProgressValue('');
                  }}
                >
                  <Text style={[
                    styles.dropdownOptionText,
                    currentAssignment?.assignmentID === assignment.assignmentID && styles.selectedOptionText
                  ]}>
                    {assignment.studentName} - {assignment.progress}%
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      )}

      {/* Student Information Table */}
      <View style={styles.tableContainer}>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Student Name</Text>
          <Text style={styles.tableValue}>
            {currentAssignment?.studentName || 'No assignment'}
          </Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Company</Text>
          <Text style={styles.tableValue}>
            {currentAssignment?.companyName || 'Not assigned'}
          </Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Status</Text>
          <Text style={styles.tableValue}>
            {(() => {
              const status = currentAssignment?.status ?? 0;
              if (status === 1) return 'Assigned';
              if (status === 2) return 'In Progress';
              if (status === 3) return 'Completed';
              return 'Not assigned';
            })()}
          </Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Progress</Text>
          <Text style={styles.tableValue}>
            {currentAssignment?.progress ?? 0}%
          </Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Certificate</Text>
          <View style={styles.certificateStatusContainer}>
            <Text style={[
              styles.tableValue,
              currentAssignment?.certificateIssued && styles.certificateIssuedText
            ]}>
              {currentAssignment?.certificateIssued ? 'Issued ✓' : 'Not Issued'}
            </Text>
            {currentAssignment?.certificateIssued && (
              <View style={styles.certificateBadge}>
                <Text style={styles.certificateBadgeIcon}>🎓</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* No Assignment Message */}
      {assignments.length === 0 && (
        <View style={styles.noAssignmentContainer}>
          <Text style={styles.noAssignmentText}>
            No active student assignments found. Students need to be assigned to your company before you can update their progress.
          </Text>
          <TouchableOpacity 
            style={styles.backToDashboardButton}
            onPress={() => navigate('ManagerDashboard')}
          >
            <Text style={styles.backToDashboardText}>Back to Dashboard</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Update Status Section */}
      {currentAssignment && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Update Status</Text>
        
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <Text style={styles.dropdownText}>{selectedStatus}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>

        {isDropdownOpen && (
          <View style={styles.dropdownOptions}>
            {statusOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.dropdownOption}
                onPress={() => handleStatusSelect(option)}
              >
                <Text style={styles.dropdownOptionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {selectedStatus === 'In-Progress' && (
          <View style={styles.progressInputContainer}>
            <Text style={styles.progressLabel}>
              Progress (Current: {currentAssignment?.progress ?? 0}%):
            </Text>
            <TextInput
              style={styles.progressInput}
              placeholder={`Enter progress (${(currentAssignment?.progress ?? 0) + 1}% - 100%)`}
              placeholderTextColor="#999"
              value={progressValue}
              onChangeText={setProgressValue}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>
              Progress must be greater than {currentAssignment?.progress ?? 0}% and less than or equal to 100%
            </Text>
          </View>
        )}
        </View>
      )}

      {/* Action Buttons */}
      {currentAssignment && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.updateButton, updating && styles.disabledButton]} 
            onPress={handleUpdateProgress}
            disabled={updating}
          >
            <Text style={styles.buttonText}>
              {updating ? 'Updating...' : 'Update Progress'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.uploadButton,
              (currentAssignment?.status !== 3 || updating || currentAssignment?.certificateIssued) && styles.disabledButton,
              currentAssignment?.certificateIssued && styles.certificateIssuedButton
            ]} 
            onPress={handleIssueCertificate}
            disabled={currentAssignment?.status !== 3 || updating || currentAssignment?.certificateIssued}
          >
            <Text style={[
              styles.buttonText,
              (currentAssignment?.status !== 3 || updating || currentAssignment?.certificateIssued) && styles.disabledButtonText
            ]}>
              {currentAssignment?.certificateIssued 
                ? '✓ Certificate Issued' 
                : updating 
                  ? 'Issuing...' 
                  : 'Issue Certificate'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Footer Text */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Certification of completion</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#667EEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  tableContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tableLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  tableValue: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  section: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#666',
  },
  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxHeight: 200,
  },
  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  selectedOption: {
    backgroundColor: '#F0F7FF',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionText: {
    color: '#667EEA',
    fontWeight: '600',
  },
  buttonContainer: {
    marginHorizontal: 20,
    marginTop: 30,
  },
  updateButton: {
    backgroundColor: '#667EEA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  uploadButton: {
    backgroundColor: '#667EEA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
  progressInputContainer: {
    marginTop: 15,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  progressInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
    fontStyle: 'italic',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  disabledButtonText: {
    color: '#999',
  },
  noAssignmentContainer: {
    backgroundColor: '#FFF3CD',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  noAssignmentText: {
    fontSize: 16,
    color: '#856404',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22,
  },
  backToDashboardButton: {
    backgroundColor: '#667EEA',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  backToDashboardText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  certificateStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  certificateIssuedText: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  certificateBadge: {
    marginLeft: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  certificateBadgeIcon: {
    fontSize: 14,
  },
  certificateIssuedButton: {
    backgroundColor: '#4CAF50',
  },
});

export default StudentDetailsScreen;
