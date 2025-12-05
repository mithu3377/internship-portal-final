// API Service for React Native
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mockDataService from './MockDataService';

// Possible backend URLs to try in order. If using a physical device, replace or
// add your machine IP (e.g. 'http://192.168.1.100:5143/api') to the list or set
// the `API_BASE_URL` environment variable when bundling the app.
const POSSIBLE_URLS = [
  // Try localhost first — works when using `adb reverse` or when
  // the development environment maps emulator requests to host.
  'http://localhost:5143/api', // prefer localhost (adb reverse -> host)
  'http://10.0.2.2:5143/api', // Android emulator special alias
  // Add your LAN IP here if you run on a physical device, e.g.:
  // 'http://192.168.1.100:5143/api',
];

// If an explicit environment variable is provided at build time, prefer it.
if (process.env.API_BASE_URL) {
  console.log('[ApiService] Using API_BASE_URL from environment:', process.env.API_BASE_URL);
}

class ApiService {
  constructor() {
    this.token = null;
    this.baseUrl = process.env.API_BASE_URL || null; // resolved base URL
    this._resolvingBaseUrl = false;
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
  }

  // Get authentication headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    // Quick workaround for IIS/IIS Express host binding issues seen
    // with Android emulator (Host header becomes `10.0.2.2:5143` and
    // IIS Express may reject it with 400 - Invalid Hostname).
    // When running on Android and no explicit API_BASE_URL is set,
    // add a Host header that matches the backend binding (localhost:5143).
    // This is a guarded workaround — preferred fix is to run the backend
    // with Kestrel or add a binding for 10.0.2.2 in IIS Express.
    try {
      if (Platform.OS === 'android' && !process.env.API_BASE_URL) {
        headers.Host = 'localhost:5143';
        // eslint-disable-next-line no-console
        console.log('[ApiService] Added Host header for Android emulator:', headers.Host);
      }
    } catch (e) {
      // ignore environment/platform detection errors
    }

