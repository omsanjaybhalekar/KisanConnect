// src/screens/MenuScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../utils/colors';
import LanguageSelector from '../components/LanguageSelector';

const MenuScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [language, setLanguage] = useState('mr');

  const handleLogout = async () => {
    Alert.alert(
      'लॉगआउट',
      'तुम्हाला लॉगआउट करायचे आहे का?',
      [
        { text: 'रद्द करा', style: 'cancel' },
        {
          text: 'होय',
          onPress: async () => {
            await AsyncStorage.removeItem('user');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const menuSections = [
    {
      title: 'खाते',
      items: [
        { icon: 'person', name: 'माझी प्रोफाइल', screen: 'Profile' },
        { icon: 'location-on', name: 'माझा पत्ता', screen: 'Address' },
        { icon: 'payment', name: 'पेमेंट पद्धती', screen: 'Payment' },
        { icon: 'history', name: 'ऑर्डर हिस्ट्री', screen: 'Orders' },
      ],
    },
    {
      title: 'सेटिंग्ज',
      items: [
        { icon: 'language', name: 'भाषा', action: 'language' },
        { icon: 'notifications', name: 'सूचना', toggle: 'notifications' },
        { icon: 'dark-mode', name: 'डार्क मोड', toggle: 'darkMode' },
      ],
    },
    {
      title: 'सपोर्ट',
      items: [
        { icon: 'help', name: 'मदत', screen: 'Help' },
        { icon: 'feedback', name: 'अभिप्राय', screen: 'Feedback' },
        { icon: 'info', name: 'आमच्याबद्दल', screen: 'About' },
        { icon: 'policy', name: 'गोपनीयता धोरण', screen: 'Privacy' },
      ],
    },
  ];

  const renderMenuItem = (item, index) => {
    if (item.toggle === 'notifications') {
      return (
        <View key={index} style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Icon name={item.icon} size={24} color={colors.primary} />
            <Text style={styles.menuItemText}>{item.name}</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.gray, true: colors.primary }}
          />
        </View>
      );
    }

    if (item.toggle === 'darkMode') {
      return (
        <View key={index} style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Icon name={item.icon} size={24} color={colors.primary} />
            <Text style={styles.menuItemText}>{item.name}</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: colors.gray, true: colors.primary }}
          />
        </View>
      );
    }

    if (item.action === 'language') {
      return (
        <TouchableOpacity
          key={index}
          style={styles.menuItem}
          onPress={() => setShowLanguageSelector(true)}
        >
          <View style={styles.menuItemLeft}>
            <Icon name={item.icon} size={24} color={colors.primary} />
            <Text style={styles.menuItemText}>{item.name}</Text>
          </View>
          <View style={styles.menuItemRight}>
            <Text style={styles.languageText}>मराठी</Text>
            <Icon name="chevron-right" size={20} color={colors.gray} />
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity key={index} style={styles.menuItem}>
        <View style={styles.menuItemLeft}>
          <Icon name={item.icon} size={24} color={colors.primary} />
          <Text style={styles.menuItemText}>{item.name}</Text>
        </View>
        <Icon name="chevron-right" size={20} color={colors.gray} />
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileImageContainer}>
          <Icon name="account-circle" size={80} color={colors.primary} />
        </View>
        <Text style={styles.profileName}>रमेश शिंदे</Text>
        <Text style={styles.profilePhone}>+91 98765 43210</Text>
        <View style={styles.profileBadge}>
          <Icon name="verified" size={16} color={colors.white} />
          <Text style={styles.profileBadgeText}>प्रमाणित शेतकरी</Text>
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>१२</Text>
          <Text style={styles.statLabel}>एकूण ऑर्डर</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>८</Text>
          <Text style={styles.statLabel}>उत्पादने</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>४.८</Text>
          <Text style={styles.statLabel}>रेटिंग</Text>
        </View>
      </View>

      {/* Menu Sections */}
      {menuSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.menuSection}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.menuContainer}>
            {section.items.map((item, itemIndex) => renderMenuItem(item, itemIndex))}
          </View>
        </View>
      ))}

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Icon name="logout" size={24} color={colors.accent} />
        <Text style={styles.logoutText}>लॉगआउट</Text>
      </TouchableOpacity>

      {/* App Version */}
      <Text style={styles.versionText}>आवृत्ती १.०.०</Text>

      <LanguageSelector
        visible={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
        currentLanguage={language}
        onSelect={setLanguage}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  profileHeader: {
    backgroundColor: colors.primary,
    padding: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  profilePhone: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
    marginTop: 5,
  },
  profileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 10,
  },
  profileBadgeText: {
    color: colors.white,
    fontSize: 12,
    marginLeft: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -30,
    paddingHorizontal: 20,
  },
  statCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    minWidth: 100,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 5,
  },
  menuSection: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 10,
    paddingLeft: 5,
  },
  menuContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 14,
    color: colors.black,
    marginLeft: 12,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageText: {
    fontSize: 14,
    color: colors.gray,
    marginRight: 5,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    color: colors.accent,
    marginLeft: 10,
  },
  versionText: {
    textAlign: 'center',
    color: colors.gray,
    fontSize: 12,
    marginBottom: 20,
  },
});

export default MenuScreen;