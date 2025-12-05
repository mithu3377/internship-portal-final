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

const InternshipRequestScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [availableCompanies, setAvailableCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);
  const [studentData, setStudentData] = useState(null);
  const { user } = useAuth();
  const { navigate } = useNavigation();

  useEffect(() => {
    loadStudentStatus();
    loadCompanies();
  }, []);

  const loadStudentStatus = async () => {
    try {
      // Get the correct UserID - handle both PascalCase and camelCase
      const userId = user?.UserID ?? user?.userID ?? user?.id;
      
      if (!userId) {
        console.warn('InternshipRequest: No UserID found in user object:', user);
        setStudentData(null);
        setHasApplied(false);
        return;
      }
      
      // Get the student record to check if they've already applied
      // Try by UserID first (most reliable)
      let currentStudent = null;
      try {
        currentStudent = await apiService.getStudentByUserId(userId);
        // Ensure it's an object, not an array
        if (Array.isArray(currentStudent)) {
          currentStudent = currentStudent[0] || null;
        }
      } catch (err) {
        // If not found by UserID, try to find in all students
        const students = await apiService.getStudents();
        currentStudent = students.find(s => {
          const sUserId = s.userID ?? s.UserID;
          return sUserId === userId;
        });
      }
      
      if (currentStudent) {
        setStudentData(currentStudent);
        // Check if student has already applied (HasShownInterest = true OR InternshipStatus >= 1)
        const alreadyApplied = 
          (currentStudent.hasShownInterest === true || currentStudent.HasShownInterest === true) ||
          (currentStudent.internshipStatus >= 1 || currentStudent.InternshipStatus >= 1);
        setHasApplied(alreadyApplied);
        console.log('InternshipRequest: Student has already applied:', alreadyApplied);
      } else {
        // No student profile exists - allow showing interest to create one
        setStudentData(null);
        setHasApplied(false);
        console.log('InternshipRequest: No student profile found - allowing interest to be shown');
      }
    } catch (error) {
      console.error('InternshipRequest: Error loading student status:', error);
      // On error, don't block - allow showing interest
      setStudentData(null);
      setHasApplied(false);
    }
  };

  const loadCompanies = async () => {
    try {
      setLoading(true);
      console.log('InternshipRequest: Loading companies...');
      
      // Get all companies
      const companies = await apiService.getCompanies();
      console.log('InternshipRequest: Companies loaded:', companies);
      console.log('InternshipRequest: Companies type:', typeof companies);
      console.log('InternshipRequest: Is array?', Array.isArray(companies));
      
      // Ensure companies is an array
      const companiesArray = Array.isArray(companies) ? companies : (companies ? [companies] : []);
      
      // Filter companies with available slots
      const available = companiesArray.filter(company => {
        const currentInternships = company.currentInternships ?? company.CurrentInternships ?? 0;
        const maxInternships = company.maxInternships ?? company.MaxInternships ?? 0;
        const hasAvailableSlots = currentInternships < maxInternships;
        const isActive = company.isActive === undefined || company.isActive === true || company.IsActive === true;
        const result = isActive && hasAvailableSlots;
        console.log(`Company ${company.companyID || company.CompanyID}: isActive=${isActive}, hasSlots=${hasAvailableSlots}, show=${result}`);
        return result;
      });
      
      console.log('InternshipRequest: Total companies:', companiesArray.length);
      console.log('InternshipRequest: Available companies:', available.length);
      setAvailableCompanies(available);
    } catch (error) {
      console.error('InternshipRequest: Error loading companies:', error);
      Alert.alert('Error', 'Failed to load companies. Please try again.');
      setAvailableCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (companyId) => {
    try {
      // Check if student has already applied
      if (hasApplied) {
        Alert.alert(
          'Already Applied',
          'You have already applied for an internship. Each student can only apply once.',
          [{ text: 'OK' }]
        );
        return;
      }

      console.log('InternshipRequest: Showing interest for company:', companyId);
      
      // Get the correct UserID - handle both PascalCase and camelCase
      const userId = user?.UserID ?? user?.userID ?? user?.id;
      
      if (!userId) {
        Alert.alert(
          'Error',
          'User ID not found. Please log out and log back in.',
          [{ text: 'OK' }]
        );
        return;
      }
      
      // Get the student record: try by UserID first (most reliable)
      let currentStudent = null;
      try {
        currentStudent = await apiService.getStudentByUserId(userId);
        if (Array.isArray(currentStudent)) {
          currentStudent = currentStudent[0] || null;
        }
      } catch (err) {
        // If not found by UserID, try to find in all students
        const students = await apiService.getStudents();
        currentStudent = students.find(s => {
          const sUserId = s.userID ?? s.UserID;
          return sUserId === userId;
        });
      }
      
      console.log('InternshipRequest: Current student found:', currentStudent);
      
      if (currentStudent) {
        // Double-check: Prevent if already applied
        const alreadyApplied = 
          (currentStudent.hasShownInterest === true || currentStudent.HasShownInterest === true) ||
          (currentStudent.internshipStatus >= 1 || currentStudent.InternshipStatus >= 1);
        
        if (alreadyApplied) {
          Alert.alert(
            'Already Applied',
            'You have already applied for an internship. Each student can only apply once.',
            [{ text: 'OK' }]
          );
          setHasApplied(true);
          return;
        }

        // Update existing student's interest status
        // Ensure UserID is correct - use the one from currentStudent or fallback to userId
        const studentUserId = currentStudent.userID ?? currentStudent.UserID ?? userId;
        
        const updatedStudent = {
          StudentID: currentStudent.studentID ?? currentStudent.StudentID,
          UserID: studentUserId,
          Name: currentStudent.name ?? currentStudent.Name,
          RegNo: currentStudent.regNo ?? currentStudent.RegNo,
          Technology: currentStudent.technology ?? currentStudent.Technology,
          HasShownInterest: true,
          InterestCompanyID: companyId, // Track which company student is interested in
          InterestShownDate: new Date().toISOString(), // Track when interest was shown
          InternshipStatus: 1, // 1 = Shown Interest
          AssignedCompanyID: null,
          AssignedCompanyName: null,
          CertificateStatus: currentStudent.certificateStatus ?? currentStudent.CertificateStatus ?? 1,
        };
        
        const studentId = currentStudent.studentID ?? currentStudent.StudentID;
        await apiService.updateStudent(studentId, updatedStudent);
        console.log('InternshipRequest: Interest updated successfully with InternshipStatus: 1');
        
        // Update local state
        setHasApplied(true);
        setStudentData(updatedStudent);
      } else {
        // Student profile doesn't exist - create a new one with interest shown
        console.log('InternshipRequest: Creating new student record with interest');
        
        // Get the correct UserID - handle both PascalCase and camelCase
        const userId = user?.UserID ?? user?.userID ?? user?.id;
        console.log('InternshipRequest: User object:', user);
        console.log('InternshipRequest: Extracted UserID:', userId);
        
        if (!userId) {
          Alert.alert(
            'Error',
            'User ID not found. Please log out and log back in.',
            [{ text: 'OK' }]
          );
          return;
        }
        
        // Generate a default RegNo if not available (using user ID)
        const defaultRegNo = `STU-${userId}`;
        
        const newStudent = {
          UserID: userId,
          Name: user?.Name ?? user?.name ?? 'Student',
          RegNo: defaultRegNo,
          Technology: 'Not Specified',
          HasShownInterest: true,
          InterestCompanyID: companyId, // Track which company student is interested in
          InterestShownDate: new Date().toISOString(), // Track when interest was shown
          InternshipStatus: 1, // 1 = Shown Interest
          AssignedCompanyID: null,
          AssignedCompanyName: null,
          CertificateStatus: 1, // 1 = Not Available
        };
        
        console.log('InternshipRequest: Creating student with data:', newStudent);
        
        try {
          const createdStudent = await apiService.createStudent(newStudent);
          console.log('InternshipRequest: New student created with interest:', createdStudent);
          
          // Update local state
          setHasApplied(true);
          setStudentData(createdStudent);
        } catch (createError) {
          console.error('InternshipRequest: Error creating student:', createError);
          // If it's a duplicate error, try to get the existing student
          if (createError.message && createError.message.includes('already exists')) {
            try {
              const existingStudent = await apiService.getStudentByUserId(userId);
              if (existingStudent) {
                setStudentData(Array.isArray(existingStudent) ? existingStudent[0] : existingStudent);
                setHasApplied(true);
                Alert.alert(
                  'Success', 
                  'Your interest has already been registered!',
                  [{ text: 'OK', onPress: () => navigate('StudentDashboard') }]
                );
                return;
              }
            } catch (getError) {
              console.error('InternshipRequest: Error getting existing student:', getError);
            }
          }
          throw createError; // Re-throw to be handled by outer catch
        }
      }
      
      Alert.alert(
        'Success', 
        'Your interest has been registered! Admin will assign you to a company based on availability.',
        [{ text: 'OK', onPress: () => navigate('StudentDashboard') }]
      );
    } catch (error) {
      console.error('InternshipRequest: Error showing interest:', error);
      const errorMessage = error.message || 'Failed to register interest. Please try again.';
      
      // Check if error is about duplicate application
      if (errorMessage.includes('already applied') || errorMessage.includes('only apply once')) {
        Alert.alert('Already Applied', errorMessage);
        setHasApplied(true);
      } else {
        Alert.alert('Error', errorMessage);
      }
    }
  };

  // Filter companies based on search query
  // Ensure availableCompanies is an array before filtering
  const availableCompaniesArray = Array.isArray(availableCompanies) ? availableCompanies : [];
  const filteredCompanies = availableCompaniesArray.filter(company => {
    const name = company.name ?? company.Name ?? '';
    const area = company.area ?? company.Area ?? '';
    const technologies = company.technologies ?? company.Technologies ?? '';
    const query = searchQuery.toLowerCase();
    return name.toLowerCase().includes(query) ||
           area.toLowerCase().includes(query) ||
           technologies.toLowerCase().includes(query);
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigate('StudentDashboard')}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search By Company Name or Area"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Company List */}
      <ScrollView style={styles.listContainer}>
        {loading ? (
          <View style={styles.emptyContainer}>
            <ActivityIndicator size="large" color="#667EEA" />
            <Text style={styles.emptySubtext}>Loading companies...</Text>
          </View>
        ) : hasApplied && studentData ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Already Applied</Text>
            <Text style={styles.emptySubtext}>
              You have already applied for an internship. Each student can only apply once. Please wait for admin assignment.
            </Text>
          </View>
        ) : filteredCompanies.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No companies available</Text>
            <Text style={styles.emptySubtext}>
              {availableCompanies.length === 0 
                ? 'All internship slots are currently filled'
                : 'No companies match your search'}
            </Text>
          </View>
        ) : (
          filteredCompanies.map((company, index) => {
            const companyId = company.companyID ?? company.CompanyID ?? company.id;
            const uniqueKey = companyId ? `company-${companyId}` : `company-${index}`;
            
            return (
            <View key={uniqueKey} style={styles.internshipCard}>
              <View style={styles.cardContent}>
                <Text style={styles.companyName}>{company.name ?? company.Name ?? ''}</Text>
                <Text style={styles.positionName}>{company.area ?? company.Area ?? ''}</Text>
                <Text style={styles.technologiesText}>{company.technologies ?? company.Technologies ?? ''}</Text>
                <Text style={styles.slotsText}>
                  Available Slots: {(company.maxInternships ?? company.MaxInternships ?? 0) - (company.currentInternships ?? company.CurrentInternships ?? 0)}/{company.maxInternships ?? company.MaxInternships ?? 0}
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.requestButton,
                  hasApplied && styles.requestButtonDisabled
                ]}
                onPress={() => handleRequest(companyId)}
                disabled={hasApplied}
              >
                <Text style={[
                  styles.requestButtonText,
                  hasApplied && styles.requestButtonTextDisabled
                ]}>
                  {hasApplied ? 'Already Applied' : 'Show Interest'}
                </Text>
              </TouchableOpacity>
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
  internshipCard: {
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
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  positionName: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  technologiesText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  requestButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  requestButtonText: {
    color: '#667EEA',
    fontSize: 14,
    fontWeight: 'bold',
  },
  requestButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  requestButtonTextDisabled: {
    color: '#666666',
  },
  slotsText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginTop: 4,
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
});

export default InternshipRequestScreen;
