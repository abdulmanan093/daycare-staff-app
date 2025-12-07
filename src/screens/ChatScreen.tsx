import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const INITIAL_MESSAGES = [
  { id: '1', text: 'Hi! How is Emma doing today?', sender: 'parent', time: '9:30 AM' },
  { id: '2', text: 'Good morning! Emma is doing great! She had a wonderful breakfast and is now enjoying arts and crafts.', sender: 'staff', time: '9:35 AM' },
  { id: '3', text: '[Photo of Emma painting]', sender: 'staff', time: '10:15 AM', isImage: true, imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=400&fit=crop' },
  { id: '4', text: 'Thank you so much! She looks so happy 😊', sender: 'parent', time: '10:20 AM' },
  { id: '5', text: 'Voice message (0:12)', sender: 'staff', time: '11:05 AM', isVoice: true },
];

export default function ChatScreen({ navigation, route }: any) {
  const parent = route.params?.parent || { parent: 'Sarah Wilson', child: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' };
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const flatListRef = React.useRef<FlatList>(null);

  useEffect(() => {
    const keyboardWillShow = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => {
        setKeyboardHeight(e.endCoordinates.height);
      }
    );
    const keyboardWillHide = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      }
    );

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  // Scroll to bottom when component mounts to show latest messages
  useEffect(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: false });
    }, 100);
  }, []);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: Date.now().toString(),
        text: message,
        sender: 'staff',
        time: 'Just now'
      }]);
      setMessage('');
      // Scroll to bottom after sending
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const renderMessage = ({ item }: any) => (
    <View style={[styles.messageRow, item.sender === 'staff' ? styles.staffRow : styles.parentRow]}>
      <View style={[styles.messageBubble, item.sender === 'staff' ? styles.staffBubble : styles.parentBubble]}>
        {item.isImage ? (
          <>
            <Image source={{ uri: item.imageUrl }} style={styles.messageImage} />
            <Text style={[styles.messageTime, item.sender === 'staff' && styles.staffTime]}>{item.time}</Text>
          </>
        ) : item.isVoice ? (
          <>
            <View style={styles.voiceMessage}>
              <Ionicons name="mic" size={20} color={item.sender === 'staff' ? '#fff' : '#3B82F6'} />
              <Text style={[styles.messageText, item.sender === 'staff' ? styles.staffText : styles.parentText]}>
                {item.text}
              </Text>
            </View>
            <Text style={[styles.messageTime, item.sender === 'staff' && styles.staffTime]}>{item.time}</Text>
          </>
        ) : (
          <>
            <Text style={[styles.messageText, item.sender === 'staff' ? styles.staffText : styles.parentText]}>
              {item.text}
            </Text>
            <Text style={[styles.messageTime, item.sender === 'staff' && styles.staffTime]}>{item.time}</Text>
          </>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#E0F2FE', '#D1FAE5']}
        style={styles.container}
      >
      {/* Header with Blue-Green Gradient */}
      <LinearGradient
        colors={['#3B82F6', '#10B981']}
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
          <Image source={{ uri: parent.avatar }} style={styles.avatar} />
          <View style={styles.headerText}>
            <Text style={styles.parentName}>{parent.parent}</Text>
            <Text style={styles.childName}>{parent.child}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Messages */}
      <View style={[styles.chatContainer, { paddingBottom: keyboardHeight > 0 ? keyboardHeight : 0 }]}>
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachButton}>
            <Ionicons name="camera-outline" size={24} color="#6B7280" />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            placeholderTextColor="#9CA3AF"
            multiline
            maxLength={1000}
          />
          {message.trim() ? (
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.voiceButton}>
              <Ionicons name="mic" size={24} color="#fff" />
            </TouchableOpacity>
          )}
        </View>
      </View>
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
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
  },
  headerText: {
    flex: 1,
  },
  parentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  childName: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  chatContainer: {
    flex: 1,
  },
  messagesList: {
    padding: 20,
  },
  messageRow: {
    marginBottom: 12,
  },
  staffRow: {
    alignItems: 'flex-end',
  },
  parentRow: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '75%',
    borderRadius: 16,
    padding: 12,
  },
  staffBubble: {
    backgroundColor: '#3B82F6',
  },
  parentBubble: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  messageText: {
    fontSize: 15,
    marginBottom: 4,
  },
  staffText: {
    color: '#fff',
  },
  parentText: {
    color: '#1F2937',
  },
  messageTime: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  staffTime: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 4,
  },
  voiceMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  attachButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1F2937',
  },
  voiceButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
