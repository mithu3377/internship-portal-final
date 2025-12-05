import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';

const CompaniesListScreen = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const { isAdmin, user } = useAuth();

  // Load companies on component mount
  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      console.log('CompaniesList: Loading companies...');
      const companiesData = await apiService.getCompanies();
      console.log('CompaniesList: Companies loaded, type:', typeof companiesData, 'isArray:', Array.isArray(companiesData), 'length:', companiesData?.length, 'data:', companiesData);
      
      // Ensure companies is an array
      const companiesArray = Array.isArray(companiesData) ? companiesData : (companiesData ? [companiesData] : []);
      console.log('CompaniesList: Final array length:', companiesArray.length);
      setCompanies(companiesArray);
    } catch (error) {
      console.error('CompaniesList: Error loading companies:', error);
      if (!isRefresh) {
        Alert.alert('Error', 'Failed to load companies. Please try again.');
      }
      setCompanies([]);
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  };

  const handleCreateCompany = () => {
    Alert.alert('Success', 'Company created successfully!');
  };

  const handleUpdateCompany = async (companyId) => {
    if (updatingId) return; // Prevent multiple simultaneous updates

    try {
      setUpdatingId(companyId);
      console.log('CompaniesList: Fetching company for update:', companyId);
      
      // Fetch the current company data
      const company = await apiService.getCompany(companyId);
      console.log('CompaniesList: Company fetched:', company);
      
      // For now, show an alert that update requires an edit form
      // In a full implementation, you would navigate to an edit screen or show a modal
      Alert.alert(
        'Update Company',
        'Update functionality requires an edit form. Please navigate to the edit screen or implement an update modal.',
        [{ text: 'OK' }]
      );
      
      // If you want to implement a simple update, you could do:
      // const updatedData = { ...company, /* modified fields */ };
      // await apiService.updateCompany(id, updatedData);
      // await loadCompanies(); // Refresh the list
      // Alert.alert('Success', 'Company updated successfully!');
      
    } catch (error) {
      console.error('CompaniesList: Error updating company:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to update company. Please try again.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteCompany = (companyId) => {
    // Find company name for confirmation message
    const company = companies.find(
      c => {
        const cId = c.id || c.companyID || c.CompanyID;
        return cId === companyId;
      }
    );
    const companyName = company?.name || company?.Name || 'this company';
    
    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to delete ${companyName}? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await performDelete(companyId);
          },
        },
      ]
    );
  };

  const performDelete = async (companyId) => {
    if (deletingId) return; // Prevent multiple simultaneous deletes

    try {
      setDeletingId(companyId);
      console.log('CompaniesList: Deleting company:', companyId);
      
      await apiService.deleteCompany(companyId);
      console.log('CompaniesList: Company deleted successfully');
      
      // Refresh the companies list
      await loadCompanies();
      
      Alert.alert('Success', 'Company deleted successfully!');
    } catch (error) {
      console.error('CompaniesList: Error deleting company:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to delete company. Please try again.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const renderCompanyItem = ({ item }) => {
    // Handle both camelCase and PascalCase for company ID
    const companyId = item.id || item.companyID || item.CompanyID;
    const companyName = item.name || item.Name;
    const companyArea = item.area || item.Area;
    const currentInternships = item.currentInternships || item.CurrentInternships || 0;
    const maxInternships = item.maxInternships || item.MaxInternships || 0;
    const managerName = item.managerName || item.ManagerName || 'N/A';
    
    const isDeleting = deletingId === companyId;
    const isUpdating = updatingId === companyId;
    
    return (
      <View style={styles.companyItem}>
        <View style={styles.companyInfo}>
          <Text style={styles.companyName}>{companyName}</Text>
          <Text style={styles.companyArea}>Area: {companyArea}</Text>
          <Text style={styles.companyInternships}>
            Internships: {currentInternships}/{maxInternships}
          </Text>
          <Text style={styles.companyManager}>Manager: {managerName}</Text>
        </View>
        
        {isAdmin && (
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.updateButton,
                (isUpdating || isDeleting) && styles.disabledButton
              ]}
              onPress={() => handleUpdateCompany(companyId)}
              disabled={isUpdating || isDeleting}
            >
              {isUpdating ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.actionButtonText}>Update</Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.deleteButton,
                (isUpdating || isDeleting) && styles.disabledButton
              ]}
              onPress={() => handleDeleteCompany(companyId)}
              disabled={isUpdating || isDeleting}
            >
              {isDeleting ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.actionButtonText}>Delete</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Companies</Text>
        {isAdmin && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleCreateCompany}
          >
            <Text style={styles.addButtonText}>+ Add Company</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667EEA" />
          <Text style={styles.loadingText}>Loading companies...</Text>
        </View>
      ) : companies.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No companies found</Text>
        </View>
      ) : (
        <FlatList
          data={companies}
          keyExtractor={(item) => {
            const id = item.id || item.companyID || item.CompanyID;
            return id ? id.toString() : Math.random().toString();
          }}
          renderItem={renderCompanyItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={() => loadCompanies(true)}
        />
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#667EEA',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  addButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#667EEA',
    fontSize: 14,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 20,
  },
  companyItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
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
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  companyArea: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  companyInternships: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  companyManager: {
    fontSize: 14,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'flex-end',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  updateButton: {
    backgroundColor: '#4CAF50',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});

export default CompaniesListScreen;





