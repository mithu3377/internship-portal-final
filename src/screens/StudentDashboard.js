import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const { navigate, currentScreen } = useNavigation();
  const [student, setStudent] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Get the correct UserID - handle both PascalCase and camelCase
        const userId = user?.UserID ?? user?.userID ?? user?.id;
        
        if (!userId) {
          console.warn('StudentDashboard: No UserID found in user object:', user);
          setStudent(null);
          setAssignments([]);
          setLoading(false);
          return;
        }
        
        // Load the logged-in student's record - ONLY by UserID, never by name
        let normalizedStudent = null;
        try {
          const studentRecord = await apiService.getStudentByUserId(userId);
          normalizedStudent = Array.isArray(studentRecord) ? studentRecord[0] : studentRecord;
          
          // Validate that we got the right student - check UserID matches
          if (normalizedStudent && userId) {
            const studentUserId = normalizedStudent.userID ?? normalizedStudent.UserID;
            if (studentUserId !== userId) {
              console.error('StudentDashboard: UserID mismatch! Expected:', userId, 'Got:', studentUserId);
              normalizedStudent = null; // Reject this student record
            }
          }
        } catch (innerErr) {
          // If not found or 404, try fallback - but ONLY by UserID, NEVER by name
          const message = (innerErr && innerErr.message ? innerErr.message : '').toLowerCase();
          if (message.includes('not found') || message.includes('404')) {
            try {
              const all = await apiService.getStudents();
              // Ensure all is an array
              const allArray = Array.isArray(all) ? all : (all ? [all] : []);
              // ONLY match by UserID - name matching can match wrong students!
              const byUserId = allArray.find(s => {
                const sUserId = s.userID ?? s.UserID;
                return sUserId === userId;
              });
              if (byUserId) {
                normalizedStudent = byUserId;
                console.log('StudentDashboard: Found student via fallback UserID match');
              } else {
                console.warn('StudentDashboard: No student found for UserID:', userId);
                normalizedStudent = null; // Don't use name matching - too error-prone
              }
            } catch (fallbackErr) {
              console.warn('StudentDashboard: Fallback load of students failed:', fallbackErr);
              normalizedStudent = null;
            }
          } else {
            console.error('StudentDashboard: Error loading student:', innerErr);
            throw innerErr;
          }
        }
        // Normalize to a consistent camelCase object for reliable rendering/status
        // BUT FIRST: Validate UserID matches logged-in user
        let normalizedCamel = null;
        if (normalizedStudent) {
          const studentUserId = normalizedStudent.userID ?? normalizedStudent.UserID;
          if (studentUserId !== userId) {
            console.error('StudentDashboard: CRITICAL - UserID mismatch! Expected:', userId, 'Got:', studentUserId, 'Student:', normalizedStudent);
            // Reject this student record completely
            normalizedStudent = null;
          } else {
            normalizedCamel = {
              studentID: normalizedStudent.studentID ?? normalizedStudent.StudentID,
              userID: studentUserId,
              name: normalizedStudent.name ?? normalizedStudent.Name,
              regNo: normalizedStudent.regNo ?? normalizedStudent.RegNo,
              technology: normalizedStudent.technology ?? normalizedStudent.Technology,
              hasShownInterest: normalizedStudent.hasShownInterest ?? normalizedStudent.HasShownInterest ?? (normalizedStudent.internshipStatus ?? normalizedStudent.InternshipStatus) === 1,
              assignedCompanyID: normalizedStudent.assignedCompanyID ?? normalizedStudent.AssignedCompanyID ?? null,
              assignedCompanyName: normalizedStudent.assignedCompanyName ?? normalizedStudent.AssignedCompanyName ?? null,
              internshipStatus: normalizedStudent.internshipStatus ?? normalizedStudent.InternshipStatus ?? 0,
              certificateStatus: normalizedStudent.certificateStatus ?? normalizedStudent.CertificateStatus ?? 1,
            };
          }
        }
        
        console.log('StudentDashboard: Loaded student data:', {
          loggedInUserID: userId,
          studentUserID: normalizedCamel?.userID,
          name: normalizedCamel?.name,
          regNo: normalizedCamel?.regNo,
          internshipStatus: normalizedCamel?.internshipStatus,
          assignedCompanyID: normalizedCamel?.assignedCompanyID,
          assignedCompanyName: normalizedCamel?.assignedCompanyName,
        });
        
        setStudent(normalizedCamel);

        // Load assignments for the logged-in student - use StudentID for accurate matching
        let studentAssignments = [];
        if (normalizedCamel?.studentID) {
          try {
            // Try to get assignments by StudentID first (most accurate)
            const rawAssignments = await apiService.getAssignmentsByStudent(normalizedCamel.studentID);
            // Ensure it's an array
            const assignmentsArray = Array.isArray(rawAssignments) ? rawAssignments : (rawAssignments ? [rawAssignments] : []);
            
            // Normalize assignments to handle both camelCase and PascalCase
            studentAssignments = assignmentsArray.map(a => ({
              assignmentID: a.assignmentID ?? a.AssignmentID,
              studentID: a.studentID ?? a.StudentID,
              companyID: a.companyID ?? a.CompanyID,
              studentName: a.studentName ?? a.StudentName,
              companyName: a.companyName ?? a.CompanyName,
              status: a.status ?? a.Status ?? 1,
              progress: a.progress ?? a.Progress ?? 0,
              assignedDate: a.assignedDate ?? a.AssignedDate,
              startDate: a.startDate ?? a.StartDate,
              endDate: a.endDate ?? a.EndDate,
              certificateIssued: a.certificateIssued ?? a.CertificateIssued ?? false,
            }));
          } catch (err) {
            console.warn('StudentDashboard: Could not load assignments by StudentID, trying all assignments:', err);
            // Fallback: load all and filter by StudentID
            const allAssignments = await apiService.getAssignments();
            const filtered = (allAssignments || []).filter(a => 
              (a.studentID || a.StudentID) === normalizedCamel.studentID
            );
            
            // Normalize filtered assignments
            studentAssignments = filtered.map(a => ({
              assignmentID: a.assignmentID ?? a.AssignmentID,
              studentID: a.studentID ?? a.StudentID,
              companyID: a.companyID ?? a.CompanyID,
              studentName: a.studentName ?? a.StudentName,
              companyName: a.companyName ?? a.CompanyName,
              status: a.status ?? a.Status ?? 1,
              progress: a.progress ?? a.Progress ?? 0,
              assignedDate: a.assignedDate ?? a.AssignedDate,
              startDate: a.startDate ?? a.StartDate,
              endDate: a.endDate ?? a.EndDate,
              certificateIssued: a.certificateIssued ?? a.CertificateIssued ?? false,
            }));
          }
        }
        
        console.log('StudentDashboard: Loaded assignments:', {
          count: studentAssignments.length,
          assignments: studentAssignments.map(a => ({
            studentID: a.studentID,
            studentName: a.studentName,
            companyName: a.companyName,
            status: a.status,
            certificateIssued: a.certificateIssued,
          })),
        });
        
        setAssignments(studentAssignments);
      } catch (error) {
        console.error('StudentDashboard: Failed to load data:', error);
        setAssignments([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user?.id, currentScreen]); // Reload when screen becomes active or user changes

  const getStatusText = (status) => {
    switch (status) {
      // For Student.InternshipStatus: 0=Not Assigned, 1=Shown Interest, 2=Assigned
      // For Assignment.Status: 1=Assigned, 2=In Progress, 3=Completed
      case 0: return 'Not Assigned';
      case 1: return 'Shown Interest';
      case 2: return 'Assigned';
      case 3: return 'In Progress';
      case 4: return 'Completed';
      default: return 'Not Assigned';
    }
  };

  const getCertificateText = (certificateStatus) => {
    switch (certificateStatus) {
      case 1: return 'Not Available';
      case 2: return 'In Progress';
      case 3: return 'Issued';
      default: return 'Not Available';
    }
  };

  // Determine the most relevant current assignment (prefer active one, but also check completed ones for certificates)
  const currentAssignment = assignments.find(a => a.status === 2) 
    || assignments.find(a => a.status === 1)
    || assignments.find(a => a.status === 3 && a.certificateIssued === true) // Check completed assignments with certificates
    || assignments.find(a => a.status === 3) // Fallback to any completed assignment
    || assignments[0] // Fallback to first assignment if any exist
    || null;

  // Check if student is actually assigned - STRICT CHECK
  // ONLY show assignment details if internshipStatus === 2 (Assigned)
  // This ensures unassigned students (status 0 or 1) never show assignment details
  const isAssigned = student 
    && student.internshipStatus === 2 // MUST be status 2 (Assigned)
    && (student.assignedCompanyID !== null && student.assignedCompanyID !== undefined && student.assignedCompanyID !== 0)
    && (
      !currentAssignment || // No assignment record is OK if student record says assigned
      (currentAssignment && (currentAssignment.studentID === student.studentID || currentAssignment.StudentID === student.studentID)) // Assignment belongs to this student
    );
  
  // Debug logging
  if (student) {
    console.log('StudentDashboard: Assignment check:', {
      studentID: student.studentID,
      internshipStatus: student.internshipStatus,
      assignedCompanyID: student.assignedCompanyID,
      hasCurrentAssignment: !!currentAssignment,
      currentAssignmentStudentID: currentAssignment?.studentID || currentAssignment?.StudentID,
      isAssigned,
    });
  }

  const getCompanyName = () => {
    if (currentAssignment) {
      return currentAssignment.companyName;
    }
    if (student?.assignedCompanyName || student?.AssignedCompanyName) {
      return student.assignedCompanyName || student.AssignedCompanyName;
    }
    return 'Not Assigned';
  };

  const getInternshipStatus = () => {
    if (currentAssignment) {
      return getStatusText(currentAssignment.status);
    }
    if (student?.internshipStatus !== undefined || student?.InternshipStatus !== undefined) {
      return getStatusText(student.internshipStatus ?? student.InternshipStatus);
    }
    return 'Not Assigned';
  };

  const getCertificateStatus = () => {
    // First check assignment's certificateIssued flag (most reliable)
    if (currentAssignment && currentAssignment.certificateIssued === true) {
      console.log('StudentDashboard: Certificate found in assignment:', currentAssignment.certificateIssued);
      return getCertificateText(3); // Issued
    }
    
    // Then check student's certificateStatus
    const certStatus = student?.certificateStatus ?? student?.CertificateStatus;
    if (certStatus !== undefined && certStatus === 3) {
      console.log('StudentDashboard: Certificate found in student record:', certStatus);
      return getCertificateText(3); // Issued
    }
    
    // Check if any assignment has certificate issued
    const hasCertificate = assignments.some(a => a.certificateIssued === true);
    if (hasCertificate) {
      console.log('StudentDashboard: Certificate found in assignments list');
      return getCertificateText(3); // Issued
    }
    
    // Default to checking student certificate status
    if (certStatus !== undefined) {
      return getCertificateText(certStatus);
    }
    
    return 'Not Available';
  };


  if (loading) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.welcomeBanner}>
          <Text style={styles.graduationIcon}>🎓</Text>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeText}>Welcome Back,</Text>
            <Text style={styles.userName}>{user?.name}</Text>
          </View>
        </View>
        <View style={{ padding: 20 }}>
          <Text>Loading your internship status...</Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Banner */}
      <View style={styles.welcomeBanner}>
        <Text style={styles.graduationIcon}>🎓</Text>
        <View style={styles.welcomeTextContainer}>
          <Text style={styles.welcomeText}>Welcome Back,</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
      </View>

      {/* Student Information */}
      {student ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Information</Text>
          <View style={styles.statusCard}>
            <View style={styles.statusItem}>
              <Text style={styles.statusIcon}>🎓</Text>
              <Text style={styles.statusLabel}>Registration No :</Text>
              <Text style={styles.statusValue}>{student.regNo}</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusIcon}>💻</Text>
              <Text style={styles.statusLabel}>Technology :</Text>
              <Text style={styles.statusValue}>{student.technology || 'Not specified'}</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusIcon}>📋</Text>
              <Text style={styles.statusLabel}>Interest Shown :</Text>
              <Text style={styles.statusValue}>{student.hasShownInterest ? 'Yes' : 'No'}</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Information</Text>
          <View style={styles.statusCard}>
            <View style={styles.noInternshipContainer}>
              <Text style={styles.noInternshipIcon}>⚠️</Text>
              <Text style={styles.noInternshipText}>Student profile not found</Text>
              <Text style={styles.noInternshipSubtext}>
                Your student record could not be loaded. Please contact support.
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Internship Status Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Internship Status</Text>
        <View style={styles.statusCard}>
          {isAssigned ? (
            // Show detailed status if assigned (status === 2)
            <>
              <View style={styles.statusItem}>
                <Text style={styles.statusIcon}>🏢</Text>
                <Text style={styles.statusLabel}>Company :</Text>
                <Text style={styles.statusValue}>
                  {getCompanyName()}
                </Text>
              </View>
              <View style={styles.statusItem}>
                <Text style={styles.statusIcon}>📊</Text>
                <Text style={styles.statusLabel}>Status :</Text>
                <Text style={styles.statusValue}>
                  {getInternshipStatus()}
                </Text>
              </View>
              <View style={styles.statusItem}>
                <Text style={styles.statusIcon}>📜</Text>
                <Text style={styles.statusLabel}>Certificate :</Text>
                  <View style={styles.certificateContainer}>
                  <Text style={[
                    styles.statusValue,
                    (() => {
                      const certStatus = getCertificateStatus();
                      return certStatus === 'Issued';
                    })() && styles.certificateIssuedText
                  ]}>
                    {getCertificateStatus()}
                  </Text>
                  {(() => {
                    const certStatus = getCertificateStatus();
                    const hasCert = certStatus === 'Issued' || 
                                   student?.certificateStatus === 3 || 
                                   student?.CertificateStatus === 3 ||
                                   currentAssignment?.certificateIssued === true ||
                                   assignments.some(a => a.certificateIssued === true);
                    return hasCert;
                  })() && (
                    <View style={styles.certificateBadge}>
                      <Text style={styles.certificateBadgeText}>✓</Text>
                    </View>
                  )}
                </View>
              </View>
              {currentAssignment?.progress !== undefined && (
                <View style={styles.statusItem}>
                  <Text style={styles.statusIcon}>📈</Text>
                  <Text style={styles.statusLabel}>Progress :</Text>
                  <Text style={styles.statusValue}>{currentAssignment.progress}%</Text>
                </View>
              )}
            </>
          ) : student && student.internshipStatus === 1 ? (
            // Show status when interest is shown (status === 1)
            <>
              <View style={styles.statusItem}>
                <Text style={styles.statusIcon}>📊</Text>
                <Text style={styles.statusLabel}>Status :</Text>
                <Text style={styles.statusValue}>
                  {getInternshipStatus()}
                </Text>
              </View>
              <View style={styles.statusItem}>
                <Text style={styles.statusIcon}>💼</Text>
                <Text style={styles.statusLabel}>Interest Shown :</Text>
                <Text style={styles.statusValue}>Yes</Text>
              </View>
              <View style={styles.noInternshipContainer}>
                <Text style={styles.noInternshipIcon}>⏳</Text>
                <Text style={styles.noInternshipText}>Waiting for Assignment</Text>
                <Text style={styles.noInternshipSubtext}>
                  You have shown interest. An admin will assign you to a company soon.
                </Text>
              </View>
            </>
          ) : (
            // Show message if not assigned and no interest shown
            <View style={styles.noInternshipContainer}>
              <Text style={styles.noInternshipIcon}>📭</Text>
              <Text style={styles.noInternshipText}>No internship assigned yet</Text>
              <Text style={styles.noInternshipSubtext}>
                {student?.hasShownInterest 
                  ? 'You have shown interest. An admin will assign you to a company soon.'
                  : 'Show interest in an internship to get started.'}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>History</Text>
        <View style={styles.historyCard}>
          <Text style={styles.historyLabel}>Past Internships:</Text>
          <Text style={styles.historyValue}>
            {assignments.filter(a => a.status === 3).length}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[
            styles.requestButton,
            (!!student?.hasShownInterest || !!(student?.internshipStatus && student.internshipStatus >= 1)) && styles.requestButtonDisabled
          ]}
          onPress={() => navigate('InternshipRequestScreen')}
          disabled={!!(student?.hasShownInterest || (student?.internshipStatus && student.internshipStatus >= 1))}
        >
          <Text style={[
            styles.buttonText,
            (!!student?.hasShownInterest || !!(student?.internshipStatus && student.internshipStatus >= 1)) && styles.buttonTextDisabled
          ]}>
            {(student?.hasShownInterest || (student?.internshipStatus && student.internshipStatus >= 1)) 
              ? 'Already Applied' 
              : 'Request For Internship'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  welcomeBanner: {
    backgroundColor: '#667EEA',
    paddingHorizontal: 20,
    paddingVertical: 30,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  graduationIcon: {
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
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  statusLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginRight: 8,
  },
  statusValue: {
    fontSize: 16,
    color: '#666',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  historyValue: {
    fontSize: 16,
    color: '#666',
  },
  buttonContainer: {
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 40,
  },
  requestButton: {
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
  requestButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  buttonTextDisabled: {
    color: '#666666',
  },
  noInternshipContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  noInternshipIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  noInternshipText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  noInternshipSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  certificateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  certificateIssuedText: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  certificateBadge: {
    marginLeft: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  certificateBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default StudentDashboard;
