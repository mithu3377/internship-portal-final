import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const ManagerDashboard = () => {
  const { user, logout } = useAuth();
  const { navigate } = useNavigation();
  const [managerCompany, setManagerCompany] = useState(null);
  const [allCompanies, setAllCompanies] = useState([]);
  const [activeInterns, setActiveInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCompanySelector, setShowCompanySelector] = useState(false);

  useEffect(() => {
    loadManagerData();
  }, []);

  // Reload company data when managerCompany changes (only if not initially loading)
  useEffect(() => {
    if (managerCompany && !loading) {
      loadCompanyData(managerCompany);
    }
  }, [managerCompany]);

  const loadManagerData = async () => {
    try {
      setLoading(true);
      // Get the correct UserID - handle both PascalCase and camelCase
      const userId = user?.UserID ?? user?.userID ?? user?.id;
      
      if (!userId) {
        console.warn('ManagerDashboard: No UserID found in user object:', user);
        setAllCompanies([]);
        setManagerCompany(null);
        setActiveInterns([]);
        setLoading(false);
        return;
      }
      
      // Load manager's companies (all internships/postings they've created)
      const companies = await apiService.getCompaniesByManager(userId);
      console.log('ManagerDashboard: Loaded companies:', companies?.length || 0);
      
      // Ensure companies is an array
      const companiesArray = Array.isArray(companies) ? companies : [];
      
      if (companiesArray.length > 0) {
        setAllCompanies(companiesArray);
        // Show the first company by default, but manager can switch
        setManagerCompany(companiesArray[0]);
        
        // Load active interns for the first company
        await loadCompanyData(companiesArray[0]);
      } else {
        console.warn('ManagerDashboard: No companies found for manager');
        setAllCompanies([]);
        setManagerCompany(null);
        setActiveInterns([]);
      }
    } catch (error) {
      console.error('ManagerDashboard: Error loading data:', error);
      // Show user-friendly error message
      Alert.alert(
        'Error',
        error.message || 'Failed to load dashboard data. Please try again.',
        [{ text: 'OK' }]
      );
      setAllCompanies([]);
      setManagerCompany(null);
      setActiveInterns([]);
    } finally {
      setLoading(false);
    }
  };

  const loadCompanyData = async (company) => {
    try {
      if (!company) {
        console.warn('ManagerDashboard: No company provided to loadCompanyData');
        setActiveInterns([]);
        return;
      }
      
      const companyId = company.companyID || company.CompanyID || company.id;
      if (!companyId) {
        console.warn('ManagerDashboard: No company ID found:', company);
        setActiveInterns([]);
        return;
      }
      
      console.log('ManagerDashboard: Loading data for company ID:', companyId);
      const interns = await apiService.getAssignmentsByCompany(companyId);
      
      // Ensure interns is an array
      const internsArray = Array.isArray(interns) ? interns : [];
      setActiveInterns(internsArray);
      console.log('ManagerDashboard: Loaded interns:', internsArray.length);
    } catch (error) {
      console.error('ManagerDashboard: Error loading company data:', error);
      setActiveInterns([]);
      // Don't show alert here as it might be called during initial load
    }
  };

  const handleCompanyChange = async (company) => {
    try {
      console.log('ManagerDashboard: Changing company to:', company.name ?? company.Name);
      console.log('ManagerDashboard: Company ID:', company.companyID ?? company.CompanyID);
      
      // Update the selected company immediately
      setManagerCompany(company);
      
      // Close dropdown after state update
      setShowCompanySelector(false);
      
      // Load data for the new company
      await loadCompanyData(company);
      
      console.log('ManagerDashboard: Company changed successfully to:', company.name ?? company.Name);
    } catch (error) {
      console.error('ManagerDashboard: Error changing company:', error);
      Alert.alert('Error', 'Failed to load company data. Please try again.');
    }
  };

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
      <ScrollView style={styles.scrollView} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <Text style={styles.buildingIcon}>🏢</Text>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeText}>Welcome Back,</Text>
            <Text style={styles.userName}>{user?.name || user?.username}</Text>
            
            {/* Company Selector */}
            {allCompanies.length > 1 && (
              <TouchableOpacity 
                style={styles.companySelector}
                onPress={() => setShowCompanySelector(!showCompanySelector)}
              >
                <Text style={styles.companyName}>{managerCompany?.name ?? managerCompany?.Name ?? 'No Company Found'}</Text>
                <Text style={styles.changeCompanyText}>🔄 Change Company</Text>
              </TouchableOpacity>
            )}
            {allCompanies.length <= 1 && allCompanies.length > 0 && (
              <Text style={styles.companyName}>{managerCompany?.name ?? managerCompany?.Name ?? 'No Company Found'}</Text>
            )}
            {allCompanies.length === 0 && (
              <Text style={styles.companyName}>No Company Found</Text>
            )}
            
            <Text style={styles.internshipCount}>
              Active Interns: {activeInterns.length}/{managerCompany?.maxInternships ?? managerCompany?.MaxInternships ?? 0}
            </Text>
            <Text style={styles.areaOfDev}>Area: {managerCompany?.area ?? managerCompany?.Area ?? 'Not Specified'}</Text>
            <Text style={styles.helperText}>
              💡 You can add multiple internships by clicking "Add Internship" button
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('AddCompanyScreen')}
          >
            <Text style={styles.actionButtonText}>+ Add Company</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('GenerateInternshipScreen', { selectedCompany: managerCompany })}
          >
            <Text style={styles.actionButtonText}>+ Add Internship</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('CheckProgressScreen', { selectedCompany: managerCompany })}
          >
            <Text style={styles.actionButtonText}>Check Intern Progress</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('StudentDetailsScreen', { selectedCompany: managerCompany })}
          >
            <Text style={styles.actionButtonText}>Add Progress / Certificate</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('HistoricalStudentsScreen', { selectedCompany: managerCompany })}
          >
            <Text style={styles.actionButtonText}>View Past Interns</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.actionButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      {/* Overlay to close dropdown when clicking outside */}
      {showCompanySelector && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowCompanySelector(false)}
        />
      )}
      
      {/* Simple Company Selector Dropdown - Rendered after overlay to be on top */}
      {showCompanySelector && allCompanies.length > 1 && (
        <View style={styles.simpleDropdown}>
          {allCompanies.map((company, index) => {
            // Normalize IDs to numbers for consistent comparison
            const companyId = Number(company.companyID || company.CompanyID || 0);
            const managerCompanyId = Number(managerCompany?.companyID || managerCompany?.CompanyID || 0);
            // Also compare by name as fallback
            const companyName = company.name || company.Name || '';
            const managerCompanyName = managerCompany?.name || managerCompany?.Name || '';
            const isSelected = (companyId === managerCompanyId && companyId !== 0) || 
                              (companyName === managerCompanyName && companyName !== '');
            
            return (
              <TouchableOpacity
                key={companyId || `company-${index}`}
                style={[
                  styles.simpleDropdownItem,
                  isSelected && styles.simpleDropdownItemSelected
                ]}
                onPress={() => {
                  console.log('ManagerDashboard: Pressed company:', companyName, 'ID:', companyId);
                  console.log('ManagerDashboard: Current selected company ID:', managerCompanyId);
                  handleCompanyChange(company);
                }}
                activeOpacity={0.7}
              >
                <View style={styles.dropdownItemContent}>
                  <Text style={[
                    styles.simpleDropdownText,
                    isSelected && styles.simpleDropdownTextSelected
                  ]}>
                    {companyName}
                  </Text>
                  {isSelected && (
                    <Text style={styles.checkmarkText}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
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
  welcomeBanner: {
    backgroundColor: '#667EEA',
    paddingHorizontal: 20,
    paddingVertical: 30,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buildingIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  companyName: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  internshipCount: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  areaOfDev: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  helperText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
    opacity: 0.9,
  },
  companySelector: {
    marginTop: 4,
    marginBottom: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  changeCompanyText: {
    fontSize: 11,
    color: '#FFFFFF',
    marginTop: 2,
    opacity: 0.8,
  },
  simpleDropdown: {
    position: 'absolute',
    top: 120,
    left: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 10,
    zIndex: 1001,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  simpleDropdownItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  simpleDropdownItemSelected: {
    backgroundColor: '#F0F7FF',
  },
  simpleDropdownText: {
    fontSize: 15,
    color: '#333',
  },
  simpleDropdownTextSelected: {
    color: '#667EEA',
    fontWeight: '600',
  },
  dropdownItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkmarkText: {
    fontSize: 16,
    color: '#667EEA',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    zIndex: 999,
  },
  buttonContainer: {
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 40,
  },
  actionButton: {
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
  logoutButton: {
    backgroundColor: '#667EEA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ManagerDashboard;
