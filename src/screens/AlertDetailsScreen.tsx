import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface AlertDetailsScreenProps {
  route: any;
  navigation: any;
}

const getAlertIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'cry':
      return { icon: 'happy-outline' as const, color: 'from-blue-400 to-blue-500', bgColor: '#DBEAFE' };
    case 'fire':
      return { icon: 'flame' as const, color: 'from-red-400 to-red-500', bgColor: '#FEE2E2' };
    case 'unknown':
      return { icon: 'person' as const, color: 'from-orange-400 to-orange-500', bgColor: '#FED7AA' };
    case 'dangerous':
      return { icon: 'warning' as const, color: 'from-purple-400 to-purple-500', bgColor: '#E9D5FF' };
    default:
      return { icon: 'alert-circle' as const, color: 'from-gray-400 to-gray-500', bgColor: '#E5E7EB' };
  }
};

export default function AlertDetailsScreen({ route, navigation }: AlertDetailsScreenProps) {
  const { alert } = route.params;
  const [status, setStatus] = useState(alert.status || 'active');
  const [notes, setNotes] = useState('');
  const [savedNotes, setSavedNotes] = useState<string[]>([]);
  const [isAcknowledged, setIsAcknowledged] = useState(alert.status === 'acknowledged' || alert.status === 'resolved');

  const alertInfo = getAlertIcon(alert.type);

  const handleAcknowledge = () => {
    setIsAcknowledged(true);
    setStatus('acknowledged');
    Alert.alert('Success', `Alert ${alert.id} has been acknowledged`);
  };

  const handleResolve = () => {
    setStatus('resolved');
    Alert.alert('Success', `Alert ${alert.id} has been marked as resolved`);
  };

  const handleSaveNote = () => {
    if (notes.trim()) {
      setSavedNotes([...savedNotes, notes]);
      setNotes('');
      Alert.alert('Success', 'Comment saved successfully!');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Gradient */}
        <LinearGradient
          colors={['#F97316', '#EF4444']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.headerTitle}>Alert Details</Text>
              <Text style={styles.headerSubtitle}>{alert.title}</Text>
            </View>
            <View style={[styles.headerIcon, { backgroundColor: alertInfo.bgColor }]}>
              <Ionicons name={alertInfo.icon} size={24} color={
                alert.type === 'cry' ? '#3B82F6' :
                alert.type === 'fire' ? '#EF4444' :
                alert.type === 'unknown' ? '#F97316' :
                '#A855F7'
              } />
            </View>
          </View>

          {/* Status Badge */}
          <View style={[
            styles.headerStatusBadge,
            status === 'active' && styles.headerStatusActive,
            status === 'acknowledged' && styles.headerStatusAcknowledged,
            status === 'resolved' && styles.headerStatusResolved,
          ]}>
            <View style={[
              styles.headerStatusDot,
              status === 'active' && styles.headerStatusDotActive,
              status === 'acknowledged' && styles.headerStatusDotAcknowledged,
              status === 'resolved' && styles.headerStatusDotResolved,
            ]} />
            <Text style={styles.headerStatusText}>
              {status === 'active' ? 'ACTIVE' : status === 'acknowledged' ? 'ACKNOWLEDGED' : 'RESOLVED'}
            </Text>
          </View>
        </LinearGradient>

        {/* Alert Information Card */}
        <View style={styles.content}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="warning" size={20} color="#F97316" />
              <Text style={styles.cardTitle}>Alert Information</Text>
            </View>
            <View style={styles.infoList}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Alert ID</Text>
                <Text style={styles.infoValue}>{alert.id}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Alert Type</Text>
                <Text style={styles.infoValue}>{alert.title}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Location</Text>
                <Text style={styles.infoValue}>{alert.location}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Timestamp</Text>
                <Text style={styles.infoValue}>{alert.timestamp}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Camera ID</Text>
                <Text style={styles.infoValue}>CAM-{alert.id.split('-')[1]?.padStart(3, '0')}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Detected By</Text>
                <Text style={styles.infoValue}>AI Vision System</Text>
              </View>
              {alert.child && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Child Name</Text>
                  <Text style={styles.infoValue}>{alert.child}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Description Card */}
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { marginBottom: 12 }]}>Description</Text>
            <View style={styles.descriptionBox}>
              <Text style={styles.descriptionText}>{alert.description}</Text>
            </View>
          </View>

          {/* Snapshot/Video Evidence */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="camera" size={20} color="#3B82F6" />
              <Text style={styles.cardTitle}>Snapshot / Video Evidence</Text>
            </View>
            
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop' }}
                style={styles.alertImage}
                resizeMode="cover"
              />
              <View style={styles.imageCaption}>
                <Text style={styles.imageCaptionText}>Captured at {alert.timestamp}</Text>
              </View>
            </View>

            <View style={styles.actionButtonsRow}>
              <TouchableOpacity style={[styles.actionButton, styles.downloadButton]}>
                <Ionicons name="download" size={16} color="#fff" />
                <Text style={styles.actionButtonText}>Download</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.videoButton]}>
                <Ionicons name="videocam" size={16} color="#fff" />
                <Text style={styles.actionButtonText}>View Video</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Comments Section */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="document-text" size={20} color="#10B981" />
              <Text style={styles.cardTitle}>Comments</Text>
            </View>

            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Enter additional notes about this alert..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
              style={styles.textInput}
            />

            <TouchableOpacity
              onPress={handleSaveNote}
              style={styles.saveCommentButton}
            >
              <LinearGradient
                colors={['#10B981', '#3B82F6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.saveCommentGradient}
              >
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.saveCommentText}>Save Comment</Text>
              </LinearGradient>
            </TouchableOpacity>

            {savedNotes.length > 0 && (
              <View style={styles.savedNotesContainer}>
                <Text style={styles.savedNotesLabel}>Previous Comments:</Text>
                {savedNotes.map((note, index) => (
                  <View key={index} style={styles.savedNoteItem}>
                    <Text style={styles.savedNoteText}>{note}</Text>
                    <Text style={styles.savedNoteTime}>Added just now</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Alert Actions */}
          <View style={styles.card}>
            <Text style={[styles.cardTitle, { marginBottom: 12 }]}>Alert Actions</Text>

            <TouchableOpacity
              onPress={handleAcknowledge}
              disabled={isAcknowledged}
              style={[
                styles.mainActionButton,
                isAcknowledged && styles.mainActionButtonDisabled,
              ]}
            >
              {!isAcknowledged && (
                <LinearGradient
                  colors={['#3B82F6', '#2563EB']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.mainActionGradient}
                >
                  <Ionicons name="checkmark-circle" size={20} color="#fff" />
                  <Text style={styles.mainActionText}>Acknowledge Alert</Text>
                </LinearGradient>
              )}
              {isAcknowledged && (
                <View style={styles.mainActionDisabled}>
                  <Ionicons name="checkmark-circle" size={20} color="#9CA3AF" />
                  <Text style={styles.mainActionDisabledText}>Alert Acknowledged</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleResolve}
              disabled={!isAcknowledged || status === 'resolved'}
              style={[
                styles.mainActionButton,
                (!isAcknowledged || status === 'resolved') && styles.mainActionButtonDisabled,
              ]}
            >
              {isAcknowledged && status !== 'resolved' && (
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.mainActionGradient}
                >
                  <Ionicons name="checkmark-circle" size={20} color="#fff" />
                  <Text style={styles.mainActionText}>Resolve Alert</Text>
                </LinearGradient>
              )}
              {(!isAcknowledged || status === 'resolved') && (
                <View style={styles.mainActionDisabled}>
                  <Ionicons name="checkmark-circle" size={20} color="#9CA3AF" />
                  <Text style={styles.mainActionDisabledText}>
                    {status === 'resolved' ? 'Alert Resolved' : 'Resolve Alert'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
    borderWidth: 2,
  },
  headerStatusActive: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderColor: 'rgba(239, 68, 68, 0.5)',
  },
  headerStatusAcknowledged: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    borderColor: 'rgba(245, 158, 11, 0.5)',
  },
  headerStatusResolved: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: 'rgba(16, 185, 129, 0.5)',
  },
  headerStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  headerStatusDotActive: {
    backgroundColor: '#FCA5A5',
  },
  headerStatusDotAcknowledged: {
    backgroundColor: '#FCD34D',
  },
  headerStatusDotResolved: {
    backgroundColor: '#6EE7B7',
  },
  headerStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  content: {
    padding: 24,
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  infoList: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  descriptionBox: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  descriptionText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  imageContainer: {
    marginTop: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  alertImage: {
    width: '100%',
    height: 200,
  },
  imageCaption: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
  },
  imageCaptionText: {
    fontSize: 13,
    color: '#6B7280',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  downloadButton: {
    backgroundColor: '#3B82F6',
  },
  videoButton: {
    backgroundColor: '#A855F7',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#1F2937',
    textAlignVertical: 'top',
    minHeight: 80,
    marginBottom: 12,
  },
  saveCommentButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  saveCommentGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  saveCommentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  savedNotesContainer: {
    marginTop: 16,
    gap: 8,
  },
  savedNotesLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  savedNoteItem: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 12,
  },
  savedNoteText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  savedNoteTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  mainActionButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  mainActionButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  mainActionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  mainActionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  mainActionDisabled: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  mainActionDisabledText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#9CA3AF',
  },
});
