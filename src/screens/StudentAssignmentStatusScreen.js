import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const StudentAssignmentStatusScreen = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'assigned', 'unassigned'
  const [searchQuery, setSearchQuery] = useState('');
  const { navigate } = useNavigation();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const allStudents = await apiService.getStudents();
      
      // Normalize student data
      const normalized = (allStudents || []).map(s => ({
        studentID: s.studentID ?? s.StudentID,
        userID: s.userID ?? s.UserID,
        name: s.name ?? s.Name,
        regNo: s.regNo ?? s.RegNo,
        technology: s.technology ?? s.Technology,
        internshipStatus: s.internshipStatus ?? s.InternshipStatus ?? 0,
        assignedCompanyID: s.assignedCompanyID ?? s.AssignedCompanyID ?? null,
        assignedCompanyName: s.assignedCompanyName ?? s.AssignedCompanyName ?? null,
        hasShownInterest: s.hasShownInterest ?? s.HasShownInterest ?? false,
        interestCompanyID: s.interestCompanyID ?? s.InterestCompanyID ?? null,
      }));

      setStudents(normalized);
    } catch (error) {
      console.error('StudentAssignmentStatusScreen: Error loading students:', error);
      Alert.alert('Error', 'Failed to load students. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Filter students based on assignment status
  const getFilteredStudents = () => {
    let filtered = students;

    // Filter by assignment status
    if (activeTab === 'assigned') {
      filtered = students.filter(s => 
        (s.internshipStatus === 2) || (s.assignedCompanyID !== null && s.assignedCompanyID !== undefined)
      );
    } else if (activeTab === 'unassigned') {
      filtered = students.filter(s => 
        (s.internshipStatus !== 2) && (s.assignedCompanyID === null || s.assignedCompanyID === undefined)
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        (s.name || s.Name || '').toLowerCase().includes(query) ||
        (s.regNo || s.RegNo || '').toLowerCase().includes(query) ||
        (s.technology || s.Technology || '').toLowerCase().includes(query) ||
        (s.assignedCompanyName || '').toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredStudents = getFilteredStudents();
  const assignedCount = students.filter(s => 
    (s.internshipStatus === 2) || (s.assignedCompanyID !== null && s.assignedCompanyID !== undefined)
  ).length;
  const unassignedCount = students.filter(s => 
    (s.internshipStatus !== 2) && (s.assignedCompanyID === null || s.assignedCompanyID === undefined)
  ).length;

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#667EEA" />
        <Text style={styles.loadingText}>Loading students...</Text>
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
        <Text style={styles.headerTitle}>Student Assignment Status</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, reg no, technology, or company"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Tab Buttons */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All ({students.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'assigned' && styles.activeTab]}
          onPress={() => setActiveTab('assigned')}
        >
          <Text style={[styles.tabText, activeTab === 'assigned' && styles.activeTabText]}>
            Assigned ({assignedCount})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'unassigned' && styles.activeTab]}
          onPress={() => setActiveTab('unassigned')}
        >
          <Text style={[styles.tabText, activeTab === 'unassigned' && styles.activeTabText]}>
            Unassigned ({unassignedCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Student List */}
      <ScrollView style={styles.listContainer}>
        {filteredStudents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {activeTab === 'assigned' 
                ? 'No assigned students found' 
                : activeTab === 'unassigned'
                ? 'No unassigned students found'
                : 'No students found'}
            </Text>
            {searchQuery && (
              <Text style={styles.emptySubtext}>
                Try adjusting your search query
              </Text>
            )}
          </View>
        ) : (
          filteredStudents.map((student) => {
            const isAssigned = (student.internshipStatus === 2) || 
                              (student.assignedCompanyID !== null && student.assignedCompanyID !== undefined);
            
            return (
              <View 
                key={student.studentID || student.StudentID} 
                style={[
                  styles.studentCard,
                  isAssigned ? styles.assignedCard : styles.unassignedCard
                ]}
              >
                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.studentName}>{student.name || student.Name}</Text>
                    <View style={[
                      styles.statusBadge,
                      isAssigned ? styles.assignedBadge : styles.unassignedBadge
                    ]}>
                      <Text style={[
                        styles.statusText,
                        isAssigned ? styles.assignedText : styles.unassignedText
                      ]}>
                        {isAssigned ? 'Assigned' : 'Unassigned'}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.aridNumber}>{student.regNo || student.RegNo}</Text>
                  <Text style={styles.technology}>{student.technology || student.Technology}</Text>
                  {isAssigned && student.assignedCompanyName && (
                    <View style={styles.companyInfo}>
                      <Text style={styles.companyLabel}>Company:</Text>
                      <Text style={styles.companyName}>{student.assignedCompanyName}</Text>
                    </View>
                  )}
                  {!isAssigned && student.hasShownInterest && (
                    <View style={styles.interestInfo}>
                      <Text style={styles.interestText}>⏳ Has shown interest</Text>
                    </View>
                  )}
                  {(student.certificateStatus === 3 || student.CertificateStatus === 3) && (
                    <View style={styles.certificateInfo}>
                      <Text style={styles.certificateText}>🎓 Certificate Issued</Text>
                    </View>
                  )}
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
    backgroundColor: '#667EEA',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 10,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 10,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#667EEA',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  studentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
  },
  assignedCard: {
    borderLeftColor: '#4CAF50',
  },
  unassignedCard: {
    borderLeftColor: '#FF9800',
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  assignedBadge: {
    backgroundColor: '#E8F5E9',
  },
  unassignedBadge: {
    backgroundColor: '#FFF3E0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  assignedText: {
    color: '#4CAF50',
  },
  unassignedText: {
    color: '#FF9800',
  },
  aridNumber: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  technology: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  companyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginRight: 8,
  },
  companyName: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  interestInfo: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  interestText: {
    fontSize: 14,
    color: '#FF9800',
    fontStyle: 'italic',
  },
  certificateInfo: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  certificateText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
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
});

export default StudentAssignmentStatusScreen;

