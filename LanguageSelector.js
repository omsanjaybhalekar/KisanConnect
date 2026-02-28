// src/components/LanguageSelector.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';
import { getText } from '../utils/languages';

const LanguageSelector = ({ visible, onClose, currentLanguage, onSelect }) => {
  const languages = [
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>{getText(currentLanguage, 'language')}</Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color={colors.gray} />
            </TouchableOpacity>
          </View>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[styles.languageItem, currentLanguage === lang.code && styles.selectedItem]}
              onPress={() => {
                onSelect(lang.code);
                onClose();
              }}
            >
              <Text style={styles.flag}>{lang.flag}</Text>
              <Text style={[styles.languageName, currentLanguage === lang.code && styles.selectedText]}>
                {lang.name}
              </Text>
              {currentLanguage === lang.code && (
                <Icon name="check" size={20} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  selectedItem: {
    backgroundColor: colors.lightGreen,
  },
  flag: {
    fontSize: 24,
    marginRight: 12,
  },
  languageName: {
    flex: 1,
    fontSize: 16,
    color: colors.black,
  },
  selectedText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default LanguageSelector;