    return headers;
  }

  // Resolve a reachable base URL from POSSIBLE_URLS (first successful one)
  async ensureBaseUrl() {
    if (this.baseUrl) return; // already set
    if (this._resolvingBaseUrl) {
      // Wait until other resolution finishes
      while (this._resolvingBaseUrl) {
        // small delay
        // eslint-disable-next-line no-await-in-loop
        await new Promise((r) => setTimeout(r, 100));
      }
      return;
    }

    this._resolvingBaseUrl = true;
    try {
      // If an explicit env var is provided, use it
      if (process.env.API_BASE_URL) {
        this.baseUrl = process.env.API_BASE_URL;
        console.log('[ApiService] Using API_BASE_URL from environment (resolved):', this.baseUrl);
        return;
      }

      // Build a candidate list dynamically so emulator/device hosts are preferred
      const candidates = [...POSSIBLE_URLS];
      try {
        if (Platform.OS === 'android') {
          // On Android emulator prefer 10.0.2.2 which maps to host machine
          const emuIdx = candidates.findIndex((u) => u.includes('10.0.2.2'));
          if (emuIdx > -1) {
            const emu = candidates.splice(emuIdx, 1)[0];
            candidates.unshift(emu);
            console.log('[ApiService] Android emulator detected, preferring', emu);
          }
        }
      } catch (e) {
        // ignore platform detection
      }

      // Try each possible URL with a short timeout to find the first responsive backend.
      // Probe both a likely swagger path and the root host in case swagger is disabled.
      for (let i = 0; i < candidates.length; i += 1) {
        const candidate = candidates[i];
        const hostRoot = candidate.replace(/\/api$/, '');
        const probes = [`${hostRoot}/swagger`, hostRoot, candidate];
        for (let p = 0; p < probes.length; p += 1) {
          const probeUrl = probes[p];
          try {
            const ctrl = new AbortController();
            const tId = setTimeout(() => ctrl.abort(), 3000);
            /* eslint-disable no-await-in-loop */
            const resp = await fetch(probeUrl, { method: 'GET', signal: ctrl.signal });
            clearTimeout(tId);
            if (resp && resp.ok) {
              this.baseUrl = candidate;
              console.log('[ApiService] Resolved backend URL to:', this.baseUrl, 'via probe', probeUrl);
              return;
            }
          } catch (e) {
            // ignore and try next probe
          }
        }
      }

      // Fallback to first possible URL (best effort)
      this.baseUrl = POSSIBLE_URLS[0];
      console.warn('[ApiService] Could not auto-resolve backend; falling back to', this.baseUrl);
    } finally {
      this._resolvingBaseUrl = false;
    }
  }

  // Generic API call method
  async apiCall(endpoint, method = 'GET', data = null) {
    // Create AbortController for timeout compatibility
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    try {
      await this.ensureBaseUrl();
      const url = `${this.baseUrl}${endpoint}`;
      console.log(`[ApiService] Making API call to: ${url}`);
      console.log(`[ApiService] Method: ${method}, Endpoint: ${endpoint}`);
      console.log(`[ApiService] API Base URL: ${this.baseUrl}`);
      console.log(`[ApiService] Platform: ${Platform.OS}`);
      
      const config = {
        method,
        headers: this.getHeaders(),
        signal: controller.signal,
      };

      if (data && (method === 'POST' || method === 'PUT')) {
        const bodyString = JSON.stringify(data);
        config.body = bodyString;
        console.log(`[ApiService] Request body: ${bodyString}`);
      }

      console.log(`[ApiService] Request config:`, config);
      const response = await fetch(url, config);
      
      // Clear the timeout since request completed
      clearTimeout(timeoutId);
      
      console.log('API response status:', response.status);
      console.log('API response headers:', Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API error response text:', errorText);
        console.error('API error status:', response.status);
        console.error('API error URL:', url);
        
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { message: errorText };
        }
        console.error('API error response:', errorData);
        
        // Extract error message from backend response format: { Success, Message, Data } or { success, message, data }
        let errorMessage;
        if (errorData && typeof errorData === 'object') {
          // Check for uppercase format
          if ('Message' in errorData && errorData.Message) {
            errorMessage = errorData.Message;
          }
          // Check for lowercase format
          else if ('message' in errorData && errorData.message) {
            errorMessage = errorData.message;
          }
          // Fallback to default messages based on status code
          else {
            switch (response.status) {
              case 400:
                errorMessage = 'Invalid request. Please check your input.';
                break;
              case 401:
                errorMessage = 'Invalid email or password.';
                break;
              case 403:
                errorMessage = 'Access denied.';
                break;
              case 404:
                errorMessage = 'API endpoint not found.';
                break;
              case 500:
                errorMessage = errorData.Message || errorData.message || 'Server error. Please try again later.';
                break;
              case 503:
                errorMessage = 'Service unavailable. Please try again later.';
                break;
              default:
                errorMessage = errorData.message || errorData.Message || `HTTP error! status: ${response.status}`;
            }
          }
        } else {
          errorMessage = errorData.message || `HTTP error! status: ${response.status}`;
        }
        
        throw new Error(errorMessage);
      }

      // Safely handle cases where response has no JSON body (e.g., 204 No Content)
      const contentType = response.headers.get('content-type') || '';
      if (response.status === 204) {
        console.log('API success response: No Content (204)');
        return {};
      }

      // Some endpoints may return empty body with 200/201
      // Read as text first; parse JSON only when present
      const rawText = await response.text();
      if (!rawText) {
        console.log('API success response: Empty body');
        return {};
      }

      if (!contentType.toLowerCase().includes('application/json')) {
        console.log('API success response (non-JSON):', rawText);
        return { message: rawText };
      }

      const result = JSON.parse(rawText);
      console.log('API success response:', result);
      console.log('API response type:', typeof result);
      console.log('API response is array:', Array.isArray(result));
      
      // Handle backend response format: { Success, Message, Data } or { success, message, data }
      // Extract Data/data property if present, otherwise return the result as-is
      if (result && typeof result === 'object') {
        // Check for uppercase format: { Success, Message, Data }
        if ('Success' in result && 'Data' in result) {
          // If Success is false, throw an error with the message
          if (result.Success === false) {
            const errorMessage = result.Message || 'API request failed';
            console.error('API returned error:', errorMessage);
            throw new Error(errorMessage);
          }
          // Return the Data property
          console.log('API unwrapped Data from response');
          const unwrappedData = result.Data;
          console.log('API unwrapped data type:', typeof unwrappedData, 'is array:', Array.isArray(unwrappedData));
          return unwrappedData;
        }
        // Check for lowercase format: { success, message, data }
        if ('success' in result && 'data' in result) {
          // If success is false, throw an error with the message
          if (result.success === false) {
            const errorMessage = result.message || 'API request failed';
            console.error('API returned error:', errorMessage);
            throw new Error(errorMessage);
          }
          // Return the data property
          console.log('API unwrapped data from response');
          const unwrappedData = result.data;
          console.log('API unwrapped data type:', typeof unwrappedData, 'is array:', Array.isArray(unwrappedData));
          console.log('API unwrapped data length:', Array.isArray(unwrappedData) ? unwrappedData.length : 'N/A');
          return unwrappedData;
        }
        // If it's an array directly, return as-is
        if (Array.isArray(result)) {
          console.log('API response is array, returning as-is. Length:', result.length);
          return result;
        }
        // If it's an object without the wrapper, return as-is
        console.log('API response is object without wrapper, returning as-is');
        return result;
      }
      
      return result;
    } catch (error) {
      // Clear the timeout in case of error
      clearTimeout(timeoutId);
      
      console.error('API call failed:', error);
      
      // Handle network errors and timeouts
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        console.error('[ApiService] Network error - Backend may not be accessible');
        console.error('[ApiService] Check if backend is running on:', this.baseUrl || POSSIBLE_URLS[0]);
        throw new Error(`Network request failed. Please ensure the backend is running and accessible at ${this.baseUrl || POSSIBLE_URLS[0]}`);
      }
      
      // Handle timeout errors
      if (error.name === 'AbortError' || error.name === 'TimeoutError') {
        console.error('[ApiService] Request timeout - Backend may not be responding');
        throw new Error(`Request timed out. Please check if the backend is running on ${this.baseUrl || POSSIBLE_URLS[0]}`);
      }
      
      console.error('[ApiService] API call error:', error.message);
      throw error;
    }
  }

  // Authentication API calls
  async login(username, password) {
    try {
      return await this.apiCall('/auth/login', 'POST', { username, password });
    } catch (error) {
      console.warn('[ApiService] login failed, trying mock authentication:', error.message);
      // Fallback to mock authentication
      const users = await mockDataService.getMockUsers();
      const user = users.find(u => u.username === username);
      
      if (user && user.password === password) {
        console.log('[ApiService] Mock login successful for user:', username);
        return {
          user: {
            id: user.userID,
            userId: user.userID,
            username: user.username,
            email: user.email,
            name: user.name,
            role: user.role
          },
          token: 'mock-token-' + user.userID
        };
      }
      
      throw new Error('Invalid username or password');
    }
  }

  async register(userData) {
    return this.apiCall('/auth/register', 'POST', userData);
  }

  async getProfile() {
    return this.apiCall('/auth/profile');
  }

  // Company API calls
  async getCompanies() {
    console.log('[ApiService] getCompanies() called');
    try {
      const result = await this.apiCall('/companies');
      console.log('[ApiService] getCompanies API result:', Array.isArray(result) ? `Array with ${result.length} items` : typeof result, result?.slice?.(0, 1));
      // Cache successful result
      if (Array.isArray(result)) {
        await mockDataService.cacheData('cached_companies', result);
        console.log('[ApiService] Cached companies data');
      }
      return result;
    } catch (error) {
      console.warn('[ApiService] getCompanies failed, trying cache/mock:', error.message);
      try {
        // Try cached data first
        const cached = await mockDataService.getCachedData('cached_companies');
        if (cached && Array.isArray(cached) && cached.length > 0) {
          console.log('[ApiService] Using cached companies, count:', cached.length);
          return cached;
        }
      } catch (cacheError) {
        console.warn('[ApiService] Error getting cached companies:', cacheError.message);
      }
      // Fallback to mock data
      try {
        console.log('[ApiService] Using mock companies (backend unavailable)');
        const mockCompanies = await mockDataService.getMockCompanies();
        console.log('[ApiService] Mock companies count:', mockCompanies?.length || 0);
        if (mockCompanies && mockCompanies.length > 0) {
          await mockDataService.cacheData('cached_companies', mockCompanies);
        }
        return mockCompanies;
      } catch (mockError) {
        console.error('[ApiService] Error getting mock companies:', mockError.message);
        console.error('[ApiService] Returning empty array as last resort');
        return [];
      }
    }
  }

  async getCompany(id) {
    return this.apiCall(`/companies/${id}`);
  }

  async createCompany(companyData) {
    return this.apiCall('/companies', 'POST', companyData);
  }

  async updateCompany(id, companyData) {
    return this.apiCall(`/companies/${id}`, 'PUT', companyData);
  }

  async deleteCompany(id) {
    return this.apiCall(`/companies/${id}`, 'DELETE');
  }

  async getCompaniesByManager(managerId) {
    return this.apiCall(`/companies/manager/${managerId}`);
  }

  // Student API calls
  async getStudents() {
    try {
      const result = await this.apiCall('/students');
      // Cache successful result
      if (Array.isArray(result)) {
        await mockDataService.cacheData('cached_students', result);
      }
      return result;
    } catch (error) {
      console.warn('[ApiService] getStudents failed, trying cache/mock:', error.message);
      // Try cached data first
      const cached = await mockDataService.getCachedData('cached_students');
      if (cached) {
        console.log('[ApiService] Using cached students');
        return cached;
      }
      // Fallback to mock data
      console.log('[ApiService] Using mock students (backend unavailable)');
      const mockStudents = await mockDataService.getMockStudents();
      await mockDataService.cacheData('cached_students', mockStudents);
      return mockStudents;
    }
  }

  async getStudent(id) {
    return this.apiCall(`/students/${id}`);
  }

  async getStudentByUserId(userId) {
    return this.apiCall(`/students/user/${userId}`);
  }

  async createStudent(studentData) {
    return this.apiCall('/students', 'POST', studentData);
  }

  async updateStudent(id, studentData) {
    return this.apiCall(`/students/${id}`, 'PUT', studentData);
  }

  async deleteStudent(id) {
    return this.apiCall(`/students/${id}`, 'DELETE');
  }

  async getAvailableStudents() {
    return this.apiCall('/students/available');
  }

  async getAvailableStudentsByCompany(companyId) {
    return this.apiCall(`/students/available/company/${companyId}`);
  }

  // Assignment API calls
  async getAssignments() {
    try {
      const result = await this.apiCall('/assignments');
      // Cache successful result
      if (Array.isArray(result)) {
        await mockDataService.cacheData('cached_assignments', result);
      }
      return result;
    } catch (error) {
      console.warn('[ApiService] getAssignments failed, trying cache/mock:', error.message);
      // Try cached data first
      const cached = await mockDataService.getCachedData('cached_assignments');
      if (cached) {
        console.log('[ApiService] Using cached assignments');
        return cached;
      }
      // Fallback to mock data
      console.log('[ApiService] Using mock assignments (backend unavailable)');
      const mockAssignments = await mockDataService.getMockAssignments();
      await mockDataService.cacheData('cached_assignments', mockAssignments);
      return mockAssignments;
    }
  }

  async getAssignment(id) {
    return this.apiCall(`/assignments/${id}`);
  }

  async createAssignment(assignmentData) {
    return this.apiCall('/assignments', 'POST', assignmentData);
  }

  async updateAssignment(id, assignmentData) {
    return this.apiCall(`/assignments/${id}`, 'PUT', assignmentData);
  }

  async deleteAssignment(id) {
    return this.apiCall(`/assignments/${id}`, 'DELETE');
  }

  async getAssignmentsByStudent(studentId) {
    return this.apiCall(`/assignments/student/${studentId}`);
  }

  async getAssignmentsByCompany(companyId) {
    return this.apiCall(`/assignments/company/${companyId}`);
  }

  async getAssignmentsByManager(managerId) {
    return this.apiCall(`/assignments/manager/${managerId}`);
  }

  // Certificate API calls
  async getCertificates() {
    try {
      const result = await this.apiCall('/certificates');
      // Cache successful result
      if (Array.isArray(result)) {
        await mockDataService.cacheData('cached_certificates', result);
      }
      return result;
    } catch (error) {
      console.warn('[ApiService] getCertificates failed, trying cache/mock:', error.message);
      // Try cached data first
      const cached = await mockDataService.getCachedData('cached_certificates');
      if (cached) {
        console.log('[ApiService] Using cached certificates');
        return cached;
      }
      // Fallback to mock data
      console.log('[ApiService] Using mock certificates (backend unavailable)');
      const mockCertificates = await mockDataService.getMockCertificates();
      await mockDataService.cacheData('cached_certificates', mockCertificates);
      return mockCertificates;
    }
  }

  async getCertificate(id) {
    return this.apiCall(`/certificates/${id}`);
  }

  async createCertificate(certificateData) {
    return this.apiCall('/certificates', 'POST', certificateData);
  }

  async updateCertificate(id, certificateData) {
    return this.apiCall(`/certificates/${id}`, 'PUT', certificateData);
  }

  async deleteCertificate(id) {
    return this.apiCall(`/certificates/${id}`, 'DELETE');
  }

  async getCertificatesByStudent(studentId) {
    return this.apiCall(`/certificates/student/${studentId}`);
  }

  async getCertificatesByCompany(companyId) {
    return this.apiCall(`/certificates/company/${companyId}`);
  }
}

// Create a singleton instance
const apiService = new ApiService();

export default apiService;





