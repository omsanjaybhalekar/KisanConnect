// src/components/PriceCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';

const PriceCard = ({ item, price, change, unit, icon }) => {
  const isPositive = change >= 0;

  return (
    <View style={styles.card}>
      <Icon name={icon} size={24} color={colors.primary} />
      <View style={styles.details}>
        <Text style={styles.itemName}>{item}</Text>
        <Text style={styles.price}>₹{price}/{unit}</Text>
      </View>
      <View style={[styles.changeBadge, { backgroundColor: isPositive ? colors.lightGreen : colors.lightOrange }]}>
        <Text style={[styles.changeText, { color: isPositive ? colors.primary : colors.accent }]}>
          {isPositive ? '+' : ''}{change}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 15,
    marginVertical: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  price: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  changeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default PriceCard;