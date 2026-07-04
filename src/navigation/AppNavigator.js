import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import RingkasanScreen from '../screens/RingkasanScreen';
import PertemuanScreen from '../screens/PertemuanScreen';
import JadwalScreen from '../screens/JadwalScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: COLORS.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTintColor: COLORS.accent,
        headerTitleStyle: { fontWeight: '700', fontSize: 17 },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 0,
          paddingTop: 6,
          paddingBottom: 12,
          height: 64,
          elevation: 20,
          shadowColor: COLORS.shadow,
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: -6 },
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === 'Ringkasan') iconName = focused ? 'book' : 'book-outline';
          else if (route.name === 'Pertemuan') iconName = focused ? 'list-circle' : 'list-circle-outline';
          else if (route.name === 'Jadwal') iconName = focused ? 'calendar' : 'calendar-outline';

          return (
            <View style={focused ? styles.iconActive : styles.iconInactive}>
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Ringkasan"
        component={RingkasanScreen}
        options={{ title: 'Ringkasan' }}
      />
      <Tab.Screen
        name="Pertemuan"
        component={PertemuanScreen}
        options={{ title: 'Pertemuan' }}
      />
      <Tab.Screen
        name="Jadwal"
        component={JadwalScreen}
        options={{ title: 'Jadwal' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconActive: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: 12,
    padding: 6,
  },
  iconInactive: {
    padding: 6,
  },
});
