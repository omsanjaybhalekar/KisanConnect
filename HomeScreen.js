// src/screens/HomeScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';
import { getText } from '../utils/languages';
import ProductCard from '../components/ProductCard';

const HomeScreen = ({ navigation, route }) => {
  const language = 'mr'; // This should come from global state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: getText(language, 'all'), icon: 'apps', color: colors.primary },
    { id: 'vegetables', name: getText(language, 'vegetables'), icon: 'grass', color: colors.vegetable },
    { id: 'grains', name: getText(language, 'grains'), icon: 'agriculture', color: colors.grain },
    { id: 'dairy', name: getText(language, 'dairy'), icon: 'local-cafe', color: colors.dairy },
    { id: 'fruits', name: getText(language, 'fruits'), icon: 'apple', color: colors.fruit },
  ];

  const products = [
    {
      id: 1,
      name: 'टोमॅटो',
      category: 'vegetables',
      price: 30,
      unit: 'kg',
      farmerName: 'रमेश शिंदे',
      rating: 4.5,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: 'गहू',
      category: 'grains',
      price: 40,
      unit: 'kg',
      farmerName: 'सुरेश पाटील',
      rating: 4.8,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 3,
      name: 'दूध',
      category: 'dairy',
      price: 50,
      unit: 'liter',
      farmerName: 'गणेश जाधव',
      rating: 4.7,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 4,
      name: 'मेथी',
      category: 'vegetables',
      price: 20,
      unit: 'bunch',
      farmerName: 'अनिता देशमुख',
      rating: 4.6,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 5,
      name: 'ज्वारी',
      category: 'grains',
      price: 35,
      unit: 'kg',
      farmerName: 'बाळासाहेब मोरे',
      rating: 4.4,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 6,
      name: 'पालक',
      category: 'vegetables',
      price: 25,
      unit: 'bunch',
      farmerName: 'कविता पवार',
      rating: 4.9,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const filteredProducts = products.filter(product => 
    (selectedCategory === 'all' || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(searchQuery.toLowerCase()
  ));

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && { backgroundColor: item.color + '20' }
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Icon name={item.icon} size={24} color={colors.white} />
      </View>
      <Text style={[styles.categoryName, selectedCategory === item.id && { color: item.color }]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header with Welcome Message */}
      <View style={styles.welcomeSection}>
        <View>
          <Text style={styles.welcomeText}>{getText(language, 'welcome')}</Text>
          <Text style={styles.freshText}>{getText(language, 'freshProduce')}</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Icon name="account-circle" size={40} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={24} color={colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="उत्पादने शोधा..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Icon name="filter-list" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>श्रेणी</Text>
        <FlatList
          horizontal
          data={categories}
          renderItem={renderCategory}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesList}
        />
      </View>

      {/* Banner */}
      <TouchableOpacity style={styles.banner}>
        <Image
          source={{ uri: 'https://via.placeholder.com/300x100/4CAF50/ffffff?text=ताजे+शेतमाल' }}
          style={styles.bannerImage}
        />
      </TouchableOpacity>

      {/* Products Grid */}
      <View style={styles.productsSection}>
        <Text style={styles.sectionTitle}>आजची खास उत्पादने</Text>
        <View style={styles.productsGrid}>
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              onPress={() => navigation.navigate('ProductDetail', { product })}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.white,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.gray,
  },
  freshText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
  },
  profileButton: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    margin: 20,
    marginTop: 0,
    paddingHorizontal: 15,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  filterButton: {
    padding: 8,
  },
  categoriesSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 15,
  },
  categoriesList: {
    flexGrow: 0,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  categoryName: {
    fontSize: 12,
    color: colors.gray,
  },
  banner: {
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },
  bannerImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  productsSection: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default HomeScreen;