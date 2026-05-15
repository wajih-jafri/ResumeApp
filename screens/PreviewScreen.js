import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { ResumeContext } from '../ResumeContext';

const PreviewScreen = () => {
  const { resumes, currentResumeId } = useContext(ResumeContext);
  const resume = resumes[currentResumeId] || {};

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.name}>
          {resume.personalInformation?.name || 'Your Name'}
          {resume.personalInformation?.lastName && ` ${resume.personalInformation.lastName}`}
        </Text>
        
        {resume.personalInformation?.title && (
          <Text style={styles.title}>{resume.personalInformation.title}</Text>
        )}
        
        <View style={styles.contactContainer}>
          {resume.personalInformation?.email && (
            <Text style={styles.contactItem}>{resume.personalInformation.email}</Text>
          )}
          
          {resume.personalInformation?.phone && (
            <Text style={styles.contactItem}> | {resume.personalInformation.phone}</Text>
          )}
          
          {resume.personalInformation?.address && (
            <Text style={styles.contactItem}> | {resume.personalInformation.address}</Text>
          )}
        </View>
      </View>

      {/* Divider Line */}
      <View style={styles.divider} />

      {/* Objective Section */}
      {resume.objective && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>OBJECTIVE</Text>
          <Text style={styles.sectionContent}>{resume.objective}</Text>
        </View>
      )}

      {/* Education Section */}
      {resume.education?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EDUCATION</Text>
          {resume.education.map((edu, index) => (
            <View key={index} style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>{edu.degree}</Text>
                {edu.duration && <Text style={styles.itemDate}>{edu.duration}</Text>}
              </View>
              {edu.institution && <Text style={styles.itemSubtitle}>{edu.institution}</Text>}
              {edu.location && <Text style={styles.itemLocation}>{edu.location}</Text>}
              {edu.description && (
                <Text style={styles.itemDescription}>{edu.description}</Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Experience Section */}
      {resume.experience?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EXPERIENCE</Text>
          {resume.experience.map((exp, index) => (
            <View key={index} style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>{exp.title}</Text>
                {exp.duration && <Text style={styles.itemDate}>{exp.duration}</Text>}
              </View>
              {exp.company && <Text style={styles.itemSubtitle}>{exp.company}</Text>}
              {exp.location && <Text style={styles.itemLocation}>{exp.location}</Text>}
              {exp.description && (
                <Text style={styles.itemDescription}>{exp.description}</Text>
              )}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    color: '#216ef2',
    fontWeight: '600',
    marginBottom: 10,
  },
  contactContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 5,
  },
  contactItem: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    borderBottomWidth: 2,
    borderBottomColor: '#216ef2',
    paddingBottom: 5,
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
    color: '#34495e',
  },
  item: {
    marginBottom: 20,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  itemTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#2c3e50',
  },
  itemSubtitle: {
    fontStyle: 'italic',
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 3,
  },
  itemLocation: {
    color: '#95a5a6',
    fontSize: 13,
  },
  itemDate: {
    color: '#216ef2',
    fontSize: 14,
    fontWeight: '500',
  },
  itemDescription: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#34495e',
  },
});

export default PreviewScreen;