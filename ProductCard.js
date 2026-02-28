// src/components/ProductCard.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';

const ProductCard = ({ product, onPress, language }) => {
  const getCategoryColor = (category) => {
    switch(category) {
      case 'vegetable': return colors.vegetable;
      case 'grain': return colors.grain;
      case 'dairy': return colors.dairy;
      case 'fruit': return colors.fruit;
      default: return colors.primary;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.categoryTag, { backgroundColor: getCategoryColor(product.category) }]}>
        <Text style={styles.categoryText}>{product.category}</Text>
      </View>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.farmer}>{product.farmerName}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.unit}>/{product.unit}</Text>
        </View>
        <View style={styles.ratingRow}>
          <Icon name="star" size={16} color={colors.yellow} />
          <Text style={styles.rating}>{product.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 15,
    margin: 10,
    width: 160,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  categoryTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  categoryText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  details: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.black,
  },
  farmer: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  unit: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 2,
  },
});

export default ProductCard;