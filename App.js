// App.js
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import Screens
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import FarmerDashboard from './src/screens/FarmerDashboard';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import ContactScreen from './src/screens/ContactScreen';
import PriceUpdateScreen from './src/screens/PriceUpdateScreen';
import MenuScreen from './src/screens/MenuScreen';

// Import Utils
import { colors } from './src/utils/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    <Stack.Screen name="Contact" component={ContactScreen} />
  </Stack.Navigator>
);

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [language, setLanguage] = useState('mr'); // Default Marathi

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    const user = await AsyncStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setIsLoggedIn(true);
      setUserType(userData.type);
    }
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          {!isLoggedIn ? (
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Login">
                {props => <LoginScreen {...props} setLoggedIn={setIsLoggedIn} setUserType={setUserType} language={language} setLanguage={setLanguage} />}
              </Stack.Screen>
            </Stack.Navigator>
          ) : (
            <Tab.Navigator
              screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                  let iconName;
                  if (route.name === 'Home') iconName = 'home';
                  else if (route.name === 'Market') iconName = 'trending-up';
                  else if (route.name === userType === 'farmer' ? 'Dashboard' : 'Orders') 
                    iconName = userType === 'farmer' ? 'dashboard' : 'shopping-cart';
                  else if (route.name === 'Contact') iconName = 'chat';
                  else if (route.name === 'Menu') iconName = 'menu';
                  return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.gray,
                tabBarStyle: { backgroundColor: colors.white, height: 60, paddingBottom: 10, paddingTop: 5 },
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: colors.white,
                headerTitleStyle: { fontWeight: 'bold' },
              })}
            >
              <Tab.Screen name="Home" component={HomeStack} options={{ headerShown: false }} />
              <Tab.Screen name="Market" component={PriceUpdateScreen} />
              <Tab.Screen 
                name={userType === 'farmer' ? 'Dashboard' : 'Orders'} 
                component={userType === 'farmer' ? FarmerDashboard : HomeScreen} 
              />
              <Tab.Screen name="Contact" component={ContactScreen} />
              <Tab.Screen name="Menu" component={MenuScreen} />
            </Tab.Navigator>
          )}
        </NavigationContainer>
      </SafeAreaProvider>
    </PaperProvider>
  );
};

export default App;