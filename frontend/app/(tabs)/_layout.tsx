import { Tabs } from "expo-router";
import { View, Image, Text } from "react-native";
import { Colors } from "../../styles/constants";

// Custom Tab Bar Icon Component
const TabBarIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const getIconSource = () => {
    const iconName = focused ? `${name}-active` : `${name}-inactive`;
    
    switch (name) {
      case 'home':
        return focused 
          ? require('../../assets/icons/active-home.png')
          : require('../../assets/icons/inactive-home.png');
      case 'search':
        return focused
          ? require('../../assets/icons/active-search.png')
          : require('../../assets/icons/inactive-search.png');
      case 'profile':
        return focused
          ? require('../../assets/icons/active-profile.png')
          : require('../../assets/icons/inactive-profile.png');
      case 'notifications':
        return focused
          ? require('../../assets/icons/active-alert.png')
          : require('../../assets/icons/inactive-alert.png');
      default:
        return require('../../assets/icons/inactive-home.png');
    }
  };

  return (
    <View className="items-center justify-center">
      <Image 
        source={getIconSource()}
        style={{ 
          width: focused ? 96 : 54, // Larger size for active icons
          height: focused ? 100 : 54, // Larger size for active icons
        }}
        resizeMode="contain"
      />
    </View>
  );
};

// Custom Tab Bar Label Component  
const TabBarLabel = ({ title, focused }: { title: string; focused: boolean }) => {
  return (
    <Text 
      style={{ 
        fontSize: 18,
        fontWeight: focused ? '600' : '400',
        color: focused ? Colors.primary : '#FFFFFF',
        marginTop: 4
      }}
    >
      {title}
    </Text>
  );
};

export default function TabsLayout() {
  return (
    <Tabs 
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 2,
          borderTopColor: '#E5E7EB',
          paddingBottom: 19,
          paddingTop: 19,
          height: 75, // Increased height to accommodate larger icons
          borderTopLeftRadius: 20, // Added top-left border radius
          borderTopRightRadius: 20, // Added top-right border radius
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: '#FFFFFF',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="home" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <TabBarLabel title="Home" focused={focused} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="search" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <TabBarLabel title="Search" focused={focused} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="profile" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <TabBarLabel title="Profile" focused={focused} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="notifications"
        options={{
          title: "Alerts",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="notifications" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <TabBarLabel title="Alerts" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}