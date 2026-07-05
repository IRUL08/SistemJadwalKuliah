import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: '#6366f1', // Indigo 500
        tabBarInactiveTintColor: '#94a3b8',
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          color: '#1e293b',
        },
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        }
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Ringkasan Matkul', 
          tabBarLabel: 'Ringkasan',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          )
        }} 
      />
      <Tabs.Screen 
        name="pertemuan" 
        options={{ 
          title: 'Daftar Pertemuan', 
          tabBarLabel: 'Pertemuan',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          )
        }} 
      />
      <Tabs.Screen 
        name="jadwal" 
        options={{ 
          title: 'Jadwal Mingguan', 
          tabBarLabel: 'Jadwal',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          )
        }} 
      />
    </Tabs>
  );
}
