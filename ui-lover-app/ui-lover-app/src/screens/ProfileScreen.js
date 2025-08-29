import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ProfileScreen = ({ navigation }) => {
  const menuItems = [
    { icon: '🛒', label: 'Cart' },
    { icon: '🗺️', label: 'Maps' },
    { icon: '📧', label: 'Inbox' },
    { icon: '⚙️', label: 'Settings' },
    { icon: '⭐', label: 'Favorite' },
    { icon: '🚪', label: 'Log Out' },
  ];

  const tabItems = [
    { icon: '🏠', label: 'Home' },
    { icon: '👤', label: 'Profile' },
    { icon: '🛒', label: 'Cart' },
    { icon: '💬', label: 'Support' },
    { icon: '⚙️', label: 'Settings' },
  ];

  return (
    <View style={styles.container}>
      {/* Header with gradient */}
      <LinearGradient
        colors={['#4A90E2', '#357ABD']}
        style={styles.header}
      >
        <View style={styles.profileInfo}>
          <View style={styles.profileImage}>
            <Text style={styles.profileImageText}>👩</Text>
          </View>
          <Text style={styles.name}>Melisa Anderson</Text>
          <Text style={styles.email}>melisaanderson@gmail.com</Text>
        </View>
      </LinearGradient>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>Searching For...</Text>
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
      </View>

      {/* Menu grid */}
      <ScrollView style={styles.content}>
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>{item.icon}</Text>
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom navigation */}
      <View style={styles.bottomNav}>
        {tabItems.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.tabItem,
              item.label === 'Cart' && styles.cartTab
            ]}
          >
            <Text style={[
              styles.tabIcon,
              item.label === 'Cart' && styles.cartIcon
            ]}>
              {item.icon}
            </Text>
            {item.label !== 'Cart' && (
              <Text style={styles.tabLabel}>{item.label}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileImageText: {
    fontSize: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  searchBar: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  searchPlaceholder: {
    color: '#999',
    fontSize: 16,
  },
  searchIcon: {
    fontSize: 20,
    color: '#E91E63',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  menuItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 30,
  },
  menuIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  menuIconText: {
    fontSize: 24,
  },
  menuLabel: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#4A90E2',
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
  },
  cartTab: {
    flex: 1.5,
  },
  tabIcon: {
    fontSize: 20,
    color: 'white',
    marginBottom: 5,
  },
  cartIcon: {
    fontSize: 28,
    color: '#E91E63',
  },
  tabLabel: {
    fontSize: 12,
    color: 'white',
  },
});

export default ProfileScreen;
