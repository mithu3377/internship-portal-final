import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const AssignStudentScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompanyId, setSelectedCompanyId] = useState('');
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { navigate } = useNavigation();

  useEffect(() => {
    loadData();
  }, []);

  // Reload students when company selection changes
  useEffect(() => {
    if (companies.length > 0) { // Only reload after companies are loaded
      if (selectedCompanyId) {
        loadStudentsForCompany(selectedCompanyId);
      } else {
        loadAllAvailableStudents();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCompanyId]);

  const loadData = async () => {
    try {
      setLoading(true);
      console.log('AssignStudentScreen: Starting to load data...');
      
      // Load all companies
      const allCompanies = await apiService.getCompanies();
      console.log('AssignStudentScreen: Companies loaded:', allCompanies);
      console.log('AssignStudentScreen: Companies type:', typeof allCompanies);
      console.log('AssignStudentScreen: Is array?', Array.isArray(allCompanies));
      
      // Ensure companies is an array
      const companiesArray = Array.isArray(allCompanies) ? allCompanies : (allCompanies ? [allCompanies] : []);
      console.log('AssignStudentScreen: Companies array length:', companiesArray.length);
      setCompanies(companiesArray);
      
      // Always load all available students initially (not filtered by company)
      // This allows admin to see all students who have shown interest
      await loadAllAvailableStudents();
    } catch (error) {
      console.error('AssignStudentScreen: Error loading data:', error);
      console.error('AssignStudentScreen: Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      Alert.alert('Error', `Failed to load data: ${error.message || 'Please try again.'}`);
      setCompanies([]);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const loadStudentsForCompany = async (companyId) => {
    try {
      setLoading(true);
      console.log('AssignStudentScreen: Loading students for company:', companyId);
      
      // Load students filtered by company interest
      const studentsApi = await apiService.getAvailableStudentsByCompany(parseInt(companyId));
      
      console.log('AssignStudentScreen: Loaded students for company:', studentsApi);
      console.log('AssignStudentScreen: Students type:', typeof studentsApi);
      console.log('AssignStudentScreen: Is array?', Array.isArray(studentsApi));
      
      // Ensure studentsApi is an array
      const studentsArray = Array.isArray(studentsApi) ? studentsApi : (studentsApi ? [studentsApi] : []);
      
      // Normalize student data
      const normalized = studentsArray.map(s => ({
        studentID: s.studentID ?? s.StudentID,
        userID: s.userID ?? s.UserID,
        name: s.name ?? s.Name,
        regNo: s.regNo ?? s.RegNo,
        technology: s.technology ?? s.Technology,
        hasShownInterest: s.hasShownInterest ?? s.HasShownInterest ?? (s.internshipStatus ?? s.InternshipStatus) === 1,
        interestCompanyID: s.interestCompanyID ?? s.InterestCompanyID ?? null,
        assignedCompanyID: s.assignedCompanyID ?? s.AssignedCompanyID ?? null,
        internshipStatus: s.internshipStatus ?? s.InternshipStatus,
        certificateStatus: s.certificateStatus ?? s.CertificateStatus,
      }));

      console.log('AssignStudentScreen: Normalized students for company:', normalized.length);
      setStudents(normalized);
    } catch (error) {
      console.error('AssignStudentScreen: Error loading students for company:', error);
      console.error('AssignStudentScreen: Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      Alert.alert('Error', 'Failed to load students for this company. Please try again.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const loadAllAvailableStudents = async () => {
    try {
      setLoading(true);
      console.log('AssignStudentScreen: Loading all available students');
      
      // Load all available students (no company filter)
      const studentsApi = await apiService.getAvailableStudents();
      
      console.log('AssignStudentScreen: Loaded all available students:', studentsApi);
      console.log('AssignStudentScreen: Students type:', typeof studentsApi);
      console.log('AssignStudentScreen: Is array?', Array.isArray(studentsApi));
      
      // Ensure studentsApi is an array
      const studentsArray = Array.isArray(studentsApi) ? studentsApi : (studentsApi ? [studentsApi] : []);
      
      // Normalize student data
      const normalized = studentsArray.map(s => ({
        studentID: s.studentID ?? s.StudentID,
        userID: s.userID ?? s.UserID,
        name: s.name ?? s.Name,
        regNo: s.regNo ?? s.RegNo,
        technology: s.technology ?? s.Technology,
        hasShownInterest: s.hasShownInterest ?? s.HasShownInterest ?? (s.internshipStatus ?? s.InternshipStatus) === 1,
        interestCompanyID: s.interestCompanyID ?? s.InterestCompanyID ?? null,
        assignedCompanyID: s.assignedCompanyID ?? s.AssignedCompanyID ?? null,
        internshipStatus: s.internshipStatus ?? s.InternshipStatus,
        certificateStatus: s.certificateStatus ?? s.CertificateStatus,
      }));

      console.log('AssignStudentScreen: Normalized students:', normalized.length);
      setStudents(normalized);
    } catch (error) {
      console.error('AssignStudentScreen: Error loading all available students:', error);
      console.error('AssignStudentScreen: Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      Alert.alert('Error', 'Failed to load students. Please try again.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (student) => {
    if (!selectedCompanyId) {
      Alert.alert('Error', 'Please select a company first');
      return;
    }

    try {
      // Find the selected company - handle both camelCase and PascalCase
      const companyId = parseInt(selectedCompanyId);
      const company = companies.find(c => 
        (c.companyID ?? c.CompanyID) === companyId
      );
      
      if (!company) {
        Alert.alert('Error', 'Company not found');
        return;
      }

      // Check if company has available slots - handle both camelCase and PascalCase
      const currentInternships = company.currentInternships ?? company.CurrentInternships ?? 0;
      const maxInternships = company.maxInternships ?? company.MaxInternships ?? 0;
      
      if (currentInternships >= maxInternships) {
        Alert.alert('Error', 'Company has no available slots');
        return;
      }

      // Create assignment - Use camelCase for JSON serialization (backend converts to PascalCase)
      const now = new Date();
      const endDate = new Date(now);
      endDate.setMonth(now.getMonth() + 3); // 3 months internship
      
      const assignmentData = {
        studentID: student.studentID ?? student.StudentID,
        companyID: company.companyID ?? company.CompanyID,
        studentName: student.name ?? student.Name,
        companyName: company.name ?? company.Name,
        assignedDate: now.toISOString(),
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
        status: 1, // Assigned
        progress: 0,
        certificateIssued: false,
      };

      // Create assignment - backend automatically updates student and company
      await apiService.createAssignment(assignmentData);

      // Remove assigned student from list immediately
      setStudents(prevStudents => 
        prevStudents.filter(s => 
          (s.studentID || s.StudentID) !== (student.studentID || student.StudentID)
        )
      );

      // Update companies list - remove company if it's now full
      const newCurrentInternships = currentInternships + 1;
      const companyIdForState = company.companyID ?? company.CompanyID;
      
      if (newCurrentInternships >= maxInternships) {
        // Company is now full, remove it from list
        setCompanies(prevCompanies =>
          prevCompanies.filter(c => 
            (c.companyID ?? c.CompanyID) !== companyIdForState
          )
        );
        // Reset selection if the selected company is now full
        if (selectedCompanyId === companyIdForState.toString()) {
          setSelectedCompanyId('');
        }
      } else {
        // Update company's current internships count in state
        setCompanies(prevCompanies =>
          prevCompanies.map(c => {
            const cId = c.companyID ?? c.CompanyID;
            if (cId === companyIdForState) {
              return { ...c, currentInternships: newCurrentInternships };
            }
            return c;
          })
        );
      }

      Alert.alert('Success', 'Student assigned successfully!', [
        { text: 'OK' }
      ]);

      // Reset selection if company is still available
      if (newCurrentInternships < maxInternships) {
        // Reload students for the selected company after assignment
        if (selectedCompanyId) {
          await loadStudentsForCompany(selectedCompanyId);
        } else {
          await loadAllAvailableStudents();
        }
      } else {
        // Company is full, clear selection and reload all students
        setSelectedCompanyId('');
        await loadAllAvailableStudents();
      }
    } catch (error) {
      console.error('AssignStudentScreen: Error assigning student:', error);
      Alert.alert('Error', 'Failed to assign student. Please try again.');
    }
  };

  const handleReject = async (student) => {
    if (!selectedCompanyId) {
      Alert.alert('Error', 'Please select a company first');
      return;
    }

    Alert.alert(
      'Reject Student',
      `Are you sure you want to reject ${student.name || student.Name}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: async () => {
            try {
              // Update student - mark as rejected for this company
              // Set InternshipStatus to 0 (Not Assigned) and clear interest - Use camelCase for JSON serialization
              const updatedStudent = {
                studentID: student.studentID || student.StudentID,
                userID: student.userID || student.UserID,
                name: student.name || student.Name,
                regNo: student.regNo || student.RegNo,
                technology: student.technology || student.Technology,
                hasShownInterest: false, // Clear interest
                interestCompanyID: null, // Clear interest in this company
                interestShownDate: null,
                internshipStatus: 0, // Not Assigned
                assignedCompanyID: null,
                assignedCompanyName: null,
                certificateStatus: student.certificateStatus || student.CertificateStatus || 1,
              };
              
              await apiService.updateStudent(student.studentID || student.StudentID, updatedStudent);

              // Remove rejected student from list immediately
              setStudents(prevStudents => 
                prevStudents.filter(s => 
                  (s.studentID || s.StudentID) !== (student.studentID || student.StudentID)
                )
              );

              Alert.alert('Success', 'Student rejected successfully!', [
                { text: 'OK' }
              ]);

              // Reload students for the selected company after rejection
              if (selectedCompanyId) {
                await loadStudentsForCompany(selectedCompanyId);
              } else {
                await loadAllAvailableStudents();
              }
            } catch (error) {
              console.error('AssignStudentScreen: Error rejecting student:', error);
              Alert.alert('Error', 'Failed to reject student. Please try again.');
            }
          }
        }
      ]
    );
  };

  // `students` already filtered and normalized above
  const studentsWithInterest = students;
  
  console.log('AssignStudentScreen: Total students from API:', students.length);
  console.log('AssignStudentScreen: Students with interest data:', studentsWithInterest);
  
  // Filter companies with available slots - handle both camelCase and PascalCase
  // Ensure companies is an array before filtering
  const companiesArray = Array.isArray(companies) ? companies : [];
  const availableCompanies = companiesArray.filter(company => {
    const isActive = company.isActive ?? company.IsActive ?? true;
    const currentInternships = company.currentInternships ?? company.CurrentInternships ?? 0;
    const maxInternships = company.maxInternships ?? company.MaxInternships ?? 0;
    return isActive && currentInternships < maxInternships;
  });

  const filteredStudents = studentsWithInterest.filter(student =>
    (student.regNo || student.RegNo || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (student.name || student.Name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#667EEA" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigate('AdminDashboard')}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search By Reg No or Name"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Company Selection */}
      <View style={styles.companySelectionContainer}>
        <Text style={styles.sectionTitle}>Select Company for Assignment</Text>
        {availableCompanies.length === 0 ? (
          <View style={styles.emptyCompanyContainer}>
            <Text style={styles.emptyCompanyText}>No companies available</Text>
            <Text style={styles.emptyCompanySubtext}>Please add companies first</Text>
          </View>
        ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.companyScrollView}>
          {availableCompanies.map((company, index) => {
            const companyId = company.companyID ?? company.CompanyID ?? company.id;
            const companyIdStr = companyId?.toString() ?? `company-${index}`;
            const isSelected = selectedCompanyId === companyIdStr;
            // Use a unique key - combine ID with index as fallback
            const uniqueKey = companyId ? `company-${companyId}` : `company-${index}`;
            
            return (
              <TouchableOpacity
                key={uniqueKey}
                style={[
                  styles.companyCard,
                  isSelected && styles.selectedCompanyCard
                ]}
                onPress={() => setSelectedCompanyId(companyIdStr)}
              >
                <Text style={[
                  styles.companyName,
                  isSelected && styles.selectedCompanyName
                ]}>
                  {company.name ?? company.Name}
                </Text>
                <Text style={[
                  styles.companyArea,
                  isSelected && styles.selectedCompanyArea
                ]}>
                  {company.area ?? company.Area}
                </Text>
                <Text style={[
                  styles.companySlots,
                  isSelected && styles.selectedCompanySlots
                ]}>
                  Remain {(company.maxInternships ?? company.MaxInternships ?? 0) - (company.currentInternships ?? company.CurrentInternships ?? 0)}/{(company.maxInternships ?? company.MaxInternships ?? 0)} slots
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        )}
      </View>

      {/* Student List */}
      <ScrollView style={styles.listContainer}>
        {filteredStudents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {selectedCompanyId 
                ? 'No students interested in this company' 
                : 'No students with interest'}
            </Text>
            <Text style={styles.emptySubtext}>
              {selectedCompanyId 
                ? 'Select a different company or wait for students to show interest' 
                : 'Students need to show interest first'}
            </Text>
          </View>
        ) : (
          filteredStudents.map((student, index) => {
            const studentId = student.studentID ?? student.StudentID;
            // Use a unique key - combine ID with index as fallback
            const uniqueKey = studentId ? `student-${studentId}` : `student-${index}`;
            
            return (
            <View key={uniqueKey} style={styles.studentCard}>
              <View style={styles.cardContent}>
                <Text style={styles.studentName}>{student.name || student.Name}</Text>
                <Text style={styles.aridNumber}>{student.regNo || student.RegNo}</Text>
                <Text style={styles.technology}>{student.technology || student.Technology}</Text>
              </View>
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[
                    styles.rejectButton,
                    !selectedCompanyId && styles.disabledButton
                  ]}
                  onPress={() => handleReject(student)}
                  disabled={!selectedCompanyId}
                >
                  <Text style={[
                    styles.rejectButtonText,
                    !selectedCompanyId && styles.disabledButtonText
                  ]}>
                    Reject
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.assignButton,
                    !selectedCompanyId && styles.disabledButton
                  ]}
                  onPress={() => handleAssign(student)}
                  disabled={!selectedCompanyId}
                >
                  <Text style={[
                    styles.assignButtonText,
                    !selectedCompanyId && styles.disabledButtonText
                  ]}>
                    Assign
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            );
          })
        )}
      </ScrollView>
    </View>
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
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 15,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  filterButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    fontSize: 20,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  studentCard: {
    backgroundColor: '#667EEA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  aridNumber: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 2,
  },
  technology: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rejectButton: {
    backgroundColor: '#FF4444',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  rejectButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  assignButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  assignButtonText: {
    color: '#667EEA',
    fontSize: 14,
    fontWeight: 'bold',
  },
  companySelectionContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  companyScrollView: {
    marginTop: 5,
  },
  companyCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    marginRight: 10,
    minWidth: 120,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCompanyCard: {
    backgroundColor: '#667EEA',
    borderColor: '#667EEA',
  },
  companyName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  selectedCompanyName: {
    color: '#FFFFFF',
  },
  companyArea: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  selectedCompanyArea: {
    color: '#FFFFFF',
    opacity: 0.9,
  },
  companySlots: {
    fontSize: 11,
    color: '#999',
  },
  selectedCompanySlots: {
    color: '#FFFFFF',
    opacity: 0.8,
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  disabledButtonText: {
    color: '#999',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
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
  emptyCompanyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  emptyCompanyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptyCompanySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default AssignStudentScreen;
