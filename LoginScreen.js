// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../utils/colors';
import { getText } from '../utils/languages';
import LanguageSelector from '../components/LanguageSelector';

const LoginScreen = ({ navigation, setLoggedIn, setUserType, language, setLanguage }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [formData, setFormData] = useState({
    mobile: '',
    password: '',
    name: '',
    village: '',
  });

  const handleLogin = async () => {
    if (!selectedType) {
      Alert.alert('Error', 'कृपया शेतकरी किंवा ग्राहक निवडा');
      return;
    }

    // Simple validation - in real app, this would connect to backend
    if (formData.mobile.length === 10) {
      await AsyncStorage.setItem('user', JSON.stringify({
        type: selectedType,
        mobile: formData.mobile,
        name: formData.name || 'User',
      }));
      setUserType(selectedType);
      setLoggedIn(true);
    } else {
      Alert.alert('Error', 'कृपया वैध मोबाइल क्रमांक प्रविष्ट करा');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity 
        style={styles.languageButton}
        onPress={() => setShowLanguageSelector(true)}
      >
        <Icon name="language" size={24} color={colors.primary} />
        <Text style={styles.languageText}>मराठी</Text>
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <Image
          source={{ uri: 'https://via.placeholder.com/150/4CAF50/ffffff?text=किसान' }}
          style={styles.logo}
        />
        <Text style={styles.appName}>किसान कनेक्ट</Text>
        <Text style={styles.tagline}>शेतकरी ते ग्राहक थेट संपर्क</Text>
      </View>

      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            selectedType === 'farmer' && styles.selectedType,
          ]}
          onPress={() => setSelectedType('farmer')}
        >
          <Icon 
            name="agriculture" 
            size={40} 
            color={selectedType === 'farmer' ? colors.white : colors.primary} 
          />
          <Text style={[
            styles.typeText,
            selectedType === 'farmer' && styles.selectedTypeText
          ]}>
            {getText(language, 'farmer')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeButton,
            selectedType === 'customer' && styles.selectedType,
          ]}
          onPress={() => setSelectedType('customer')}
        >
          <Icon 
            name="shopping-cart" 
            size={40} 
            color={selectedType === 'customer' ? colors.white : colors.secondary} 
          />
          <Text style={[
            styles.typeText,
            selectedType === 'customer' && styles.selectedTypeText
          ]}>
            {getText(language, 'customer')}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, isLogin && styles.activeTab]}
            onPress={() => setIsLogin(true)}
          >
            <Text style={[styles.tabText, isLogin && styles.activeTabText]}>
              {getText(language, 'login')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, !isLogin && styles.activeTab]}
            onPress={() => setIsLogin(false)}
          >
            <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>
              {getText(language, 'register')}
            </Text>
          </TouchableOpacity>
        </View>

        {!isLogin && (
          <>
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color={colors.gray} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="पूर्ण नाव"
                value={formData.name}
                onChangeText={(text) => setFormData({...formData, name: text})}
              />
            </View>

            <View style={styles.inputContainer}>
              <Icon name="location-on" size={20} color={colors.gray} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="गाव"
                value={formData.village}
                onChangeText={(text) => setFormData({...formData, village: text})}
              />
            </View>
          </>
        )}

        <View style={styles.inputContainer}>
          <Icon name="phone" size={20} color={colors.gray} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="मोबाइल क्रमांक"
            keyboardType="phone-pad"
            maxLength={10}
            value={formData.mobile}
            onChangeText={(text) => setFormData({...formData, mobile: text})}
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color={colors.gray} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="पासवर्ड"
            secureTextEntry
            value={formData.password}
            onChangeText={(text) => setFormData({...formData, password: text})}
          />
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>
            {isLogin ? getText(language, 'login') : getText(language, 'register')}
          </Text>
        </TouchableOpacity>

        {isLogin && (
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>पासवर्ड विसरलात?</Text>
          </TouchableOpacity>
        )}
      </View>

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
  languageButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 8,
    borderRadius: 20,
    elevation: 2,
    zIndex: 1,
  },
  languageText: {
    marginLeft: 5,
    color: colors.primary,
    fontWeight: '600',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 80,
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 10,
  },
  tagline: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 5,
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  typeButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 20,
    marginHorizontal: 5,
    borderRadius: 15,
    elevation: 3,
  },
  selectedType: {
    backgroundColor: colors.primary,
  },
  typeText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
  },
  selectedTypeText: {
    color: colors.white,
  },
  formContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: colors.background,
    padding: 5,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray,
  },
  activeTabText: {
    color: colors.white,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 15,
  },
  forgotPasswordText: {
    color: colors.primary,
    fontSize: 14,
  },
});

export default LoginScreen;