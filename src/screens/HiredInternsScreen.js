import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const HiredInternsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [hiredInterns, setHiredInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { navigate } = useNavigation();

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('HiredInternsScreen: Loading assignments...');
      console.log('HiredInternsScreen: API Base URL should be:', 'http://10.0.2.2:5143/api');
      
      const assignments = await apiService.getAssignments();
      console.log('HiredInternsScreen: Raw assignments received:', assignments);
      console.log('HiredInternsScreen: Assignments type:', typeof assignments);
      console.log('HiredInternsScreen: Is array?', Array.isArray(assignments));
      
      // Handle null or undefined response
      if (!assignments) {
        console.log('HiredInternsScreen: No assignments data received (null/undefined)');
        setHiredInterns([]);
        setLoading(false);
        return;
      }
      
      // Check if response contains an error property
      if (assignments.error || assignments.message) {
        console.warn('HiredInternsScreen: API returned error in response:', assignments.error || assignments.message);
        throw new Error(assignments.error || assignments.message || 'API returned an error response');
      }
      
      // Handle case where response might be wrapped in a data property
      let assignmentsData = assignments;
      if (assignments.data && Array.isArray(assignments.data)) {
        assignmentsData = assignments.data;
        console.log('HiredInternsScreen: Unwrapped assignments from data property');
      }
      
      // Ensure assignments is an array
      const assignmentsArray = Array.isArray(assignmentsData) ? assignmentsData : (assignmentsData ? [assignmentsData] : []);
      
      if (assignmentsArray.length === 0) {
        console.log('HiredInternsScreen: No assignments found in response');
        setHiredInterns([]);
        setLoading(false);
        return;
      }
        
        // Normalize assignments to handle both camelCase and PascalCase
        const normalizedAssignments = assignmentsArray
          .filter(assignment => assignment != null) // Filter out null/undefined
          .map((assignment, index) => {
            console.log(`HiredInternsScreen: Processing assignment ${index}:`, assignment);
            
            // Get student and company names - handle empty strings and null values
            let studentName = assignment.studentName ?? assignment.StudentName ?? '';
            let companyName = assignment.companyName ?? assignment.CompanyName ?? '';
            
            // If names are empty, try to get from related data or set defaults
            if (!studentName || studentName.trim() === '') {
              studentName = 'Unknown Student';
            }
            if (!companyName || companyName.trim() === '') {
              companyName = 'Unknown Company';
            }
            
            return {
              assignmentID: assignment.assignmentID ?? assignment.AssignmentID ?? assignment.id ?? index,
              studentID: assignment.studentID ?? assignment.StudentID ?? null,
              companyID: assignment.companyID ?? assignment.CompanyID ?? null,
              studentName: studentName,
              companyName: companyName,
              status: assignment.status ?? assignment.Status ?? 0,
              progress: assignment.progress ?? assignment.Progress ?? 0,
              assignedDate: assignment.assignedDate ?? assignment.AssignedDate ?? null,
              startDate: assignment.startDate ?? assignment.StartDate ?? null,
              endDate: assignment.endDate ?? assignment.EndDate ?? null,
              certificateIssued: assignment.certificateIssued ?? assignment.CertificateIssued ?? false,
            };
          });
        
        console.log('HiredInternsScreen: Normalized assignments:', normalizedAssignments.length);
        if (normalizedAssignments.length > 0) {
          console.log('HiredInternsScreen: Sample normalized assignment:', normalizedAssignments[0]);
        }
        setHiredInterns(normalizedAssignments);
    } catch (error) {
      console.error('HiredInternsScreen: Error loading assignments:', error);
      console.error('HiredInternsScreen: Error name:', error.name);
      console.error('HiredInternsScreen: Error message:', error.message);
      if (error.stack) {
        console.error('HiredInternsScreen: Error stack:', error.stack);
      }
      
      // Provide more helpful error messages
      let errorMessage = 'Failed to load assignments.';
      let errorDetails = '';
      
      // Get error message string for easier checking
      const errorMsg = error?.message || error?.toString() || '';
      const errorMsgLower = errorMsg.toLowerCase();
      
      if (errorMsgLower.includes('network request failed') || 
          errorMsgLower.includes('fetch') || 
          errorMsgLower.includes('failed to fetch') ||
          errorMsgLower.includes('networkerror') ||
          error.name === 'TypeError') {
        errorMessage = 'Network Connection Error';
        errorDetails = 'Unable to connect to the backend server. Please ensure:\n• The backend API is running on port 5143\n• Your device/emulator can reach the server\n• Check your network connection';
      } else if (errorMsgLower.includes('timeout') || 
                 errorMsgLower.includes('timed out') ||
                 errorMsgLower.includes('abort')) {
        errorMessage = 'Request Timeout';
        errorDetails = 'The server took too long to respond. Please check:\n• Backend server is running\n• Database connection is working\n• Try again in a moment';
      } else if (errorMsgLower.includes('server error') || 
                 errorMsgLower.includes('500') ||
                 errorMsgLower.includes('internal server')) {
        errorMessage = 'Server Error';
        errorDetails = 'The backend server encountered an error. Please:\n• Check if the backend API is running on port 5143\n• Verify the database connection\n• Check backend logs for details\n• Contact administrator if issue persists';
      } else if (errorMsgLower.includes('404') || 
                 errorMsgLower.includes('not found')) {
        errorMessage = 'API Endpoint Not Found';
        errorDetails = 'The requested API endpoint does not exist. Please check the backend configuration.';
      } else if (errorMsgLower.includes('401') || 
                 errorMsgLower.includes('unauthorized')) {
        errorMessage = 'Authentication Error';
        errorDetails = 'You are not authorized to access this resource. Please log in again.';
      } else if (errorMsgLower.includes('403') || 
                 errorMsgLower.includes('forbidden')) {
        errorMessage = 'Access Denied';
        errorDetails = 'You do not have permission to access this resource.';
      } else {
        // For any other error, show a generic but helpful message
        errorMessage = 'Error Loading Assignments';
        errorDetails = `An unexpected error occurred: ${errorMsg}\n\nPlease:\n• Check if the backend API is running on port 5143\n• Verify the database connection\n• Try again in a moment`;
      }
      
      setError(errorDetails || errorMessage);
      setHiredInterns([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredInterns = hiredInterns.filter(intern => {
    const studentName = (intern.studentName || '').toLowerCase();
    const companyName = (intern.companyName || '').toLowerCase();
    const query = searchQuery.toLowerCase();
    return studentName.includes(query) || companyName.includes(query);
  });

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
            placeholder="Search By Company or Student Name"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Hired Interns List */}
      <ScrollView style={styles.listContainer} contentContainerStyle={{ flexGrow: 1 }}>
        {error ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorTitle}>Error Loading Assignments</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={loadAssignments}>
              <Text style={styles.retryButtonText}>🔄 Retry</Text>
            </TouchableOpacity>
          </View>
        ) : filteredInterns.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No assignments found</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? 'No assignments match your search' : 'No students have been assigned to companies yet'}
            </Text>
          </View>
        ) : (
          filteredInterns.map((intern) => {
            const assignmentId = intern.assignmentID || `intern-${intern.studentID}-${intern.companyID}`;
            return (
              <View key={assignmentId} style={styles.internCard}>
              <View style={styles.cardContent}>
                <Text style={styles.companyName}>{intern.companyName}</Text>
                <Text style={styles.positionName}>{intern.studentName}</Text>
                <Text style={styles.statusText}>
                    Status: {intern.status === 1 ? 'Assigned' : intern.status === 2 ? 'In Progress' : intern.status === 3 ? 'Completed' : intern.status === 4 ? 'Left' : 'Unknown'}
                </Text>
                  {intern.progress !== undefined && intern.progress !== null && (
                  <Text style={styles.progressText}>Progress: {intern.progress}%</Text>
                )}
              </View>
              <TouchableOpacity style={styles.hiredButton}>
                <Text style={styles.hiredButtonText}>
                    {intern.status === 3 || intern.status === 4 ? 'Completed' : 'Active'}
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
  internCard: {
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
  hiredButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  hiredButtonText: {
    color: '#667EEA',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginTop: 2,
  },
  progressText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginTop: 2,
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
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF5722',
    textAlign: 'center',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  retryButton: {
    backgroundColor: '#667EEA',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HiredInternsScreen;
