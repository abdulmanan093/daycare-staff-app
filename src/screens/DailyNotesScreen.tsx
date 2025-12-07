import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Note {
  id: number;
  time: string;
  note: string;
  date: string;
}

export default function DailyNotesScreen({ navigation, route }: any) {
  const child = route.params?.child || {
    name: 'Emma Wilson',
    photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop',
  };

  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      time: '10:30 AM',
      note: 'Emma had a great morning! She enjoyed arts and crafts and played nicely with friends.',
      date: '05/12/2025',
    },
    {
      id: 2,
      time: '2:45 PM',
      note: 'Ate all her snack and asked for more fruits!',
      date: '05/12/2025',
    },
  ]);

  const handleAddNote = () => {
    if (!note.trim()) {
      alert('Please write a note');
      return;
    }

    const newNote: Note = {
      id: notes.length + 1,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      note: note.trim(),
      date: new Date().toLocaleDateString('en-US'),
    };

    setNotes([newNote, ...notes]);
    setNote('');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#E0F2FE', '#D1FAE5']}
        style={styles.container}
      >
      {/* Header with Green-Blue Gradient */}
      <LinearGradient
        colors={['#10B981', '#3B82F6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Image source={{ uri: child.photo }} style={styles.childPhoto} />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Daily Notes</Text>
            <Text style={styles.headerSubtitle}>{child.name}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add New Note */}
        <View style={styles.addNoteCard}>
          <Text style={styles.cardTitle}>Add New Note</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Write a note here..."
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            placeholderTextColor="#9CA3AF"
          />
          <TouchableOpacity onPress={handleAddNote} activeOpacity={0.8}>
            <LinearGradient
              colors={['#10B981', '#3B82F6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.addButton}
            >
              <Ionicons name="send" size={18} color="#fff" />
              <Text style={styles.addButtonText}>Add Note</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Today's Notes */}
        <Text style={styles.sectionTitle}>Today's Notes</Text>
        {notes.map((noteItem) => (
          <View key={noteItem.id} style={styles.noteCard}>
            <View style={styles.noteHeader}>
              <Text style={styles.noteTime}>{noteItem.time}</Text>
              <Text style={styles.noteDate}>{noteItem.date}</Text>
            </View>
            <Text style={styles.noteText}>{noteItem.note}</Text>
          </View>
        ))}

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={18} color="#2563EB" />
          <Text style={styles.infoText}>
            ℹ️ Notes reset daily and are stored with date for weekly/monthly reports.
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
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  childPhoto: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#fff',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  addNoteCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  noteInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: '#1F2937',
    marginBottom: 16,
    minHeight: 120,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  noteTime: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  noteDate: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  noteText: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 22,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    marginBottom: 24,
    gap: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 18,
  },
});
