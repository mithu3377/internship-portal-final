import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  ActivityIndicator,
  FlatList,
  Modal,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService';

const StudentDetailsScreen = () => {
  const [selectedStatus, setSelectedStatus] = useState('Update Status');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isStudentDropdownOpen, setIsStudentDropdownOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [progressValue, setProgressValue] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [, setManagerCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  
  const { user } = useAuth();
  const { navigate, getParams } = useNavigation();

  useEffect(() => {
    // Get selected company from navigation params
    const params = getParams('StudentDetailsScreen');
    const selectedCompany = params?.selectedCompany;
    if (selectedCompany) {
      console.log('StudentDetailsScreen: Using selected company from params:', selectedCompany.name ?? selectedCompany.Name);
      loadManagerData(selectedCompany);
    } else {
      loadManagerData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadManagerData = useCallback(async (selectedCompany = null) => {
    const managerId = user?.UserID ?? user?.userID ?? user?.id;
    if (!managerId) {
      setLoading(false);
      return;
    }

    // Check if user is a manager, if not redirect to appropriate dashboard
    if (user?.role !== 'manager') {
      if (user?.role === 'student') {
        navigate('StudentDashboard');
        return;
      } else if (user?.role === 'admin') {
        navigate('AdminDashboard');
        return;
      }
    }

    try {
      setLoading(true);
      setError(null);
      
      // If company is provided from params, use it directly
      if (selectedCompany) {
        const normalizedCompany = {
          ...selectedCompany,
          id: selectedCompany.companyID ?? selectedCompany.CompanyID ?? selectedCompany.id,
          name: selectedCompany.name ?? selectedCompany.Name ?? 'Unknown Company',
        };
        setManagerCompany(normalizedCompany);
        
        // Get assignments for this company
        const companyId = normalizedCompany.id;
        const companyAssignments = await apiService.getAssignmentsByCompany(companyId);
        const normalizedAssignments = (companyAssignments || []).map((assignment) => ({
          ...assignment,
          id: assignment.id ?? assignment.assignmentID ?? assignment.AssignmentID,
          assignmentID: assignment.assignmentID ?? assignment.AssignmentID ?? assignment.id,
          studentName: assignment.studentName ?? assignment.StudentName ?? assignment.Name ?? 'Unknown Student',
          companyName: assignment.companyName ?? assignment.CompanyName ?? normalizedCompany.name,
          studentId: assignment.studentId ?? assignment.StudentID,
          companyId: assignment.companyId ?? assignment.CompanyID ?? companyId,
          status: assignment.status ?? assignment.Status ?? 0,
          progress: assignment.progress ?? assignment.Progress ?? 0,
          startDate: assignment.startDate ?? assignment.StartDate,
          endDate: assignment.endDate ?? assignment.EndDate,
          certificateIssued: assignment.certificateIssued ?? assignment.CertificateIssued ?? false,
        }));

        setAssignments(normalizedAssignments);
        setLoading(false);
        return;
      }

      // Fallback: If no company provided, load first company (backward compatibility)
      // Get companies managed by this manager
      const companies = await apiService.getCompaniesByManager(managerId);
      if (companies && companies.length > 0) {
        const company = companies[0];
        const normalizedCompany = {
          ...company,
          id: company.companyID ?? company.CompanyID ?? company.id,
          name: company.name ?? company.Name ?? 'Unknown Company',
        };
        setManagerCompany(normalizedCompany);
        
        // Get assignments for this company
        const companyId = normalizedCompany.id;
        const companyAssignments = await apiService.getAssignmentsByCompany(companyId);
        const normalizedAssignments = (companyAssignments || []).map((assignment) => ({
          ...assignment,
          id: assignment.id ?? assignment.assignmentID ?? assignment.AssignmentID,
          assignmentID: assignment.assignmentID ?? assignment.AssignmentID ?? assignment.id,
          studentName: assignment.studentName ?? assignment.StudentName ?? assignment.Name ?? 'Unknown Student',
          companyName: assignment.companyName ?? assignment.CompanyName ?? normalizedCompany.name,
          studentId: assignment.studentId ?? assignment.StudentID,
          companyId: assignment.companyId ?? assignment.CompanyID ?? companyId,
          status: assignment.status ?? assignment.Status ?? 0,
          progress: assignment.progress ?? assignment.Progress ?? 0,
          startDate: assignment.startDate ?? assignment.StartDate,
          endDate: assignment.endDate ?? assignment.EndDate,
          certificateIssued: assignment.certificateIssued ?? assignment.CertificateIssued ?? false,
        }));

        setAssignments(normalizedAssignments);
      } else {
        setAssignments([]);
      }
    } catch (err) {
      console.error('Error loading manager data:', err);
      setError('Failed to load student data');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  }, [user, navigate]);

  const activeAssignments = assignments.filter(assignment => {
    const status = assignment.status ?? assignment.Status ?? 0;
    // Status 1 = Assigned, 2 = In Progress, 3 = Completed (include completed to show certificate status)
    return status === 1 || status === 2 || status === 3;
  });

  // Set default selected student on first load
  useEffect(() => {
    if (activeAssignments.length > 0 && !selectedStudentId) {
      setSelectedStudentId(activeAssignments[0]?.id);
    }
  }, [activeAssignments]);

  // Get current assignment based on selected student
  const currentAssignment = activeAssignments.find(a => a.id === selectedStudentId) || activeAssignments[0];

  const handleStudentSelect = (assignmentId) => {
    setSelectedStudentId(assignmentId);
    setIsStudentDropdownOpen(false);
    setIsDropdownOpen(false); // Close status dropdown
    setSelectedStatus('Update Status'); // Reset status selection when changing student
    setProgressValue(''); // Reset progress value
  };

  const statusOptions = ['In-Progress', 'Completed', 'Left'];

  const getStatusLabel = (statusValue) => {
    switch (statusValue) {
      case 1:
        return 'Assigned';
      case 2:
        return 'In Progress';
      case 3:
        return 'Completed';
      case 4:
        return 'Left';
      default:
        if (typeof statusValue === 'string') {
          return statusValue.replace(/_/g, ' ');
        }
        return 'Not assigned';
    }
  };

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
    setIsDropdownOpen(false);
    setIsStudentDropdownOpen(false);
  };

  const getAssignmentId = (assignment) =>
    assignment?.id || assignment?.assignmentID || assignment?.AssignmentID;

  const markStudentLeft = async ({ skipUpdatingState = false } = {}) => {
    if (!currentAssignment) {
      Alert.alert('Error', 'No assignment selected');
      return;
    }

    try {
      if (!skipUpdatingState) {
        setUpdating(true);
      }
      const assignmentId = getAssignmentId(currentAssignment);
      // Use camelCase for JSON serialization (backend converts to PascalCase)
      await apiService.updateAssignment(assignmentId, {
        assignmentID: assignmentId,
        studentID: currentAssignment.studentId ?? currentAssignment.StudentID,
        companyID: currentAssignment.companyId ?? currentAssignment.CompanyID,
        studentName: currentAssignment.studentName ?? currentAssignment.StudentName,
        companyName: currentAssignment.companyName ?? currentAssignment.CompanyName,
        assignedDate: currentAssignment.assignedDate ?? currentAssignment.AssignedDate,
        startDate: currentAssignment.startDate ?? currentAssignment.StartDate,
        endDate: new Date().toISOString(),
        status: 4, // Left
        progress: currentAssignment.progress ?? currentAssignment.Progress ?? 0,
        certificateIssued: currentAssignment.certificateIssued ?? currentAssignment.CertificateIssued ?? false,
      });

      Alert.alert('Success', 'Student marked as left!');
      loadManagerData();
    } catch (err) {
      console.error('Error marking student left:', err);
      Alert.alert('Error', 'Failed to mark student as left. Please try again.');
    } finally {
      if (!skipUpdatingState) {
        setUpdating(false);
      }
    }
  };

  const handleUpdateProgress = async () => {
    if (!currentAssignment) {
      Alert.alert('Error', 'No student assignment found. Please ensure students are assigned to your company first.');
      return;
    }

    if (selectedStatus === 'Update Status') {
      Alert.alert('Error', 'Please select a status');
      return;
    }

    try {
      setUpdating(true);

      if (selectedStatus === 'In-Progress') {
        const progress = parseInt(progressValue, 10);
        const currentProgress = currentAssignment?.progress ?? currentAssignment?.Progress ?? 0;
        
        if (isNaN(progress)) {
          Alert.alert('Error', 'Please enter a valid progress value');
          return;
        }
        
        if (progress <= currentProgress) {
          Alert.alert('Error', `Progress must be greater than current progress (${currentProgress}%)`);
          return;
        }
        
        if (progress >= 100) {
          Alert.alert('Error', 'Progress must be less than 100%. Use "Completed" status to mark as finished.');
          return;
        }

        // Update assignment progress - Status 2 = In Progress
        // Use camelCase for JSON serialization (backend converts to PascalCase)
        const assignmentId = getAssignmentId(currentAssignment);
        await apiService.updateAssignment(assignmentId, {
          assignmentID: assignmentId,
          studentID: currentAssignment.studentId ?? currentAssignment.StudentID,
          companyID: currentAssignment.companyId ?? currentAssignment.CompanyID,
          studentName: currentAssignment.studentName ?? currentAssignment.StudentName,
          companyName: currentAssignment.companyName ?? currentAssignment.CompanyName,
          assignedDate: currentAssignment.assignedDate ?? currentAssignment.AssignedDate,
          startDate: currentAssignment.startDate ?? currentAssignment.StartDate,
          endDate: currentAssignment.endDate ?? currentAssignment.EndDate,
          status: 2, // In Progress
          progress: progress,
          certificateIssued: currentAssignment.certificateIssued ?? currentAssignment.CertificateIssued ?? false,
        });

        Alert.alert('Success', `Progress updated to ${progress}%`);
      } else if (selectedStatus === 'Completed') {
        // Complete the internship - Status 3 = Completed
        // Use camelCase for JSON serialization (backend converts to PascalCase)
        const assignmentId = getAssignmentId(currentAssignment);
        await apiService.updateAssignment(assignmentId, {
          assignmentID: assignmentId,
          studentID: currentAssignment.studentId ?? currentAssignment.StudentID,
          companyID: currentAssignment.companyId ?? currentAssignment.CompanyID,
          studentName: currentAssignment.studentName ?? currentAssignment.StudentName,
          companyName: currentAssignment.companyName ?? currentAssignment.CompanyName,
          assignedDate: currentAssignment.assignedDate ?? currentAssignment.AssignedDate,
          startDate: currentAssignment.startDate ?? currentAssignment.StartDate,
          endDate: new Date().toISOString(),
          status: 3, // Completed
          progress: currentAssignment.progress ?? currentAssignment.Progress ?? 100,
          certificateIssued: currentAssignment.certificateIssued ?? currentAssignment.CertificateIssued ?? false,
        });

        Alert.alert('Success', 'Internship marked as completed!');
      } else if (selectedStatus === 'Left') {
        await markStudentLeft({ skipUpdatingState: true });
        return;
      }

      // Refresh data
      loadManagerData();
      
    } catch (err) {
      console.error('Error updating progress:', err);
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

    const status = currentAssignment.status ?? currentAssignment.Status ?? 0;
    if (status !== 3) {
      Alert.alert('Error', 'Internship must be completed before issuing certificate');
      return;
    }

    try {
      setUpdating(true);
      
      // Create certificate
      const assignmentId = getAssignmentId(currentAssignment);
      const studentId = currentAssignment.studentId ?? currentAssignment.StudentID;
      const companyId = currentAssignment.companyId ?? currentAssignment.CompanyID;
      const certificateData = {
        assignmentId,
        studentId,
        companyId,
        studentName: currentAssignment.studentName,
        companyName: currentAssignment.companyName,
        issueDate: new Date().toISOString(),
        duration: '3 months',
        skillsAcquired: 'Various technical skills',
        projectDescription: 'Internship project completion',
        isVerified: true,
      };

      await apiService.createCertificate(certificateData);
      
      // Update assignment to mark certificate as issued
      // Use camelCase for JSON serialization (backend converts to PascalCase)
      await apiService.updateAssignment(assignmentId, {
        assignmentID: assignmentId,
        studentID: currentAssignment.studentId ?? currentAssignment.StudentID,
        companyID: currentAssignment.companyId ?? currentAssignment.CompanyID,
        studentName: currentAssignment.studentName ?? currentAssignment.StudentName,
        companyName: currentAssignment.companyName ?? currentAssignment.CompanyName,
        assignedDate: currentAssignment.assignedDate ?? currentAssignment.AssignedDate,
        startDate: currentAssignment.startDate ?? currentAssignment.StartDate,
        endDate: currentAssignment.endDate ?? currentAssignment.EndDate,
        status: currentAssignment.status ?? currentAssignment.Status ?? 3,
        progress: currentAssignment.progress ?? currentAssignment.Progress ?? 100,
        certificateIssued: true,
      });
      
    Alert.alert('Success', 'Certificate issued successfully!');
      
      // Refresh data
      loadManagerData();
      
    } catch (err) {
      console.error('Error issuing certificate:', err);
      Alert.alert('Error', 'Failed to issue certificate. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  const handleMarkStudentLeftButton = async () => {
    await markStudentLeft();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667EEA" />
        <Text style={styles.loadingText}>Loading student details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadManagerData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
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

      {/* Student Information Table */}
      <View style={styles.tableContainer}>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Student Name</Text>
          {activeAssignments.length > 0 ? (
            <View style={styles.dropdownContainer}>
              <TouchableOpacity
                style={styles.studentDropdown}
                onPress={() => {
                  setIsStudentDropdownOpen(!isStudentDropdownOpen);
                  setIsDropdownOpen(false); // Close status dropdown when opening student dropdown
                }}
              >
                <Text style={styles.studentDropdownText}>
                  {currentAssignment?.studentName || 'Select Student'}
                </Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.tableValue}>
              {currentAssignment?.studentName || 'No assignment'}
            </Text>
          )}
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
            {getStatusLabel(currentAssignment?.status ?? currentAssignment?.Status)}
          </Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Progress</Text>
          <Text style={styles.tableValue}>
            {currentAssignment?.progress || 0}%
          </Text>
        </View>
      </View>

      {/* No Assignment Message */}
      {!currentAssignment && (
        <View style={styles.noAssignmentContainer}>
          <Text style={styles.noAssignmentText}>
            No student assignments found. Students need to be assigned to your company before you can update their progress.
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
          onPress={() => {
            setIsDropdownOpen(!isDropdownOpen);
            setIsStudentDropdownOpen(false); // Close student dropdown when opening status dropdown
          }}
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
            <Text style={styles.progressLabel}>Progress:</Text>
            <TextInput
              style={styles.progressInput}
              placeholder="Enter progress percentage"
              placeholderTextColor="#999"
              value={progressValue}
              onChangeText={setProgressValue}
              keyboardType="numeric"
            />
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
              styles.leftButton,
              updating && styles.disabledButton
            ]}
            onPress={handleMarkStudentLeftButton}
            disabled={updating}
          >
            <Text style={styles.buttonText}>
              {updating ? 'Updating...' : 'Mark Student Left'}
            </Text>
          </TouchableOpacity>
          
          {/* Certificate Section - Show button if completed but not issued, show icon if issued */}
          {(currentAssignment?.status ?? currentAssignment?.Status) === 3 && (
            <>
              {currentAssignment?.certificateIssued ?? currentAssignment?.CertificateIssued ? (
                // Certificate Issued - Show Certificate Icon
                <View style={styles.certificateIconContainer}>
                  <View style={styles.certificateIcon}>
                    <Text style={styles.certificateIconEmoji}>🏆</Text>
                  </View>
                  <Text style={styles.certificateIconText}>Certificate Issued</Text>
                </View>
              ) : (
                // Certificate Not Issued - Show Button
                <TouchableOpacity 
                  style={[
                    styles.uploadButton,
                    updating && styles.disabledButton
                  ]} 
                  onPress={handleIssueCertificate}
                  disabled={updating}
                >
                  <Text style={[
                    styles.buttonText,
                    updating && styles.disabledButtonText
                  ]}>
                    {updating ? 'Issuing...' : 'Issue Certificate'}
                  </Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      )}

      {/* Footer Text */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Certification of completion</Text>
      </View>

      {/* Student Dropdown Modal */}
      <Modal
        visible={isStudentDropdownOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsStudentDropdownOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsStudentDropdownOpen(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.studentDropdownOptions}>
              <FlatList
                data={activeAssignments}
                keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                renderItem={({ item: assignment }) => (
                  <TouchableOpacity
                    style={[
                      styles.studentDropdownOption,
                      selectedStudentId === assignment.id && styles.studentDropdownOptionSelected
                    ]}
                    onPress={() => handleStudentSelect(assignment.id)}
                  >
                    <Text style={[
                      styles.studentDropdownOptionText,
                      selectedStudentId === assignment.id && styles.studentDropdownOptionTextSelected
                    ]}>
                      {assignment.studentName}
                    </Text>
                    {selectedStudentId === assignment.id && (
                      <Text style={styles.checkmarkText}>✓</Text>
                    )}
                  </TouchableOpacity>
                )}
                nestedScrollEnabled={true}
              />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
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
  dropdownContainer: {
    flex: 1,
  },
  studentDropdown: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    minHeight: 40,
  },
  studentDropdownText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    maxWidth: 400,
    maxHeight: '60%',
  },
  studentDropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
    maxHeight: 300,
    overflow: 'hidden',
  },
  studentDropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  studentDropdownOptionSelected: {
    backgroundColor: '#F0F7FF',
  },
  studentDropdownOptionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  studentDropdownOptionTextSelected: {
    color: '#667EEA',
    fontWeight: '600',
  },
  checkmarkText: {
    fontSize: 16,
    color: '#667EEA',
    fontWeight: 'bold',
    marginLeft: 8,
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
  },
  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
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
  leftButton: {
    backgroundColor: '#FF6B6B',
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
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  disabledButtonText: {
    color: '#999',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF5722',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#667EEA',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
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
  certificateIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  certificateIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  certificateIconEmoji: {
    fontSize: 40,
  },
  certificateIconText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
});

export default StudentDetailsScreen;
