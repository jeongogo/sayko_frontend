import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import KCultureScreen from '../screens/KCultureScreen';
import KCultureDetailScreen from '../screens/KCultureDetailScreen';
import SettingsScreen from '../screens/SettingsScreen';
import SignUpScreen from '../screens/SignUpScreen';
import SignInScreen from '../screens/SignInScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import TermsOfServiceScreen from '../screens/TermsOfServiceScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// K-Culture Stack Navigator
const KCultureStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="KCultureMain" component={KCultureScreen} />
      <Stack.Screen name="KCultureDetail" component={KCultureDetailScreen} />
    </Stack.Navigator>
  );
};

// Tab Navigator Component
const TabNavigator = () => {
  return (
    <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#e2e8f0',
            height: 70,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarActiveTintColor: '#4ecdc4',
          tabBarInactiveTintColor: '#a0a0a0',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            marginTop: 5,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 30,
                height: 30,
              }}>
                {focused ? (
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#4ecdc4',
                    }}
                  >
                    <Text style={{ fontSize: 18, color: '#FFFFFF' }}>🏠</Text>
                  </View>
                ) : (
                  <Text style={{ fontSize: 24, color }}>🏠</Text>
                )}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text style={{
                color,
                fontSize: 12,
                fontWeight: focused ? 'bold' : '600',
                marginTop: 2,
              }}>
                Home
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 30,
                height: 30,
              }}>
                {focused ? (
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#4ecdc4',
                    }}
                  >
                    <Text style={{ fontSize: 18, color: '#FFFFFF' }}>💝</Text>
                  </View>
                ) : (
                  <Text style={{ fontSize: 24, color }}>💝</Text>
                )}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text style={{
                color,
                fontSize: 12,
                fontWeight: focused ? 'bold' : '600',
                marginTop: 2,
              }}>
                Favorites
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="KCulture"
          component={KCultureStack}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 30,
                height: 30,
              }}>
                {focused ? (
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#4ecdc4',
                    }}
                  >
                    <Text style={{ fontSize: 18, color: '#FFFFFF' }}>🌟</Text>
                  </View>
                ) : (
                  <Text style={{ fontSize: 24, color }}>🌟</Text>
                )}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text style={{
                color,
                fontSize: 12,
                fontWeight: focused ? 'bold' : '600',
                marginTop: 2,
              }}>
                K-Culture
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 30,
                height: 30,
              }}>
                {focused ? (
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#4ecdc4',
                    }}
                  >
                    <Text style={{ fontSize: 18, color: '#FFFFFF' }}>⚙️</Text>
                  </View>
                ) : (
                  <Text style={{ fontSize: 24, color }}>⚙️</Text>
                )}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text style={{
                color,
                fontSize: 12,
                fontWeight: focused ? 'bold' : '600',
                marginTop: 2,
              }}>
                Settings
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
  );
};

// Main App Navigator Component
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainApp"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="MainApp" component={TabNavigator} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
        <Stack.Screen name="TermsOfService" component={TermsOfServiceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;