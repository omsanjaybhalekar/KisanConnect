// src/screens/ContactScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';

const ContactScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [activeChat, setActiveChat] = useState(null);

  const farmers = [
    {
      id: 1,
      name: 'रमेश शिंदे',
      village: 'शिरूर',
      product: 'भाजीपाला',
      image: 'https://via.placeholder.com/50',
      lastMessage: 'टोमॅटो उपलब्ध आहे का?',
      time: '10:30 AM',
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: 'सुरेश पाटील',
      village: 'बारामती',
      product: 'धान्य',
      image: 'https://via.placeholder.com/50',
      lastMessage: 'गव्हाची किंमत किती?',
      time: '9:15 AM',
      unread: 0,
      online: false,
    },
    {
      id: 3,
      name: 'गणेश जाधव',
      village: 'सातारा',
      product: 'दूध',
      image: 'https://via.placeholder.com/50',
      lastMessage: 'दूध रोज मिळेल का?',
      time: 'Yesterday',
      unread: 1,
      online: true,
    },
  ];

  const messages = [
    {
      id: 1,
      sender: 'farmer',
      text: 'नमस्कार, टोमॅटो हवा आहे का?',
      time: '10:30 AM',
    },
    {
      id: 2,
      sender: 'user',
      text: 'होय, किती रुपये किलो?',
      time: '10:32 AM',
    },
    {
      id: 3,
      sender: 'farmer',
      text: '३० रुपये किलो, ताजा टोमॅटो आहे',
      time: '10:33 AM',
    },
    {
      id: 4,
      sender: 'user',
      text: 'ठीक आहे, २ किलो द्या',
      time: '10:35 AM',
    },
  ];

  const renderChatItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.chatItem, item.unread > 0 && styles.unreadChat]}
      onPress={() => setActiveChat(item.id)}
    >
      <View style={styles.chatImageContainer}>
        <Image source={{ uri: item.image }} style={styles.chatImage} />
        {item.online && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.chatDetails}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <Text style={styles.chatVillage}>{item.village} - {item.product}</Text>
        <View style={styles.chatFooter}>
          <Text style={styles.chatMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMessage = ({ item }) => (
    <View style={[
      styles.messageContainer,
      item.sender === 'user' ? styles.userMessage : styles.farmerMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.userBubble : styles.farmerBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.sender === 'user' ? styles.userMessageText : styles.farmerMessageText
        ]}>
          {item.text}
        </Text>
      </View>
      <Text style={styles.messageTime}>{item.time}</Text>
    </View>
  );

  if (activeChat) {
    return (
      <View style={styles.container}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setActiveChat(null)}>
            <Icon name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.chatHeaderInfo}>
            <Text style={styles.chatHeaderName}>रमेश शिंदे</Text>
            <Text style={styles.chatHeaderStatus}>ऑनलाइन</Text>
          </View>
          <TouchableOpacity>
            <Icon name="more-vert" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.messagesList}
          inverted
        />

        <View style={styles.messageInput}>
          <TouchableOpacity style={styles.attachButton}>
            <Icon name="attach-file" size={24} color={colors.gray} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="संदेश लिहा..."
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.sendButton}>
            <Icon name="send" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>संदेश</Text>
        <TouchableOpacity style={styles.newChatButton}>
          <Icon name="chat" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color={colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="शेतकरी शोधा..."
        />
      </View>

      <FlatList
        data={farmers}
        renderItem={renderChatItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.chatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.black,
  },
  newChatButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.background,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 14,
  },
  chatList: {
    padding: 15,
  },
  chatItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  unreadChat: {
    backgroundColor: colors.lightGreen,
  },
  chatImageContainer: {
    position: 'relative',
  },
  chatImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.green,
    borderWidth: 2,
    borderColor: colors.white,
  },
  chatDetails: {
    flex: 1,
    marginLeft: 12,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },
  chatTime: {
    fontSize: 11,
    color: colors.gray,
  },
  chatVillage: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  chatFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  chatMessage: {
    flex: 1,
    fontSize: 13,
    color: colors.gray,
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  unreadText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Chat screen styles
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: 15,
    paddingTop: 40,
  },
  chatHeaderInfo: {
    flex: 1,
    marginLeft: 15,
  },
  chatHeaderName: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  chatHeaderStatus: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.9,
  },
  messagesList: {
    padding: 15,
  },
  messageContainer: {
    marginBottom: 15,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
  },
  farmerMessage: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    borderRadius: 20,
    padding: 12,
    marginBottom: 2,
  },
  userBubble: {
    backgroundColor: colors.primary,
  },
  farmerBubble: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.background,
  },
  messageText: {
    fontSize: 14,
  },
  userMessageText: {
    color: colors.white,
  },
  farmerMessageText: {
    color: colors.black,
  },
  messageTime: {
    fontSize: 10,
    color: colors.gray,
    alignSelf: 'flex-end',
  },
  messageInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  attachButton: {
    padding: 8,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 8,
    maxHeight: 100,
  },
  sendButton: {
    padding: 8,
  },
});

export default ContactScreen;