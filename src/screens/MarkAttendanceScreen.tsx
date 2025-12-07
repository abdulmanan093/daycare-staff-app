import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const CHILDREN = [
  { id: '1', name: 'Emma Wilson', photo: 'https://images.unsplash.com/photo-1544348817-5f2cf14b88c8?w=100&h=100&fit=crop' },
  { id: '2', name: 'Oliver Brown', photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=100&h=100&fit=crop' },
  { id: '3', name: 'Sophia Davis', photo: 'https://images.unsplash.com/photo-1518155317743-a8ff7830c4a3?w=100&h=100&fit=crop' },
  { id: '4', name: 'Liam Martinez', photo: 'https://images.unsplash.com/photo-1502124225665-f8148e1f8574?w=100&h=100&fit=crop' },
  { id: '5', name: 'Ava Anderson', photo: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=100&h=100&fit=crop' },
  { id: '6', name: 'Noah Johnson', photo: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=100&h=100&fit=crop' },
  { id: '7', name: 'Isabella Garcia', photo: 'https://images.unsplash.com/photo-1488656491611-27af00c5a7e3?w=100&h=100&fit=crop' },
  { id: '8', name: 'Ethan Taylor', photo: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=100&h=100&fit=crop' },
];

export default function MarkAttendanceScreen({ navigation, route }: any) {
  const record = route.params?.record; // Get the record if editing
  const isEditing = !!record; // Check if we're editing an existing record
  
  const [date, setDate] = useState(record?.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
  const [viewDate, setViewDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [startTime, setStartTime] = useState('8:00 AM');
  const [endTime, setEndTime] = useState('5:00 PM');
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [attendance, setAttendance] = useState<{ [key: string]: 'present' | 'absent' | null }>({});

  const handleAttendanceToggle = (childId: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [childId]: prev[childId] === status ? null : status,
    }));
  };

  const markAllPresent = () => {
    const allPresent: { [key: string]: 'present' | 'absent' | null } = {};
    CHILDREN.forEach(child => {
      allPresent[child.id] = 'present';
    });
    setAttendance(allPresent);
  };

  const markAllAbsent = () => {
    const allAbsent: { [key: string]: 'present' | 'absent' | null } = {};
    CHILDREN.forEach(child => {
      allAbsent[child.id] = 'absent';
    });
    setAttendance(allAbsent);
  };

  const presentCount = Object.values(attendance).filter(v => v === 'present').length;
  const absentCount = Object.values(attendance).filter(v => v === 'absent').length;

  const handleSave = () => {
    alert('Attendance saved!');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, backgroundColor: '#E0F2FE' }}>
        {/* Header with Green-Blue Gradient */}
        <LinearGradient
          colors={['#10B981', '#06B6D4']}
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
            <Text style={styles.headerTitle}>{isEditing ? 'Edit Attendance' : 'Mark Attendance'}</Text>
          </View>
        </LinearGradient>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Date Selection Card */}
          <View style={styles.card}>
            <Text style={styles.label}>Select Date</Text>
            <TouchableOpacity
              style={styles.dateInput}
              onPress={() => setShowCalendar(!showCalendar)}
            >
              <Text style={styles.dateText}>{date}</Text>
              <Ionicons name="calendar-outline" size={20} color="#06B6D4" />
            </TouchableOpacity>

            {/* Time Period */}
            <Text style={[styles.label, { marginTop: 16 }]}>Time Period</Text>
            <View style={styles.timeRow}>
              <TouchableOpacity
                style={styles.timeInput}
                onPress={() => setShowStartTimePicker(true)}
              >
                <Text style={styles.timeText}>{startTime}</Text>
                <Ionicons name="time-outline" size={20} color="#06B6D4" />
              </TouchableOpacity>
              <Text style={styles.toText}>to</Text>
              <TouchableOpacity
                style={styles.timeInput}
                onPress={() => setShowEndTimePicker(true)}
              >
                <Text style={styles.timeText}>{endTime}</Text>
                <Ionicons name="time-outline" size={20} color="#06B6D4" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Children List Card */}
          <View style={styles.card}>
            <View style={styles.listHeader}>
              <Text style={styles.nameListLabel}>Name List</Text>
              <View style={styles.headerLabels}>
                <TouchableOpacity style={styles.labelColumn} onPress={markAllPresent} activeOpacity={0.7}>
                  <Text style={styles.columnLabel}>Present</Text>
                  <View style={[styles.indicatorCircle, { backgroundColor: '#10B981' }]} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.labelColumn} onPress={markAllAbsent} activeOpacity={0.7}>
                  <Text style={styles.columnLabel}>Absent</Text>
                  <View style={[styles.indicatorCircle, { backgroundColor: '#EF4444' }]} />
                </TouchableOpacity>
              </View>
            </View>

            {CHILDREN.map((child) => (
              <View key={child.id} style={styles.childRow}>
                <Image source={{ uri: child.photo }} style={styles.childPhoto} />
                <Text style={styles.childName}>{child.name}</Text>
                <View style={styles.checkboxes}>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      attendance[child.id] === 'present' && styles.checkboxPresent,
                    ]}
                    onPress={() => handleAttendanceToggle(child.id, 'present')}
                  >
                    {attendance[child.id] === 'present' && (
                      <Ionicons name="checkmark" size={16} color="#fff" />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      attendance[child.id] === 'absent' && styles.checkboxAbsent,
                    ]}
                    onPress={() => handleAttendanceToggle(child.id, 'absent')}
                  >
                    {attendance[child.id] === 'absent' && (
                      <Ionicons name="close" size={16} color="#fff" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {/* Summary Cards */}
          <LinearGradient
            colors={['#10B981', '#06B6D4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.summaryCard}
          >
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Present:</Text>
              <Text style={styles.summaryValue}>{presentCount}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Absent:</Text>
              <Text style={styles.summaryValue}>{absentCount}</Text>
            </View>
          </LinearGradient>

          {/* Save Button */}
          <TouchableOpacity onPress={handleSave}>
            <LinearGradient
              colors={['#10B981', '#06B6D4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.saveButton}
            >
              <Text style={styles.saveButtonText}>{isEditing ? 'Update Attendance' : 'Save Attendance'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>

        {/* Calendar Modal */}
        <Modal
          visible={showCalendar}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowCalendar(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowCalendar(false)}
          >
            <View style={styles.calendarContainer}>
              <View style={styles.calendarHeader}>
                <TouchableOpacity onPress={() => {
                  const newDate = new Date(viewDate);
                  newDate.setMonth(newDate.getMonth() - 1);
                  setViewDate(newDate);
                }}>
                  <Ionicons name="chevron-back" size={24} color="#1F2937" />
                </TouchableOpacity>
                <Text style={styles.calendarMonth}>
                  {viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </Text>
                <TouchableOpacity onPress={() => {
                  const newDate = new Date(viewDate);
                  newDate.setMonth(newDate.getMonth() + 1);
                  setViewDate(newDate);
                }}>
                  <Ionicons name="chevron-forward" size={24} color="#1F2937" />
                </TouchableOpacity>
              </View>

              <View style={styles.calendarGrid}>
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                  <Text key={day} style={styles.dayLabel}>{day}</Text>
                ))}
                
                {/* Empty cells for offset */}
                {[...Array(new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay())].map((_, i) => (
                  <View key={`empty-${i}`} style={styles.dayCell} />
                ))}

                {/* Days of the month */}
                {[...Array(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate())].map((_, i) => {
                  const day = i + 1;
                  const dateStr = new Date(viewDate.getFullYear(), viewDate.getMonth(), day).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  });
                  const isSelected = date === dateStr;

                  return (
                    <TouchableOpacity
                      key={day}
                      style={[styles.dayCell, isSelected && styles.selectedDay]}
                      onPress={() => {
                        setDate(dateStr);
                        setShowCalendar(false);
                      }}
                    >
                      <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>
                        {day}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Start Time Picker Modal */}
        <Modal
          visible={showStartTimePicker}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowStartTimePicker(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.timePickerContainer}>
              <Text style={styles.timePickerTitle}>Select Start Time</Text>
              
              <View style={styles.pickerRow}>
                {/* Hours Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {[...Array(12)].map((_, i) => {
                    const hour = i + 1;
                    const currentHour = parseInt(startTime.split(':')[0]);
                    const isSelected = hour === currentHour;
                    return (
                      <TouchableOpacity
                        key={hour}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const minutes = startTime.split(':')[1].split(' ')[0];
                          const period = startTime.includes('AM') ? 'AM' : 'PM';
                          setStartTime(`${hour}:${minutes} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {hour}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <Text style={styles.pickerSeparator}>:</Text>

                {/* Minutes Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {[...Array(60)].map((_, i) => {
                    const minute = i.toString().padStart(2, '0');
                    const currentMin = startTime.split(':')[1].split(' ')[0];
                    const isSelected = minute === currentMin;
                    return (
                      <TouchableOpacity
                        key={minute}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const hour = startTime.split(':')[0];
                          const period = startTime.includes('AM') ? 'AM' : 'PM';
                          setStartTime(`${hour}:${minute} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {minute}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                {/* AM/PM Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {['AM', 'PM'].map((period) => {
                    const isSelected = startTime.includes(period);
                    return (
                      <TouchableOpacity
                        key={period}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const [time] = startTime.split(' ');
                          setStartTime(`${time} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {period}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              <TouchableOpacity
                style={styles.doneButton}
                onPress={() => setShowStartTimePicker(false)}
              >
                <Text style={styles.doneButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* End Time Picker Modal */}
        <Modal
          visible={showEndTimePicker}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowEndTimePicker(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.timePickerContainer}>
              <Text style={styles.timePickerTitle}>Select End Time</Text>
              
              <View style={styles.pickerRow}>
                {/* Hours Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {[...Array(12)].map((_, i) => {
                    const hour = i + 1;
                    const currentHour = parseInt(endTime.split(':')[0]);
                    const isSelected = hour === currentHour;
                    return (
                      <TouchableOpacity
                        key={hour}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const minutes = endTime.split(':')[1].split(' ')[0];
                          const period = endTime.includes('AM') ? 'AM' : 'PM';
                          setEndTime(`${hour}:${minutes} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {hour}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <Text style={styles.pickerSeparator}>:</Text>

                {/* Minutes Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {[...Array(60)].map((_, i) => {
                    const minute = i.toString().padStart(2, '0');
                    const currentMin = endTime.split(':')[1].split(' ')[0];
                    const isSelected = minute === currentMin;
                    return (
                      <TouchableOpacity
                        key={minute}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const hour = endTime.split(':')[0];
                          const period = endTime.includes('AM') ? 'AM' : 'PM';
                          setEndTime(`${hour}:${minute} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {minute}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                {/* AM/PM Picker */}
                <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                  {['AM', 'PM'].map((period) => {
                    const isSelected = endTime.includes(period);
                    return (
                      <TouchableOpacity
                        key={period}
                        style={[styles.pickerItem, isSelected && styles.selectedPickerItem]}
                        onPress={() => {
                          const [time] = endTime.split(' ');
                          setEndTime(`${time} ${period}`);
                        }}
                      >
                        <Text style={[styles.pickerText, isSelected && styles.selectedPickerText]}>
                          {period}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              <TouchableOpacity
                style={styles.doneButton}
                onPress={() => setShowEndTimePicker(false)}
              >
                <Text style={styles.doneButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 30,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  dateInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 14,
  },
  dateText: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timeInput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 14,
  },
  timeText: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
  },
  toText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  timePickerContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    width: '100%',
  },
  timePickerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
    marginBottom: 20,
  },
  pickerColumn: {
    flex: 1,
    maxHeight: 200,
  },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 4,
  },
  selectedPickerItem: {
    backgroundColor: '#10B981',
  },
  pickerText: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: '500',
  },
  selectedPickerText: {
    color: '#fff',
    fontWeight: '600',
  },
  pickerSeparator: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 8,
  },
  doneButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  nameListLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  headerLabels: {
    flexDirection: 'row',
    gap: 20,
    width: 80,
    justifyContent: 'center',
  },
  labelColumn: {
    alignItems: 'center',
    gap: 4,
  },
  columnLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  indicatorCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  childRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  childPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  childName: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
  },
  checkboxes: {
    flexDirection: 'row',
    gap: 20,
    width: 80,
    justifyContent: 'center',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxPresent: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxAbsent: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
  },
  summaryCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  summaryRow: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  saveButton: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '85%',
    maxWidth: 350,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  selectedDay: {
    backgroundColor: '#10B981',
    borderRadius: 8,
  },
  dayText: {
    fontSize: 14,
    color: '#1F2937',
  },
  selectedDayText: {
    color: '#fff',
    fontWeight: '600',
  },
});
