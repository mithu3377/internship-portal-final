import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext.js';
import { useNavigation } from '../context/NavigationContext.js';
import apiService from '../services/ApiService.js';

const GenerateInternshipScreen = ({ params = {} }) => {
  const [companyName, setCompanyName] = useState('');
  const [hiringFor, setHiringFor] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [internshipAllowed, setInternshipAllowed] = useState('');
  const [duration, setDuration] = useState('');
  const [startDate, setStartDate] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [existingCompany, setExistingCompany] = useState(null);
  const { user } = useAuth();
  const { navigate } = useNavigation();

  useEffect(() => {
    loadManagerCompany();
  }, [params?.selectedCompany]);

  const loadManagerCompany = async () => {
    try {
      // Check if a company was passed from navigation params
      const selectedCompany = params?.selectedCompany;
      
      if (selectedCompany) {
        // Use the selected company from ManagerDashboard
        console.log('GenerateInternshipScreen: Using selected company from params:', selectedCompany);
        setExistingCompany(selectedCompany);
        setCompanyName(selectedCompany.name || selectedCompany.Name || '');
        
        // Load existing skills if editing
        if (selectedCompany.technologies) {
          const techArray = selectedCompany.technologies.split(',').map(t => t.trim()).filter(t => t);
          setSkills(techArray);
        }
        // Pre-fill internship slots if editing
        if (selectedCompany.maxInternships || selectedCompany.MaxInternships) {
          setInternshipAllowed((selectedCompany.maxInternships || selectedCompany.MaxInternships).toString());
        }
        // Pre-fill area if editing
        if (selectedCompany.area || selectedCompany.Area) {
          setHiringFor(selectedCompany.area || selectedCompany.Area);
        }
      } else {
        // Fallback: Get the manager's first company to pre-fill company name
        const companies = await apiService.getCompaniesByManager(user?.UserID || user?.userID || user?.id || 0);
        if (companies && companies.length > 0) {
          const firstCompany = companies[0];
          setExistingCompany(firstCompany);
          setCompanyName(firstCompany.name || firstCompany.Name || '');
          // Load existing skills if editing
          if (firstCompany.technologies) {
            const techArray = firstCompany.technologies.split(',').map(t => t.trim()).filter(t => t);
            setSkills(techArray);
          }
          // Pre-fill internship slots if editing
          if (firstCompany.maxInternships || firstCompany.MaxInternships) {
            setInternshipAllowed((firstCompany.maxInternships || firstCompany.MaxInternships).toString());
          }
          // Pre-fill area if editing
          if (firstCompany.area || firstCompany.Area) {
            setHiringFor(firstCompany.area || firstCompany.Area);
          }
        }
      }
    } catch (error) {
      console.error('GenerateInternshipScreen: Error loading manager company:', error);
    }
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleGenerateInternship = async () => {
    if (loading) return;

    if (!companyName || !hiringFor || skills.length === 0 || !internshipAllowed) {
      Alert.alert('Error', 'Please fill in all required fields (Company Name, Area, at least one Skill, Max Internships)');
      return;
    }

    const internshipsCount = parseInt(internshipAllowed, 10);
    if (isNaN(internshipsCount) || internshipsCount <= 0) {
      Alert.alert('Error', 'Please enter a valid number of internships');
      return;
    }

    setLoading(true);

    try {
      const technologiesString = skills.join(', ');
      
      console.log('GenerateInternship: Creating new internship/company with data:', {
        companyName,
        area: hiringFor,
        technologies: technologiesString,
        skills,
        maxInternships: internshipsCount,
        managerID: user?.id,
      });

      // Create a new company entry (each internship posting is a company entry)
      const companyData = {
        name: companyName,
        area: hiringFor,
        technologies: technologiesString,
        maxInternships: internshipsCount,
        currentInternships: existingCompany?.currentInternships || 0, // Preserve current count when updating
        managerID: user?.UserID || user?.userID || user?.id || 0,
        managerName: user?.name || user?.username || '',
        managerEmail: user?.email || '',
        isActive: true,
      };

      // If editing existing company, update it instead of creating new
      const companyId = existingCompany?.companyID || existingCompany?.CompanyID;
      if (companyId) {
        companyData.companyID = companyId;
        companyData.currentInternships = existingCompany?.currentInternships || existingCompany?.CurrentInternships || 0; // Preserve existing count
        await apiService.updateCompany(companyId, companyData);
        Alert.alert('Success', 'Internship updated successfully!', [
          {
            text: 'OK',
            onPress: () => navigate('ManagerDashboard')
          }
        ]);
      } else {
      // Call API to create company (internship posting)
      const response = await apiService.createCompany(companyData);
      console.log('GenerateInternship: Internship/Company created successfully:', response);
        Alert.alert('Success', 'New internship posted successfully!', [
        {
          text: 'OK',
          onPress: () => navigate('ManagerDashboard')
        }
      ]);
      }
      
      // Reset form
      setHiringFor('');
      setSkills([]);
      setTechnologies('');
      setInternshipAllowed('');
      setDuration('');
      setStartDate('');
      setDescription('');
    } catch (error) {
      console.error('GenerateInternship: Error creating/updating internship:', error);
      Alert.alert(
        'Error', 
        error.message || 'Failed to create/update internship. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigate('ManagerDashboard')}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Generate Internship</Text>
      </View>
      
      <View style={styles.formContainer}>
        {/* Company Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Company Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter company name"
            placeholderTextColor="#999"
            value={companyName}
            onChangeText={setCompanyName}
          />
          <Text style={styles.helperText}>
            You can add multiple internships for the same company by using the same company name
          </Text>
        </View>

        {/* Area / Hiring For */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Area / Technology Area *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Web Development, Mobile Development, Data Science"
            placeholderTextColor="#999"
            value={hiringFor}
            onChangeText={setHiringFor}
          />
        </View>

        {/* Skills/Technologies - Multiple */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Skills/Technologies *</Text>
          
          {/* Display existing skills */}
          {skills.length > 0 && (
            <View style={styles.skillsContainer}>
              {skills.map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <Text style={styles.skillText}>{skill}</Text>
                  <TouchableOpacity
                    onPress={() => removeSkill(index)}
                    style={styles.removeSkillButton}
                  >
                    <Text style={styles.removeSkillText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
          
          {/* Add new skill input */}
          <View style={styles.addSkillContainer}>
          <TextInput
              style={[styles.input, styles.skillInput]}
              placeholder="Enter a skill (e.g., React, Node.js, Python)"
            placeholderTextColor="#999"
              value={newSkill}
              onChangeText={setNewSkill}
              onSubmitEditing={addSkill}
            />
            <TouchableOpacity
              style={styles.addSkillButton}
              onPress={addSkill}
            >
              <Text style={styles.addSkillButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.helperText}>
            Add multiple skills by entering each one and clicking "Add"
          </Text>
        </View>

        {/* Max Internships */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Max Internships Allowed *</Text>
          <TextInput
            style={styles.input}
            placeholder="Number of internship slots"
            placeholderTextColor="#999"
            value={internshipAllowed}
            onChangeText={setInternshipAllowed}
            keyboardType="numeric"
          />
          {existingCompany && (
            <Text style={styles.helperText}>
              Current: {existingCompany.currentInternships || 0} / {existingCompany.maxInternships || 0} slots filled
            </Text>
          )}
        </View>

        {/* Duration (Optional) */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Duration (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 3 Months, 6 Months"
            placeholderTextColor="#999"
            value={duration}
            onChangeText={setDuration}
          />
        </View>

        {/* Start Date (Optional) */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Start Date (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="DD/MM/YYYY"
            placeholderTextColor="#999"
            value={startDate}
            onChangeText={setStartDate}
          />
        </View>

        {/* Description (Optional) */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Internship role description or requirements"
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Generate Internship Button */}
        <TouchableOpacity 
          style={[styles.generateButton, loading && styles.disabledButton]} 
          onPress={handleGenerateInternship}
          disabled={loading}
        >
          <Text style={styles.generateButtonText}>
            {loading 
              ? (existingCompany ? 'Updating...' : 'Creating...') 
              : (existingCompany ? 'Update Internship Posting' : 'Create Internship Posting')}
          </Text>
        </TouchableOpacity>
        
        <Text style={styles.infoText}>
          💡 Tip: {existingCompany ? 'You can update this internship posting. Changes to skills and slots will be saved.' : 'You can create multiple internship postings for the same company. Each posting will be listed separately.'}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#667EEA',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 100,
  },
  generateButton: {
    backgroundColor: '#667EEA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },
  infoText: {
    fontSize: 14,
    color: '#667EEA',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  skillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#667EEA',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginRight: 6,
  },
  removeSkillButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeSkillText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 16,
  },
  addSkillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skillInput: {
    flex: 1,
    marginRight: 8,
  },
  addSkillButton: {
    backgroundColor: '#667EEA',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  addSkillButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default GenerateInternshipScreen;
