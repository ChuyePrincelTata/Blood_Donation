import React from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Colors } from '../styles/constants';

interface TabItem {
  name: string;
  label: string;
  route: string;
  activeIcon: any;
  inactiveIcon: any;
}

const tabs: TabItem[] = [
  {
    name: 'home',
    label: 'Home',
    route: '/(tabs)/home',
    activeIcon: require('../assets/icons/active-home.png'),
    inactiveIcon: require('../assets/icons/inactive-home.png'),
  },
  {
    name: 'search',
    label: 'Search',
    route: '/(tabs)/search',
    activeIcon: require('../assets/icons/active-search.png'),
    inactiveIcon: require('../assets/icons/inactive-search.png'),
  },
  {
    name: 'profile',
    label: 'Profile',
    route: '/(tabs)/profile',
    activeIcon: require('../assets/icons/active-profile.png'),
    inactiveIcon: require('../assets/icons/inactive-profile.png'),
  },
  {
    name: 'notifications',
    label: 'Alerts',
    route: '/(tabs)/notifications',
    activeIcon: require('../assets/icons/active-alert.png'),
    inactiveIcon: require('../assets/icons/inactive-alert.png'),
  },
];

const TabBar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (route: string) => {
    return pathname === route || pathname.startsWith(route);
  };

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const active = isActive(tab.route);
        
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => router.push(tab.route as any)}
            activeOpacity={0.7}
          >
            <Image
              source={active ? tab.activeIcon : tab.inactiveIcon}
              style={[
                styles.tabIcon,
                { 
                  width: active ? 96 : 54,
                  height: active ? 100 : 54 
                }
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 2,
    borderTopColor: '#E5E7EB',
    paddingBottom: 19,
    paddingTop: 19,
    height: 75,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    // Dynamic width and height applied inline based on active state
  },
});

export default TabBar;