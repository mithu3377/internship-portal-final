// Mock Data Service - Provides fallback test data when backend is unavailable
import AsyncStorage from '@react-native-async-storage/async-storage';

class MockDataService {
  constructor() {
    this.mockUsers = [
      {
        userID: 1,
        username: 'admin',
        email: 'admin@portal.com',
        password: 'admin123',
        name: 'Ahmed Hassan',
        role: 'Admin'
      },
      {
        userID: 2,
        username: 'admin2',
        email: 'admin2@portal.com',
        password: 'admin123',
        name: 'Secondary Admin',
        role: 'Admin'
      },
      {
        userID: 3,
        username: 'manager',
        email: 'manager@portal.com',
        password: 'manager123',
        name: 'Manager User',
        role: 'Manager'
      },
      {
        userID: 4,
        username: 'student',
        email: 'student@portal.com',
        password: 'student123',
        name: 'Student User',
        role: 'Student'
      }
    ];

    this.mockCompanies = [
      {
        companyID: 1,
        name: 'TechCorp Solutions',
        area: 'Frontend Development',
        maxInternships: 3,
        currentInternships: 0,
        managerName: 'Manager Name',
        managerEmail: 'manager@company.com',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        companyID: 2,
        name: 'TechCorp Solutions',
        area: 'Backend Development',
        maxInternships: 2,
        currentInternships: 0,
        managerName: 'John Smith',
        managerEmail: 'john@techcorp.com',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        companyID: 3,
        name: 'DataFlow Inc',
        area: 'Data Science',
        maxInternships: 4,
        currentInternships: 0,
        managerName: 'Manager Name',
        managerEmail: 'manager@company.com',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        companyID: 4,
        name: 'CloudTech',
        area: 'DevOps',
        maxInternships: 2,
        currentInternships: 0,
        managerName: 'John Smith',
        managerEmail: 'john@techcorp.com',
        isActive: true,
        createdAt: new Date().toISOString()
      },
      {
        companyID: 5,
        name: 'InnovateLab',
        area: 'Mobile Development',
        maxInternships: 3,
        currentInternships: 0,
        managerName: 'Manager Name',
        managerEmail: 'manager@company.com',
        isActive: true,
        createdAt: new Date().toISOString()
      }
    ];

    this.mockStudents = [
      {
        studentID: 1,
        name: 'Qadis Parvez',
        email: 'qadis@student.com',
        regNo: '2021-Arid-4566',
        technology: 'Flutter',
        hasShownInterest: false,
        internshipStatus: 1,
        certificateStatus: 1,
        createdAt: new Date().toISOString()
      },
      {
        studentID: 2,
        name: 'Ali Ansari',
        email: 'ali@student.com',
        regNo: '2021-Arid-4567',
        technology: 'React Native',
        hasShownInterest: true,
        internshipStatus: 1,
        certificateStatus: 0,
        createdAt: new Date().toISOString()
      },
      {
        studentID: 3,
        name: 'Muhammad Daud',
        email: 'daud@student.com',
        regNo: '2021-Arid-4568',
        technology: 'Web Development',
        hasShownInterest: false,
        internshipStatus: 2,
        certificateStatus: 1,
        createdAt: new Date().toISOString()
      },
      {
        studentID: 4,
        name: 'Nauman Khan',
        email: 'nauman@student.com',
        regNo: '2021-Arid-4569',
        technology: 'DevOps',
        hasShownInterest: true,
        internshipStatus: 1,
        certificateStatus: 0,
        createdAt: new Date().toISOString()
      },
      {
        studentID: 5,
        name: 'Hassan Ahmed',
        email: 'hassan@student.com',
        regNo: '2021-Arid-4570',
        technology: 'Data Science',
        hasShownInterest: false,
        internshipStatus: 0,
        certificateStatus: 0,
        createdAt: new Date().toISOString()
      }
    ];

    this.mockAssignments = [
      {
        assignmentID: 1,
        studentID: 1,
        companyID: 1,
        studentName: 'Qadis Parvez',
        companyName: 'TechCorp Solutions',
        status: 'Assigned',
        createdAt: new Date().toISOString()
      },
      {
        assignmentID: 2,
        studentID: 2,
        companyID: 2,
        studentName: 'Ali Ansari',
        companyName: 'TechCorp Solutions',
        status: 'Assigned',
        createdAt: new Date().toISOString()
      }
    ];

    this.mockCertificates = [
      {
        certificateID: 1,
        studentID: 1,
        companyID: 1,
        studentName: 'Qadis Parvez',
        companyName: 'TechCorp Solutions',
        issuedDate: new Date().toISOString(),
        status: 'Issued'
      },
      {
        certificateID: 2,
        studentID: 2,
        companyID: 2,
        studentName: 'Ali Ansari',
        companyName: 'TechCorp Solutions',
        issuedDate: new Date().toISOString(),
        status: 'Pending'
      }
    ];
  }

  // Get mock users (for login fallback)
  async getMockUsers() {
    return this.mockUsers;
  }

  // Get mock companies
  async getMockCompanies() {
    return this.mockCompanies;
  }

  // Get mock students
  async getMockStudents() {
    return this.mockStudents;
  }

  // Get mock assignments
  async getMockAssignments() {
    return this.mockAssignments;
  }

  // Get mock certificates
  async getMockCertificates() {
    return this.mockCertificates;
  }

  // Cache data to local storage
  async cacheData(key, data) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
      console.log(`[MockDataService] Cached ${key}:`, data.length || Object.keys(data).length);
    } catch (error) {
      console.error(`[MockDataService] Failed to cache ${key}:`, error);
    }
  }

  // Get cached data
  async getCachedData(key) {
    try {
      const data = await AsyncStorage.getItem(key);
      if (data) {
        console.log(`[MockDataService] Retrieved cached ${key}`);
        return JSON.parse(data);
      }
    } catch (error) {
      console.error(`[MockDataService] Failed to get cached ${key}:`, error);
    }
    return null;
  }

  // Clear all cached data
  async clearCache() {
    try {
      await AsyncStorage.removeItem('cached_companies');
      await AsyncStorage.removeItem('cached_students');
      await AsyncStorage.removeItem('cached_assignments');
      await AsyncStorage.removeItem('cached_certificates');
      console.log('[MockDataService] Cache cleared');
    } catch (error) {
      console.error('[MockDataService] Failed to clear cache:', error);
    }
  }
}

const mockDataService = new MockDataService();
export default mockDataService;
