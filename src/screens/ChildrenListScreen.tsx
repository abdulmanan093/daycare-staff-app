import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const CHILDREN_DATA = [
  { id: '1', name: 'Emma Wilson', age: 3, status: 'Present', photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop', checkIn: '8:30 AM', parentName: 'Sarah Wilson', parentPhone: '+1 (555) 123-4567' },
  { id: '2', name: 'Oliver Brown', age: 4, status: 'Present', photo: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=100&h=100&fit=crop', checkIn: '8:45 AM', parentName: 'John Brown', parentPhone: '+1 (555) 234-5678' },
  { id: '3', name: 'Sophia Davis', age: 2, status: 'Absent', photo: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=100&h=100&fit=crop', checkIn: null, parentName: 'Emily Davis', parentPhone: '+1 (555) 345-6789' },
  { id: '4', name: 'Liam Martinez', age: 3, status: 'Present', photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop', checkIn: '9:00 AM', parentName: 'Maria Martinez', parentPhone: '+1 (555) 456-7890' },
  { id: '5', name: 'Ava Anderson', age: 4, status: 'Present', photo: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=100&h=100&fit=crop', checkIn: '8:15 AM', parentName: 'Lisa Anderson', parentPhone: '+1 (555) 567-8901' },
  { id: '6', name: 'Noah Johnson', age: 2, status: 'Present', photo: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=100&h=100&fit=crop', checkIn: '9:15 AM', parentName: 'Mike Johnson', parentPhone: '+1 (555) 678-9012' },
  { id: '7', name: 'Isabella Garcia', age: 3, status: 'Absent', photo: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=100&h=100&fit=crop', checkIn: null, parentName: 'Sofia Garcia', parentPhone: '+1 (555) 789-0123' },
  { id: '8', name: 'Ethan Taylor', age: 4, status: 'Present', photo: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=100&h=100&fit=crop', checkIn: '8:40 AM', parentName: 'Rachel Taylor', parentPhone: '+1 (555) 890-1234' },
];

export default function ChildrenListScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChildren = CHILDREN_DATA.filter(child =>
    child.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const presentCount = CHILDREN_DATA.filter(c => c.status === 'Present').length;
  const absentCount = CHILDREN_DATA.filter(c => c.status === 'Absent').length;

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleMessage = (child: any) => {
    const parentChat = {
      id: child.id,
      childName: child.name,
      parent: child.parentName,
      parentPhoto: child.photo,
      avatar: child.photo,
    };
    navigation.navigate('ChatDetail', { parent: parentChat });
  };

  const renderChild = ({ item }: any) => (
    <View style={styles.childCard}>
      <View style={styles.childHeader}>
        <Image source={{ uri: item.photo }} style={styles.childPhoto} />
        <View style={styles.childInfo}>
          <Text style={styles.childName}>{item.name}</Text>
          <Text style={styles.childAge}>{item.age} years old</Text>
          {item.checkIn && (
            <Text style={styles.checkInText}>Check-in: {item.checkIn}</Text>
          )}
        </View>
        <View style={[styles.statusBadge, item.status === 'Present' ? styles.presentBadge : styles.absentBadge]}>
          <Text style={[styles.statusText, item.status === 'Present' ? styles.presentText : styles.absentText]}>
            {item.status}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('ChildProfile', { child: item })}
          activeOpacity={0.7}
        >
          <Text style={styles.profileButtonText}>View Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.callButton}
          onPress={() => handleCall(item.parentPhone)}
          activeOpacity={0.7}
        >
          <Ionicons name="call" size={18} color="#10B981" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.messageButton}
          onPress={() => handleMessage(item)}
          activeOpacity={0.7}
        >
          <Ionicons name="chatbubble" size={18} color="#8B5CF6" />
        </TouchableOpacity>
      </View>
    </View>
  );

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
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Assigned Children</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Present Today</Text>
            <Text style={styles.statValue}>{presentCount}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Absent Today</Text>
            <Text style={styles.statValue}>{absentCount}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search children..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      {/* Children List */}
      <FlatList
        data={filteredChildren}
        renderItem={renderChild}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 30,
    paddingBottom: 24,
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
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
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginTop: -12,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1F2937',
  },
  listContainer: {
    padding: 24,
    paddingTop: 8,
  },
  childCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  childPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  childAge: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  checkInText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  presentBadge: {
    backgroundColor: '#D1FAE5',
  },
  absentBadge: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  presentText: {
    color: '#059669',
  },
  absentText: {
    color: '#DC2626',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  profileButton: {
    flex: 1,
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  profileButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E9D5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
