import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService';

const HistoricalStudentsScreen = () => {
  const { user } = useAuth();
  const { navigate, getParams } = useNavigation();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);

  useEffect(() => {
    // Get selected company from navigation params
    const params = getParams('HistoricalStudentsScreen');
    const company = params?.selectedCompany;
    if (company) {
      setSelectedCompany(company);
      console.log('HistoricalStudentsScreen: Using selected company from params:', company.name ?? company.Name);
    }
    loadData(company);
  }, [user]);

  const loadData = async (company = null) => {
    try {
      setLoading(true);
      setError(null);

      // If company is provided from params, use it directly
      if (company) {
        const companyId = company.companyID ?? company.CompanyID ?? company.id;
        if (!companyId) {
          console.warn('HistoricalStudentsScreen: Company missing ID:', company);
          setAssignments([]);
          setLoading(false);
          return;
        }

        console.log('HistoricalStudentsScreen: Loading assignments for selected company ID:', companyId);
        try {
          const companyAssignments = await apiService.getAssignmentsByCompany(companyId);
          
          if (!companyAssignments || !Array.isArray(companyAssignments)) {
            console.warn('HistoricalStudentsScreen: Invalid assignments data for company:', companyId);
            setAssignments([]);
            setLoading(false);
            return;
          }

          const normalizedAssignments = companyAssignments.map((a) => {
            const normalizedId =
              a.assignmentID ??
              a.AssignmentID ??
              a.id ??
              `${companyId}-${a.studentID ?? a.StudentID ?? Math.random()}`;
            return {
              assignmentID: normalizedId,
              studentName: a.studentName ?? a.StudentName ?? 'Unknown',
              companyName: a.companyName ?? a.CompanyName ?? company.name ?? company.Name ?? 'Unknown Company',
              status: a.status ?? a.Status ?? 0,
              progress: a.progress ?? a.Progress ?? 0,
              certificateIssued: a.certificateIssued ?? a.CertificateIssued ?? false,
              endDate: a.endDate ?? a.EndDate,
            };
          });

          console.log('HistoricalStudentsScreen: Loaded assignments:', normalizedAssignments.length);
          setAssignments(normalizedAssignments);
        } catch (err) {
          console.error('HistoricalStudentsScreen: Error loading assignments for company:', companyId, err);
          throw new Error('Failed to load assignments for selected company. Please try again.');
        }
        return;
      }

      // Fallback: If no company provided, load all companies (backward compatibility)
      const managerId = user?.UserID ?? user?.userID ?? user?.id;
      if (!managerId) {
        console.warn('HistoricalStudentsScreen: No manager ID found');
        setAssignments([]);
        setLoading(false);
        return;
      }

      console.log('HistoricalStudentsScreen: Loading data for manager ID:', managerId);
      
      // Get companies for this manager
      let companies;
      try {
        companies = await apiService.getCompaniesByManager(managerId);
        console.log('HistoricalStudentsScreen: Companies loaded:', companies);
      } catch (err) {
        console.error('HistoricalStudentsScreen: Failed to load companies', err);
        throw new Error('Failed to load companies. Please check your connection and try again.');
      }

      if (!companies || companies.length === 0) {
        console.log('HistoricalStudentsScreen: No companies found for manager');
        setAssignments([]);
        setLoading(false);
        return;
      }

      // Use Promise.allSettled to handle individual company failures gracefully
      const assignmentPromises = companies.map(async (comp) => {
        try {
          const companyId = comp.companyID ?? comp.CompanyID ?? comp.id;
          if (!companyId) {
            console.warn('HistoricalStudentsScreen: Company missing ID:', comp);
            return [];
          }
          
          console.log('HistoricalStudentsScreen: Loading assignments for company ID:', companyId);
          const companyAssignments = await apiService.getAssignmentsByCompany(companyId);
          
          if (!companyAssignments || !Array.isArray(companyAssignments)) {
            console.warn('HistoricalStudentsScreen: Invalid assignments data for company:', companyId);
            return [];
          }

          return companyAssignments.map((a) => {
            const normalizedId =
              a.assignmentID ??
              a.AssignmentID ??
              a.id ??
              `${companyId}-${a.studentID ?? a.StudentID ?? Math.random()}`;
            return {
              assignmentID: normalizedId,
              studentName: a.studentName ?? a.StudentName ?? 'Unknown',
              companyName: a.companyName ?? a.CompanyName ?? comp.name ?? comp.Name ?? 'Unknown Company',
              status: a.status ?? a.Status ?? 0,
              progress: a.progress ?? a.Progress ?? 0,
              certificateIssued: a.certificateIssued ?? a.CertificateIssued ?? false,
              endDate: a.endDate ?? a.EndDate,
            };
          });
        } catch (err) {
          console.error('HistoricalStudentsScreen: Error loading assignments for company:', comp.companyID ?? comp.CompanyID, err);
          // Return empty array for this company instead of failing entirely
          return [];
        }
      });

      // Use allSettled to handle partial failures
      const results = await Promise.allSettled(assignmentPromises);
      const successfulResults = results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => result.value);
      
      const allAssignments = successfulResults.flat();
      console.log('HistoricalStudentsScreen: Loaded assignments:', allAssignments.length);
      setAssignments(allAssignments);
    } catch (err) {
      console.error('HistoricalStudentsScreen: Failed to load data', err);
      const errorMessage = err.message || 'Failed to load historical student data.';
      setError(errorMessage);
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  };

  const historicalAssignments = assignments.filter((assignment) => {
    const status = assignment.status ?? 0;
    const certificateIssued = assignment.certificateIssued ?? false;
    return status === 3 || status === 4 || certificateIssued;
  });

  const getStatusLabel = (statusValue) => {
    switch (statusValue) {
      case 3:
        return 'Completed';
      case 4:
        return 'Left';
      default:
        return 'Completed';
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#667EEA" />
        <Text style={styles.loadingText}>Loading history...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigate('ManagerDashboard')}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Past Interns</Text>
      </View>

      <ScrollView style={styles.listContainer}>
        {historicalAssignments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No records yet</Text>
            <Text style={styles.emptySubtitle}>
              Students who finish, leave, or receive certificates will show up here.
            </Text>
          </View>
        ) : (
          historicalAssignments.map((assignment) => (
            <View key={assignment.assignmentID} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.studentName}>{assignment.studentName}</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusPillText}>{getStatusLabel(assignment.status)}</Text>
                </View>
              </View>
              <Text style={styles.companyName}>{assignment.companyName}</Text>
              <Text style={styles.metaText}>Progress: {assignment.progress ?? 0}%</Text>
              {assignment.certificateIssued && (
                <View style={styles.certificateBadge}>
                  <Text style={styles.certificateText}>🎓 Certificate Issued</Text>
                </View>
              )}
              {assignment.endDate && (
                <Text style={styles.metaText}>
                  Ended: {new Date(assignment.endDate).toLocaleDateString()}
                </Text>
              )}
            </View>
          ))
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
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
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
  listContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  companyName: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  statusPill: {
    backgroundColor: '#E0E7FF',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusPillText: {
    color: '#4C51BF',
    fontSize: 12,
    fontWeight: '600',
  },
  certificateBadge: {
    marginTop: 8,
    backgroundColor: '#4CAF50',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  certificateText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  metaText: {
    fontSize: 12,
    color: '#777',
  },
  emptyState: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    marginTop: 40,
    marginHorizontal: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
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
    paddingHorizontal: 30,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HistoricalStudentsScreen;

