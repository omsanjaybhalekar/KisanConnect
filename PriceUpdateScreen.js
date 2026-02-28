// src/screens/PriceUpdateScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';
import PriceCard from '../components/PriceCard';

const PriceUpdateScreen = () => {
  const [selectedMarket, setSelectedMarket] = useState('pune');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const markets = [
    { id: 'pune', name: 'पुणे' },
    { id: 'mumbai', name: 'मुंबई' },
    { id: 'nashik', name: 'नाशिक' },
    { id: 'nagpur', name: 'नागपूर' },
  ];

  const categories = [
    { id: 'all', name: 'सर्व' },
    { id: 'vegetables', name: 'भाज्या' },
    { id: 'grains', name: 'धान्य' },
    { id: 'dairy', name: 'दूध' },
  ];

  const prices = [
    { id: 1, item: 'टोमॅटो', price: 30, change: 5, unit: 'kg', icon: 'grass', category: 'vegetables' },
    { id: 2, item: 'कांदा', price: 25, change: -2, unit: 'kg', icon: 'grass', category: 'vegetables' },
    { id: 3, item: 'बटाटा', price: 20, change: 3, unit: 'kg', icon: 'grass', category: 'vegetables' },
    { id: 4, item: 'गहू', price: 40, change: 8, unit: 'kg', icon: 'agriculture', category: 'grains' },
    { id: 5, item: 'ज्वारी', price: 35, change: -1, unit: 'kg', icon: 'agriculture', category: 'grains' },
    { id: 6, item: 'बाजरी', price: 38, change: 4, unit: 'kg', icon: 'agriculture', category: 'grains' },
    { id: 7, item: 'दूध', price: 50, change: 2, unit: 'liter', icon: 'local-cafe', category: 'dairy' },
    { id: 8, item: 'दही', price: 60, change: 3, unit: 'kg', icon: 'local-cafe', category: 'dairy' },
    { id: 9, item: 'मका', price: 32, change: 6, unit: 'kg', icon: 'agriculture', category: 'grains' },
    { id: 10, item: 'मेथी', price: 25, change: 10, unit: 'bunch', icon: 'grass', category: 'vegetables' },
    { id: 11, item: 'पालक', price: 28, change: 7, unit: 'bunch', icon: 'grass', category: 'vegetables' },
    { id: 12, item: 'पनीर', price: 300, change: -5, unit: 'kg', icon: 'local-cafe', category: 'dairy' },
  ];

  const filteredPrices = prices.filter(price => 
    selectedCategory === 'all' || price.category === selectedCategory
  );

  const lastUpdated = '2024-01-15 10:30 AM';

  return (
    <View style={styles.container}>
      {/* Header with Market Selector */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>बाजार भाव</Text>
        <Text style={styles.lastUpdated}>अपडेट: {lastUpdated}</Text>
      </View>

      {/* Market Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.marketSelector}>
        {markets.map(market => (
          <TouchableOpacity
            key={market.id}
            style={[
              styles.marketChip,
              selectedMarket === market.id && styles.selectedMarketChip
            ]}
            onPress={() => setSelectedMarket(market.id)}
          >
            <Text style={[
              styles.marketChipText,
              selectedMarket === market.id && styles.selectedMarketText
            ]}>
              {market.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Category Tabs */}
      <View style={styles.categoryTabs}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryTab,
              selectedCategory === category.id && styles.selectedCategoryTab
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={[
              styles.categoryTabText,
              selectedCategory === category.id && styles.selectedCategoryText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Price List */}
      <FlatList
        data={filteredPrices}
        renderItem={({ item }) => <PriceCard {...item} />}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.priceList}
      />

      {/* Footer Note */}
      <View style={styles.footer}>
        <Icon name="info" size={16} color={colors.gray} />
        <Text style={styles.footerText}>बाजार भाव दररोज सकाळी १० वाजता अपडेट केले जातात</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  lastUpdated: {
    fontSize: 12,
    color: colors.white,
    marginTop: 5,
    opacity: 0.9,
  },
  marketSelector: {
    backgroundColor: colors.white,
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  marketChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: colors.background,
    borderRadius: 20,
    marginRight: 10,
  },
  selectedMarketChip: {
    backgroundColor: colors.primary,
  },
  marketChipText: {
    color: colors.black,
    fontSize: 14,
  },
  selectedMarketText: {
    color: colors.white,
  },
  categoryTabs: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginTop: 1,
  },
  categoryTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
    marginHorizontal: 2,
  },
  selectedCategoryTab: {
    backgroundColor: colors.lightGreen,
  },
  categoryTabText: {
    fontSize: 14,
    color: colors.gray,
  },
  selectedCategoryText: {
    color: colors.primary,
    fontWeight: '600',
  },
  priceList: {
    paddingVertical: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  footerText: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 5,
  },
});

export default PriceUpdateScreen;