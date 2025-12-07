import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ChildProfileScreen({ navigation, route }: any) {
  const child = route.params?.child || {
    id: '1',
    name: 'Emma Wilson',
    age: 3,
    status: 'Present',
    photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop',
    parentName: 'Sarah Wilson',
    parentPhone: '+1 (555) 123-4567',
  };

  const [isEditingMedical, setIsEditingMedical] = useState(false);
  const [medicalInfo, setMedicalInfo] = useState('• Peanut allergy (severe)\n• Lactose intolerant');

  const handleCall = () => {
    Linking.openURL(`tel:${child.parentPhone}`);
  };

  const handleMessage = () => {
    const parentChat = {
      id: child.id,
      childName: child.name,
      parent: child.parentName,
      parentPhoto: child.photo,
      avatar: child.photo,
    };
    navigation.navigate('ChatDetail', { parent: parentChat });
  };

  const handleSaveMedical = () => {
    setIsEditingMedical(false);
    alert('Medical information updated successfully!');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#E0F2FE', '#D1FAE5']}
        style={styles.container}
      >
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#3B82F6', '#10B981']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Profile Photo - Outside ScrollView for proper z-index */}
      <View style={styles.profilePhotoContainer}>
        <View style={styles.photoWrapper}>
          <Image source={{ uri: child.photo }} style={styles.profilePhoto} />
          <View style={[styles.statusDot, child.status === 'Present' ? styles.presentDot : styles.absentDot]} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Profile Info */}
        <View style={styles.content}>
          <View style={styles.profileInfo}>
            <Text style={styles.childName}>{child.name}</Text>
            <Text style={styles.childAge}>{child.age} years old</Text>
            <View style={[styles.statusBadge, child.status === 'Present' ? styles.presentBadge : styles.absentBadge]}>
              <Text style={[styles.statusText, child.status === 'Present' ? styles.presentText : styles.absentText]}>
                {child.status}
              </Text>
            </View>
          </View>

          {/* Allergies/Medical Info */}
          <View style={styles.medicalCard}>
            <View style={styles.medicalHeader}>
              <View style={styles.medicalTitleRow}>
                <Ionicons name="warning" size={20} color="#EF4444" />
                <Text style={styles.medicalTitle}>Allergies & Medical Info</Text>
              </View>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => setIsEditingMedical(!isEditingMedical)}
              >
                <Ionicons name="create-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
            {isEditingMedical ? (
              <View>
                <TextInput
                  style={styles.medicalInput}
                  value={medicalInfo}
                  onChangeText={setMedicalInfo}
                  multiline
                  numberOfLines={3}
                />
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveMedical}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                <Text style={styles.medicalText}>• Peanut allergy{'\n'}(severe)</Text>
                <Text style={styles.medicalText}>• Lactose intolerant</Text>
              </View>
            )}
          </View>

          {/* Parent Contact */}
          <View style={styles.contactCard}>
            <Text style={styles.sectionTitle}>Parent Contact</Text>
            
            <View style={styles.parentInfo}>
              <View style={styles.parentIcon}>
                <Ionicons name="person" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text style={styles.parentName}>{child.parentName || 'Sarah Wilson'}</Text>
                <Text style={styles.parentRole}>Mother</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.phoneButton} onPress={handleCall} activeOpacity={0.7}>
              <View style={styles.phoneIcon}>
                <Ionicons name="call" size={20} color="#fff" />
              </View>
              <Text style={styles.phoneText}>{child.parentPhone || '+1 (555) 123-4567'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.messageButton} onPress={handleMessage} activeOpacity={0.7}>
              <View style={styles.messageIcon}>
                <Ionicons name="chatbubble-ellipses" size={20} color="#fff" />
              </View>
              <Text style={styles.messageText}>Send Message</Text>
            </TouchableOpacity>

            <View style={styles.emailRow}>
              <View style={styles.emailIcon}>
                <Ionicons name="mail" size={20} color="#8B5CF6" />
              </View>
              <Text style={styles.emailText}>sarah.wilson@email.com</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('DailyNotes', { child })}
            activeOpacity={0.7}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="document-text" size={24} color="#fff" />
            </View>
            <Text style={styles.actionText}>Daily Notes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 60,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePhotoContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
    elevation: 10,
  },
  photoWrapper: {
    position: 'relative',
  },
  profilePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#fff',
  },
  statusDot: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#fff',
  },
  presentDot: {
    backgroundColor: '#10B981',
  },
  absentDot: {
    backgroundColor: '#EF4444',
  },
  scrollView: {
    marginTop: 50,
  },
  content: {
    padding: 24,
    paddingTop: 1,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  childName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  childAge: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  presentBadge: {
    backgroundColor: '#D1FAE5',
  },
  absentBadge: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  presentText: {
    color: '#059669',
  },
  absentText: {
    color: '#DC2626',
  },
  medicalCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 2,
    borderColor: '#FECACA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  medicalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  medicalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  medicalTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#991B1B',
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  medicalText: {
    fontSize: 14,
    color: '#DC2626',
    marginBottom: 4,
  },
  medicalInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#DC2626',
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  parentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  parentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  parentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  parentRole: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  phoneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  phoneIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F2937',
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  messageIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F2937',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 4,
  },
  emailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailText: {
    fontSize: 14,
    color: '#6B7280',
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 16,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1F2937',
  },
});
