// src/screens/FarmerDashboard.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../utils/colors';
import { getText } from '../utils/languages';

const FarmerDashboard = ({ navigation }) => {
  const language = 'mr';
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'टोमॅटो',
      category: 'vegetables',
      price: 30,
      quantity: 50,
      unit: 'kg',
      image: 'https://via.placeholder.com/100',
      orders: 5,
    },
    {
      id: 2,
      name: 'दूध',
      category: 'dairy',
      price: 50,
      quantity: 20,
      unit: 'liter',
      image: 'https://via.placeholder.com/100',
      orders: 3,
    },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'vegetables',
    price: '',
    quantity: '',
    unit: 'kg',
  });

  const categories = [
    { id: 'vegetables', name: 'भाज्या', icon: 'grass', color: colors.vegetable },
    { id: 'grains', name: 'धान्य', icon: 'agriculture', color: colors.grain },
    { id: 'dairy', name: 'दुग्धजन्य', icon: 'local-cafe', color: colors.dairy },
    { id: 'fruits', name: 'फळे', icon: 'apple', color: colors.fruit },
  ];

  const orders = [
    {
      id: 1,
      customer: 'राहुल पाटील',
      product: 'टोमॅटो',
      quantity: 5,
      total: 150,
      status: 'pending',
    },
    {
      id: 2,
      customer: 'स्नेहा देशमुख',
      product: 'दूध',
      quantity: 2,
      total: 100,
      status: 'confirmed',
    },
  ];

  const stats = {
    totalProducts: products.length,
    totalOrders: orders.length,
    todayEarnings: 1250,
    rating: 4.8,
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.quantity) {
      Alert.alert('Error', 'कृपया सर्व माहिती भरा');
      return;
    }

    const product = {
      id: Date.now(),
      ...newProduct,
      price: parseFloat(newProduct.price),
      quantity: parseFloat(newProduct.quantity),
      image: 'https://via.placeholder.com/100',
      orders: 0,
    };

    setProducts([...products, product]);
    setShowAddProduct(false);
    setNewProduct({
      name: '',
      category: 'vegetables',
      price: '',
      quantity: '',
      unit: 'kg',
    });
  };

  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productDetails}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productCategory}>
          <Icon name="category" size={12} color={colors.gray} /> {item.category}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>₹{item.price}/{item.unit}</Text>
          <Text style={styles.productQuantity}>उरले: {item.quantity} {item.unit}</Text>
        </View>
        <View style={styles.ordersBadge}>
          <Icon name="shopping-cart" size={12} color={colors.white} />
          <Text style={styles.ordersText}>{item.orders} ऑर्डर</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.editButton}>
        <Icon name="edit" size={20} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderOrder = ({ item }) => (
    <TouchableOpacity style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.customerName}>{item.customer}</Text>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'pending' ? colors.orange : colors.green }]}>
          <Text style={styles.statusText}>{item.status === 'pending' ? 'प्रलंबित' : 'मंजूर'}</Text>
        </View>
      </View>
      <Text style={styles.orderProduct}>{item.product} - {item.quantity} kg</Text>
      <Text style={styles.orderTotal}>एकूण: ₹{item.total}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="inventory" size={30} color={colors.primary} />
          <Text style={styles.statNumber}>{stats.totalProducts}</Text>
          <Text style={styles.statLabel}>एकूण उत्पादने</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="shopping-cart" size={30} color={colors.secondary} />
          <Text style={styles.statNumber}>{stats.totalOrders}</Text>
          <Text style={styles.statLabel}>एकूण ऑर्डर</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="currency-rupee" size={30} color={colors.green} />
          <Text style={styles.statNumber}>₹{stats.todayEarnings}</Text>
          <Text style={styles.statLabel}>आजची कमाई</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="star" size={30} color={colors.yellow} />
          <Text style={styles.statNumber}>{stats.rating}</Text>
          <Text style={styles.statLabel}>रेटिंग</Text>
        </View>
      </View>

      {/* Add Product Button */}
      {!showAddProduct ? (
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddProduct(true)}
        >
          <Icon name="add" size={24} color={colors.white} />
          <Text style={styles.addButtonText}>नवीन उत्पादन जोडा</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.addProductForm}>
          <Text style={styles.formTitle}>नवीन उत्पादन</Text>
          
          <TextInput
            style={styles.input}
            placeholder="उत्पादनाचे नाव"
            value={newProduct.name}
            onChangeText={(text) => setNewProduct({...newProduct, name: text})}
          />

          <View style={styles.categorySelector}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  newProduct.category === cat.id && { backgroundColor: cat.color }
                ]}
                onPress={() => setNewProduct({...newProduct, category: cat.id})}
              >
                <Icon 
                  name={cat.icon} 
                  size={16} 
                  color={newProduct.category === cat.id ? colors.white : cat.color} 
                />
                <Text style={[
                  styles.categoryChipText,
                  newProduct.category === cat.id && styles.selectedChipText
                ]}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="किंमत"
              keyboardType="numeric"
              value={newProduct.price}
              onChangeText={(text) => setNewProduct({...newProduct, price: text})}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="प्रमाण"
              keyboardType="numeric"
              value={newProduct.quantity}
              onChangeText={(text) => setNewProduct({...newProduct, quantity: text})}
            />
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.unitButton, newProduct.unit === 'kg' && styles.selectedUnit]}
              onPress={() => setNewProduct({...newProduct, unit: 'kg'})}
            >
              <Text style={[styles.unitText, newProduct.unit === 'kg' && styles.selectedUnitText]}>
                किलो
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitButton, newProduct.unit === 'liter' && styles.selectedUnit]}
              onPress={() => setNewProduct({...newProduct, unit: 'liter'})}
            >
              <Text style={[styles.unitText, newProduct.unit === 'liter' && styles.selectedUnitText]}>
                लिटर
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitButton, newProduct.unit === 'piece' && styles.selectedUnit]}
              onPress={() => setNewProduct({...newProduct, unit: 'piece'})}
            >
              <Text style={[styles.unitText, newProduct.unit === 'piece' && styles.selectedUnitText]}>
                नग
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setShowAddProduct(false)}>
              <Text style={styles.cancelButtonText}>रद्द करा</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={addProduct}>
              <Text style={styles.saveButtonText}>जतन करा</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* My Products */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>माझी उत्पादने</Text>
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={item => item.id.toString()}
          scrollEnabled={false}
        />
      </View>

      {/* Recent Orders */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>अलीकडील ऑर्डर</Text>
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={item => item.id.toString()}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: colors.white,
    width: '48%',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.black,
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  addButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    elevation: 3,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  addProductForm: {
    backgroundColor: colors.white,
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 15,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  categorySelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  categoryChipText: {
    marginLeft: 5,
    fontSize: 12,
    color: colors.black,
  },
  selectedChipText: {
    color: colors.white,
  },
  unitButton: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  selectedUnit: {
    backgroundColor: colors.primary,
  },
  unitText: {
    color: colors.black,
  },
  selectedUnitText: {
    color: colors.white,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.gray,
    padding: 12,
    borderRadius: 8,
    marginRight: 5,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    marginLeft: 5,
    alignItems: 'center',
  },
  saveButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 15,
  },
  productCard: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
    elevation: 2,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  productDetails: {
    flex: 1,
    marginLeft: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },
  productCategory: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  productQuantity: {
    fontSize: 12,
    color: colors.gray,
  },
  ordersBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginTop: 5,
  },
  ordersText: {
    color: colors.white,
    fontSize: 10,
    marginLeft: 3,
  },
  editButton: {
    padding: 5,
  },
  orderCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  customerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.black,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusText: {
    color: colors.white,
    fontSize: 10,
  },
  orderProduct: {
    fontSize: 13,
    color: colors.gray,
  },
  orderTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 5,
  },
});

export default FarmerDashboard;