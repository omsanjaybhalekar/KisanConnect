// src/screens/ProductDetailScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';

const ProductDetailScreen = ({ navigation, route }) => {
  const { product } = route.params;
  const [quantity, setQuantity] = useState('1');
  const [selectedUnit, setSelectedUnit] = useState(product.unit);

  const farmer = {
    name: 'रमेश शिंदे',
    village: 'शिरूर',
    rating: 4.5,
    totalProducts: 12,
    memberSince: '2023',
    verified: true,
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'कांदा',
      price: 25,
      unit: 'kg',
      image: 'https://via.placeholder.com/100',
    },
    {
      id: 3,
      name: 'बटाटा',
      price: 20,
      unit: 'kg',
      image: 'https://via.placeholder.com/100',
    },
  ];

  const totalPrice = (parseFloat(quantity) || 0) * product.price;

  return (
    <ScrollView style={styles.container}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="favorite-border" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Product Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{product.name}</Text>
        <View style={styles.ratingRow}>
          <Icon name="star" size={16} color={colors.yellow} />
          <Text style={styles.rating}>{product.rating}</Text>
          <Text style={styles.reviews}>(१२५ रिव्ह्यू)</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.unit}>/{product.unit}</Text>
        </View>

        {/* Quantity Selector */}
        <View style={styles.quantityContainer}>
          <Text style={styles.sectionTitle}>प्रमाण</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => setQuantity(Math.max(1, parseInt(quantity) - 1).toString())}
            >
              <Icon name="remove" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TextInput
              style={styles.quantityInput}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
            />
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => setQuantity((parseInt(quantity) + 1).toString())}
            >
              <Icon name="add" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Unit Selector */}
        <View style={styles.unitContainer}>
          <Text style={styles.sectionTitle}>एकक</Text>
          <View style={styles.unitOptions}>
            <TouchableOpacity
              style={[styles.unitOption, selectedUnit === 'kg' && styles.selectedUnit]}
              onPress={() => setSelectedUnit('kg')}
            >
              <Text style={[styles.unitOptionText, selectedUnit === 'kg' && styles.selectedUnitText]}>
                किलो
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitOption, selectedUnit === 'ग्रॅम' && styles.selectedUnit]}
              onPress={() => setSelectedUnit('ग्रॅम')}
            >
              <Text style={[styles.unitOptionText, selectedUnit === 'ग्रॅम' && styles.selectedUnitText]}>
                ग्रॅम
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Total Price */}
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>एकूण किंमत:</Text>
          <Text style={styles.totalPrice}>₹{totalPrice}</Text>
        </View>

        {/* Farmer Info */}
        <View style={styles.farmerSection}>
          <Text style={styles.sectionTitle}>शेतकरी माहिती</Text>
          <View style={styles.farmerCard}>
            <View style={styles.farmerHeader}>
              <Image 
                source={{ uri: 'https://via.placeholder.com/50' }} 
                style={styles.farmerImage} 
              />
              <View style={styles.farmerInfo}>
                <View style={styles.farmerNameRow}>
                  <Text style={styles.farmerName}>{farmer.name}</Text>
                  {farmer.verified && (
                    <Icon name="verified" size={16} color={colors.blue} />
                  )}
                </View>
                <Text style={styles.farmerVillage}>{farmer.village}</Text>
                <View style={styles.farmerRating}>
                  <Icon name="star" size={12} color={colors.yellow} />
                  <Text style={styles.farmerRatingText}>{farmer.rating}</Text>
                </View>
              </View>
            </View>
            <View style={styles.farmerStats}>
              <View style={styles.farmerStat}>
                <Icon name="inventory" size={16} color={colors.primary} />
                <Text style={styles.farmerStatText}>{farmer.totalProducts} उत्पादने</Text>
              </View>
              <View style={styles.farmerStat}>
                <Icon name="calendar-today" size={16} color={colors.primary} />
                <Text style={styles.farmerStatText}>{farmer.memberSince} पासून</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.contactButton}
            onPress={() => navigation.navigate('Contact', { farmer })}
          >
            <Icon name="chat" size={20} color={colors.primary} />
            <Text style={styles.contactButtonText}>शेतकऱ्याशी संपर्क साधा</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.cartButton}>
            <Icon name="shopping-cart" size={20} color={colors.white} />
            <Text style={styles.cartButtonText}>कार्टमध्ये टाका</Text>
          </TouchableOpacity>
        </View>

        {/* Related Products */}
        <View style={styles.relatedSection}>
          <Text style={styles.sectionTitle}>सारखी उत्पादने</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {relatedProducts.map(item => (
              <TouchableOpacity key={item.id} style={styles.relatedCard}>
                <Image source={{ uri: item.image }} style={styles.relatedImage} />
                <Text style={styles.relatedName}>{item.name}</Text>
                <Text style={styles.relatedPrice}>₹{item.price}/{item.unit}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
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
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 40,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
    padding: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.black,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    fontSize: 14,
    color: colors.black,
    marginLeft: 3,
  },
  reviews: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  unit: {
    fontSize: 16,
    color: colors.gray,
    marginLeft: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 10,
  },
  quantityContainer: {
    marginTop: 20,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.lightGreen,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityInput: {
    width: 60,
    height: 40,
    borderWidth: 1,
    borderColor: colors.background,
    borderRadius: 8,
    textAlign: 'center',
    marginHorizontal: 10,
    fontSize: 16,
  },
  unitContainer: {
    marginTop: 20,
  },
  unitOptions: {
    flexDirection: 'row',
  },
  unitOption: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: colors.background,
    borderRadius: 20,
    marginRight: 10,
  },
  selectedUnit: {
    backgroundColor: colors.primary,
  },
  unitOptionText: {
    fontSize: 14,
    color: colors.black,
  },
  selectedUnitText: {
    color: colors.white,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  totalLabel: {
    fontSize: 16,
    color: colors.gray,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  farmerSection: {
    marginTop: 20,
  },
  farmerCard: {
    backgroundColor: colors.background,
    borderRadius: 15,
    padding: 15,
  },
  farmerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  farmerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  farmerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  farmerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  farmerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginRight: 5,
  },
  farmerVillage: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  farmerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  farmerRatingText: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 2,
  },
  farmerStats: {
    flexDirection: 'row',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.gray + '20',
  },
  farmerStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  farmerStatText: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 20,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    padding: 12,
    marginRight: 8,
  },
  contactButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  cartButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 12,
    marginLeft: 8,
  },
  cartButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  relatedSection: {
    marginTop: 20,
    marginBottom: 30,
  },
  relatedCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    width: 120,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.background,
  },
  relatedImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  relatedName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    marginTop: 5,
    textAlign: 'center',
  },
  relatedPrice: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 2,
  },
});

export default ProductDetailScreen;