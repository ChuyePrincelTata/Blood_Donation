import React, { useState } from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../styles/constants';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../../components/TabBar';

// Same mock data as map screen
const bloodUsers = [
  {
    id: '1',
    name: 'Jane Doe',
    location: 'Malingo, Molyko, Buea',
    bloodType: 'B+',
    donated: 9,
    requested: 3,
    avatar: 'https://via.placeholder.com/100',
    distance: '2.1 km',
  },
  {
    id: '2',
    name: 'John Smith',
    location: 'University of Buea',
    bloodType: 'O+',
    donated: 5,
    requested: 1,
    avatar: 'https://via.placeholder.com/100',
    distance: '1.8 km',
  },
  {
    id: '3',
    name: 'Mary Johnson',
    location: 'GCE Board Avenue',
    bloodType: 'O-',
    donated: 12,
    requested: 0,
    avatar: 'https://via.placeholder.com/100',
    distance: '3.2 km',
  },
  {
    id: '4',
    name: 'David Wilson',
    location: 'Molyko Stadium Area',
    bloodType: 'A+',
    donated: 3,
    requested: 2,
    avatar: 'https://via.placeholder.com/100',
    distance: '1.5 km',
  },
  {
    id: '5',
    name: 'Sarah Brown',
    location: 'Hibmat Street',
    bloodType: 'O+',
    donated: 7,
    requested: 1,
    avatar: 'https://via.placeholder.com/100',
    distance: '2.8 km',
  },
  {
    id: '6',
    name: 'Michael Davis',
    location: 'Long Street',
    bloodType: 'O-',
    donated: 15,
    requested: 0,
    avatar: 'https://via.placeholder.com/100',
    distance: '4.1 km',
  },
];

const ListScreen: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState(bloodUsers[0]);

  const handleUserPress = (user: any) => {
    setSelectedUser(user);
    setShowUserProfile(true);
  };

  const handleSendRequest = () => {
    console.log('Send request to:', selectedUser.name);
    setShowUserProfile(false);
  };

  const filteredUsers = bloodUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.bloodType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderUserItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      className="bg-white mx-4 mb-3 p-4 rounded-2xl shadow-sm border border-gray-100"
      onPress={() => handleUserPress(item)}
    >
      <View className="flex-row items-center">
        {/* Avatar */}
        <View className="w-12 h-12 rounded-full bg-green-400 mr-4" />
        
        {/* User Info */}
        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
            <View 
              className="px-3 py-1 rounded-full"
              style={{ backgroundColor: Colors.primary }}
            >
              <Text className="text-white font-bold text-sm">{item.bloodType}</Text>
            </View>
          </View>
          
          <View className="flex-row items-center mb-2">
            <Ionicons name="location-outline" size={14} color="#6B7280" />
            <Text className="text-gray-600 text-sm ml-1 flex-1">{item.location}</Text>
          </View>
          
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500 text-sm">{item.distance} away</Text>
            <View className="flex-row space-x-4">
              <Text className="text-gray-500 text-sm">
                <Text className="font-semibold text-gray-700">{item.donated}</Text> donated
              </Text>
              <Text className="text-gray-500 text-sm">
                <Text className="font-semibold text-gray-700">{item.requested}</Text> requested
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <SafeAreaView className="flex-1 bg-gray-50">
        {/* Header */}
        <View 
          className="px-4 py-4"
          style={{ 
            backgroundColor: Colors.primary,
            borderBottomLeftRadius: 15,
            borderBottomRightRadius: 15,
          }}
        >
          <Text className="text-white text-xl text-center mb-4">
            Search
          </Text>
          
          {/* Search Bar */}
          <View className="flex-row items-center bg-white rounded-full px-4 py-3">
            <Ionicons name="search" size={25} color="#6A7282" />
            <TextInput
              className="flex-1 ml-3 text-gray-600 text-lg"
              placeholder="Search by location"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#4A5565"
            />
          </View>
        </View>

        {/* List of Users */}
        <FlatList
          data={filteredUsers}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 16 }}
        />

        {/* Map Button */}
        <TouchableOpacity 
          className="absolute bottom-8 right-4 w-14 h-14 rounded-full items-center justify-center"
          style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 8 }}
          onPress={() => router.push('/search')}
        >
          <Image 
            source={require('../../assets/icons/map.png')} 
            style={{ width: 72, height: 72 }}
          />
        </TouchableOpacity>

        {/* User Profile Modal */}
        {showUserProfile && (
          <View className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-lg">
            <View className="items-center mb-6">
              <View className="w-20 h-20 rounded-full bg-green-400 mb-4 overflow-hidden" />
              
              <Text className="text-xl font-bold text-gray-800 mb-1">
                {selectedUser.name}
              </Text>
              
              <View className="flex-row items-center">
                <Ionicons name="location-outline" size={16} color={Colors.primary} />
                <Text className="text-gray-600 ml-1">
                  {selectedUser.location}
                </Text>
              </View>
            </View>

            {/* Send Request Button */}
            <TouchableOpacity 
              className="rounded-full py-4 px-8 mb-6 items-center flex-row justify-center"
              style={{ backgroundColor: Colors.primary }}
              onPress={handleSendRequest}
            >
              <Ionicons name="paper-plane-outline" size={20} color="white" />
              <Text className="text-white font-semibold ml-2">
                Send Request
              </Text>
            </TouchableOpacity>

            {/* Stats */}
            <View className="flex-row justify-around">
              <View className="items-center">
                <Text 
                  className="text-2xl font-bold"
                  style={{ color: Colors.primary }}
                >
                  {selectedUser.bloodType}
                </Text>
                <Text className="text-gray-500 text-sm">Blood type</Text>
              </View>
              
              <View className="items-center">
                <Text 
                  className="text-2xl font-bold"
                  style={{ color: Colors.primary }}
                >
                  {String(selectedUser.donated).padStart(2, '0')}
                </Text>
                <Text className="text-gray-500 text-sm">Donated</Text>
              </View>
              
              <View className="items-center">
                <Text 
                  className="text-2xl font-bold"
                  style={{ color: Colors.primary }}
                >
                  {String(selectedUser.requested).padStart(2, '0')}
                </Text>
                <Text className="text-gray-500 text-sm">Requested</Text>
              </View>
            </View>

            {/* Close Button */}
            <TouchableOpacity 
              className="absolute top-4 right-4"
              onPress={() => setShowUserProfile(false)}
            >
              <Ionicons name="close" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>

      <TabBar />
    </View>
  );
};

export default ListScreen;