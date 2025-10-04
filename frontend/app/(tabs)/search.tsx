import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../styles/constants';
import { Ionicons } from '@expo/vector-icons';

// Mock data for blood donors/receivers
const bloodUsers = [
  {
    id: '1',
    name: 'Jane Doe',
    location: 'Malingo, Molyko, Buea',
    bloodType: 'B+',
    donated: 9,
    requested: 3,
    avatar: 'https://via.placeholder.com/100',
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
];

const MapSearchScreen: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState(bloodUsers[0]);

  const handleMarkerPress = (user: any) => {
    if (user.name) {
      setSelectedUser(user);
      setShowUserProfile(true);
    }
  };

  const handleSendRequest = () => {
    console.log('Send request to:', selectedUser.name);
  };

  const CustomMarker = ({ bloodType }: { bloodType: string }) => (
    <View className="items-center justify-center w-8 h-10">
      <View
        className="w-6 h-6 rounded-full items-center justify-center"
        style={{ backgroundColor: Colors.primary }}
      >
        <Text className="text-white text-xs font-bold">{bloodType}</Text>
      </View>
      <View
        className="w-0 h-0"
        style={{
          borderLeftWidth: 3,
          borderRightWidth: 3,
          borderTopWidth: 6,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderTopColor: Colors.primary,
          marginTop: -1
        }}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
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

      {/* Map with Static Image */}
      <View className="flex-1 relative">
        <Image
          source={require('../../assets/images/map.png')}
          className="flex-1 w-full"
          resizeMode="cover"
        />

        {/* Blood Type Markers positioned on the map */}
        <TouchableOpacity
          className="absolute"
          style={{ top: 180, left: 120 }}
          onPress={() => handleMarkerPress(bloodUsers[0])}
        >
          <CustomMarker bloodType="B+" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 220, left: 80 }}
          onPress={() => handleMarkerPress(bloodUsers[1])}
        >
          <CustomMarker bloodType="O+" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 160, left: 200 }}
          onPress={() => handleMarkerPress(bloodUsers[2])}
        >
          <CustomMarker bloodType="O-" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 280, left: 150 }}
          onPress={() => handleMarkerPress(bloodUsers[3])}
        >
          <CustomMarker bloodType="A+" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 320, left: 90 }}
          onPress={() => handleMarkerPress(bloodUsers[4])}
        >
          <CustomMarker bloodType="O+" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 140, left: 260 }}
          onPress={() => handleMarkerPress(bloodUsers[5])}
        >
          <CustomMarker bloodType="O-" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 380, left: 180 }}
          onPress={() => handleMarkerPress(bloodUsers[6])}
        >
          <CustomMarker bloodType="O+" />
        </TouchableOpacity>

        <TouchableOpacity
          className="absolute"
          style={{ top: 420, left: 220 }}
          onPress={() => handleMarkerPress(bloodUsers[7])}
        >
          <CustomMarker bloodType="O-" />
        </TouchableOpacity>

        {/* Menu Button */}
        <TouchableOpacity
          className="absolute bottom-8 right-4 w-14 h-14 rounded-full items-center justify-center"
          style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 8 }}
          onPress={() => router.push('/screens/list')}
        >
          <Image
            source={require('../../assets/icons/list.png')}
            style={{ width: 72, height: 72 }}
          />
        </TouchableOpacity>
      </View>

      {/* User Profile Modal */}
     {showUserProfile && (
  <View
    className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-lg"
    style={{ maxHeight: '80%' }}
  >
    <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
      <View className="items-center mb-6">
        <View className="w-20 h-20 rounded-full bg-gray-300 mb-4 overflow-hidden">
          <Image
            source={require('../../assets/images/profile.png')}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>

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
      <View className="flex-row justify-around w-full mb-6">
        <View className="items-center">
          <Text className="text-2xl font-bold" style={{ color: Colors.primary }}>
            {selectedUser.bloodType}
          </Text>
          <Text className="text-gray-500 text-sm">Blood type</Text>
        </View>

        <View className="items-center">
          <Text className="text-2xl font-bold" style={{ color: Colors.primary }}>
            {String(selectedUser.donated).padStart(2, '0')}
          </Text>
          <Text className="text-gray-500 text-sm">Donated</Text>
        </View>

        <View className="items-center">
          <Text className="text-2xl font-bold" style={{ color: Colors.primary }}>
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
    </ScrollView> {/* ✅ Close ScrollView here */}
  </View>
)}

    </SafeAreaView>
  );
};

export default MapSearchScreen;