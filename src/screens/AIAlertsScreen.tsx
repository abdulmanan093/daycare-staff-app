import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const ALERTS = [
  { 
    id: 'alert-001', 
    type: 'cry', 
    title: 'Cry Detection',
    location: 'Room 2A', 
    child: 'Emma Wilson', 
    description: 'Continuous crying detected for 2 minutes', 
    time: '10:45 AM',
    date: 'Today',
    timestamp: '2024-11-10 10:45:15',
    status: 'active', 
    icon: 'happy-outline', 
    color: '#3B82F6', 
    bgColor: '#DBEAFE' 
  },
  { 
    id: 'alert-002', 
    type: 'fire', 
    title: 'Fire Detected',
    location: 'Kitchen Area', 
    child: null, 
    description: 'Smoke detected in kitchen area', 
    time: '9:30 AM',
    date: 'Today',
    timestamp: '2024-11-10 09:30:22',
    status: 'acknowledged', 
    icon: 'flame', 
    color: '#EF4444', 
    bgColor: '#FEE2E2' 
  },
  { 
    id: 'alert-003', 
    type: 'unknown', 
    title: 'Unauthorized Person',
    location: 'Main Entrance', 
    child: null, 
    description: 'Unrecognized person detected at entrance', 
    time: '8:15 AM',
    date: 'Today',
    timestamp: '2024-11-10 08:15:45',
    status: 'resolved', 
    icon: 'person', 
    color: '#F97316', 
    bgColor: '#FED7AA' 
  },
  { 
    id: 'alert-004', 
    type: 'dangerous', 
    title: 'Dangerous Object',
    location: 'Play Area', 
    child: null, 
    description: 'Sharp object detected in play area', 
    time: '2:20 PM',
    date: 'Yesterday',
    timestamp: '2024-11-09 14:20:33',
    status: 'active', 
    icon: 'warning', 
    color: '#A855F7', 
    bgColor: '#E9D5FF' 
  },
  { 
    id: 'alert-005', 
    type: 'cry', 
    title: 'Cry Detection',
    location: 'Room 1B', 
    child: 'Oliver Brown', 
    description: 'Crying detected during nap time', 
    time: '11:30 AM',
    date: 'Yesterday',
    timestamp: '2024-11-09 11:30:18',
    status: 'resolved', 
    icon: 'happy-outline', 
    color: '#3B82F6', 
    bgColor: '#DBEAFE' 
  },
  { 
    id: 'alert-006', 
    type: 'unknown', 
    title: 'Unauthorized Person',
    location: 'Playground', 
    child: null, 
    description: 'Unrecognized person near playground fence', 
    time: '3:45 PM',
    date: 'Yesterday',
    timestamp: '2024-11-09 15:45:50',
    status: 'acknowledged', 
    icon: 'person', 
    color: '#F97316', 
    bgColor: '#FED7AA' 
  },
];

export default function AIAlertsScreen({ navigation }: any) {
  const totalAlerts = ALERTS.length;
  const remainingAlerts = ALERTS.filter(a => a.status !== 'resolved').length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffffff' }} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#E0F2FE', '#D1FAE5']}
        style={styles.container}
      >
        {/* Header with Orange-Red Gradient */}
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
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.headerTitle}>AI Alerts Log</Text>
              <Text style={styles.headerSubtitle}>Manage & Resolve</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Alerts</Text>
              <Text style={styles.statValue}>{totalAlerts}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Remaining</Text>
              <Text style={styles.statValue}>{remainingAlerts}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Ionicons name="information-circle" size={16} color="#F97316" />
          <Text style={styles.infoText}>
            Click on any alert card to view details and take action.
          </Text>
        </View>

        {/* Alert History */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Alert History</Text>

          {ALERTS.map((alert) => (
            <TouchableOpacity 
              key={alert.id} 
              style={styles.alertCard}
              onPress={() => navigation.navigate('AlertDetails', { alert })}
            >
              <View style={[styles.alertIconContainer, { backgroundColor: alert.bgColor }]}>
                <Ionicons name={alert.icon as any} size={24} color={alert.color} />
              </View>
              <View style={styles.alertContent}>
                <View style={styles.alertHeader}>
                  <View style={styles.alertTitleRow}>
                    <Text style={styles.alertType}>{alert.title}</Text>
                    <Text style={styles.alertTime}>{alert.time}</Text>
                  </View>
                  <View style={styles.alertLocationRow}>
                    <Text style={styles.alertLocation}>{alert.location}</Text>
                    <Text style={styles.alertDate}>{alert.date}</Text>
                  </View>
                </View>
                {alert.child && (
                  <View style={styles.childInfo}>
                    <Ionicons name="person-circle-outline" size={16} color="#3B82F6" />
                    <Text style={styles.childName}>{alert.child}</Text>
                  </View>
                )}
                <View style={styles.descriptionContainer}>
                  <Text style={styles.alertDescription}>{alert.description}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  alert.status === 'active' && styles.statusBadgeActive,
                  alert.status === 'acknowledged' && styles.statusBadgeAcknowledged,
                  alert.status === 'resolved' && styles.statusBadgeResolved,
                ]}>
                  <View style={[
                    styles.statusDot,
                    alert.status === 'active' && styles.statusDotActive,
                    alert.status === 'acknowledged' && styles.statusDotAcknowledged,
                    alert.status === 'resolved' && styles.statusDotResolved,
                  ]} />
                  <Text style={[
                    styles.statusText,
                    alert.status === 'active' && styles.statusTextActive,
                    alert.status === 'acknowledged' && styles.statusTextAcknowledged,
                    alert.status === 'resolved' && styles.statusTextResolved,
                  ]}>
                    {alert.status === 'active' ? 'Active' : alert.status === 'acknowledged' ? 'Acknowledged' : 'Resolved'}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* Footer Info */}
          <View style={styles.footerInfo}>
            <Ionicons name="shield-checkmark" size={16} color="#3B82F6" />
            <Text style={styles.footerText}>
              🤖 AI alerts are automatically detected by our safety system. Staff can acknowledge and resolve alerts.
            </Text>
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
    paddingTop: 25,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    padding: 12,
    marginHorizontal: 24,
    marginTop: 20,
    borderRadius: 12,
    gap: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#9A3412',
    lineHeight: 16,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 12,
  },
  alertIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContent: {
    flex: 1,
  },
  alertHeader: {
    marginBottom: 8,
  },
  alertTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  alertType: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  alertLocationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertLocation: {
    fontSize: 13,
    color: '#6B7280',
  },
  alertTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  alertDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  childInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  childName: {
    fontSize: 13,
    color: '#3B82F6',
    fontWeight: '500',
  },
  descriptionContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  alertDescription: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusBadgeActive: {
    backgroundColor: '#FEE2E2',
  },
  statusBadgeAcknowledged: {
    backgroundColor: '#FEF3C7',
  },
  statusBadgeResolved: {
    backgroundColor: '#D1FAE5',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusDotActive: {
    backgroundColor: '#EF4444',
  },
  statusDotAcknowledged: {
    backgroundColor: '#F59E0B',
  },
  statusDotResolved: {
    backgroundColor: '#10B981',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusTextActive: {
    color: '#DC2626',
  },
  statusTextAcknowledged: {
    color: '#D97706',
  },
  statusTextResolved: {
    color: '#059669',
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFF6FF',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 24,
    gap: 8,
  },
  footerText: {
    flex: 1,
    fontSize: 12,
    color: '#1E40AF',
    lineHeight: 18,
  },
});
