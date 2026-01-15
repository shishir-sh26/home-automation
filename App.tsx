import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  Image, Switch, Dimensions, Animated, Easing 
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { 
  Lightbulb, Wind, ChefHat, DoorOpen, Camera, 
  Wifi, Bluetooth, Settings, User, ChevronRight, 
  Home, Zap, Plus, Search, Activity
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// --- Types ---
type Room = 'Living' | 'Kitchen' | 'Garden';
type Tab = 'Home' | 'Profile';

interface Device {
  id: string;
  name: string;
  icon: any;
  room: Room;
  isEnabled: boolean;
  usage: number; // For Energy Analytics
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('Home');
  const [activeRoom, setActiveRoom] = useState<Room>('Living');
  
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Ceiling Fan', icon: Wind, room: 'Living', isEnabled: true, usage: 15 },
    { id: '2', name: 'Main Light', icon: Lightbulb, room: 'Living', isEnabled: false, usage: 10 },
    { id: '3', name: 'Smart Oven', icon: ChefHat, room: 'Kitchen', isEnabled: false, usage: 65 },
    { id: '4', name: 'Main Gate', icon: DoorOpen, room: 'Garden', isEnabled: false, usage: 5 },
    { id: '5', name: 'Kitchen Light', icon: Lightbulb, room: 'Kitchen', isEnabled: true, usage: 12 },
  ]);

  const toggleDevice = (id: string) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, isEnabled: !d.isEnabled } : d));
  };

  return (
    <SafeAreaProvider>
      <View style={styles.mainContainer}>
        {currentTab === 'Home' ? (
          <HomeScreen 
            activeRoom={activeRoom} 
            setActiveRoom={setActiveRoom} 
            devices={devices} 
            onToggle={toggleDevice} 
          />
        ) : (
          <ProfileScreen />
        )}

        {/* Bottom Navigation */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => setCurrentTab('Home')} style={styles.navItem}>
            <Home color={currentTab === 'Home' ? '#007AFF' : '#888'} size={24} />
            <Text style={[styles.navText, currentTab === 'Home' && {color: '#007AFF'}]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCurrentTab('Profile')} style={styles.navItem}>
            <User color={currentTab === 'Profile' ? '#007AFF' : '#888'} size={24} />
            <Text style={[styles.navText, currentTab === 'Profile' && {color: '#007AFF'}]}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

// --- Home Screen Component ---
const HomeScreen = ({ activeRoom, setActiveRoom, devices, onToggle }: any) => {
  const roomUsage = devices
    .filter((d: Device) => d.room === activeRoom)
    .reduce((acc: number, curr: Device) => acc + (curr.isEnabled ? curr.usage : 0), 0);

  return (
    <SafeAreaView style={styles.content}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>My Smart Home</Text>
            <Text style={styles.subtitle}>All systems operational</Text>
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <Plus color="#FFF" size={24} />
          </TouchableOpacity>
        </View>

        {/* Camera View */}
        <View style={styles.cameraCard}>
          <View style={styles.cameraHeader}>
            <Camera color="#FFF" size={14} />
            <Text style={styles.cameraLabel}>Front Gate - Live</Text>
          </View>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000' }} 
            style={styles.cameraStream} 
          />
        </View>

        {/* Energy Monitoring (New Section) */}
        <View style={styles.energyCard}>
          <View style={styles.energyHeader}>
            <Zap size={18} color="#FFD700" fill="#FFD700" />
            <Text style={styles.energyTitle}>Room Power Usage</Text>
            <Text style={styles.energyValue}>{roomUsage} W</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(roomUsage, 100)}%` }]} />
          </View>
        </View>

        {/* Room Selection Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.roomBar}>
          {(['Living', 'Kitchen', 'Garden'] as Room[]).map(room => (
            <TouchableOpacity 
              key={room} 
              onPress={() => setActiveRoom(room)}
              style={[styles.roomBtn, activeRoom === room && styles.roomBtnActive]}
            >
              <Text style={[styles.roomBtnText, activeRoom === room && {color: '#FFF'}]}>{room}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Device Grid */}
        <View style={styles.deviceGrid}>
          {devices.filter((d: Device) => d.room === activeRoom).map((device: Device) => (
            <View key={device.id} style={[styles.deviceCard, device.isEnabled && styles.cardActive]}>
              <device.icon color={device.isEnabled ? "#007AFF" : "#888"} size={26} />
              <Text style={styles.deviceName}>{device.name}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.usageText}>{device.usage}W</Text>
                <Switch 
                  value={device.isEnabled} 
                  onValueChange={() => onToggle(device.id)} 
                  trackColor={{ true: '#007AFF', false: '#D1D1D1' }}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Profile Screen with Pulsing Discovery Animation ---
const ProfileScreen = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.content}>
      <Text style={styles.headerTitle}>Profile & Pairing</Text>
      
      {/* Discovery Animation */}
      <View style={styles.discoveryBox}>
        <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]} />
        <View style={styles.discoveryIcon}>
          <Search color="#FFF" size={30} />
        </View>
        <Text style={styles.discoveryText}>Scanning for nearby devices...</Text>
      </View>

      <Text style={styles.sectionLabel}>Network</Text>
      <View style={styles.settingsGroup}>
        <SettingItem icon={Wifi} label="WiFi" status="Home_Network_5G" color="#4CD964" />
        <SettingItem icon={Bluetooth} label="Bluetooth" status="On / Discoverable" color="#007AFF" />
        <SettingItem icon={Activity} label="Health Sync" status="Optimizing Lighting" color="#FF2D55" />
      </View>
    </SafeAreaView>
  );
};

const SettingItem = ({ icon: Icon, label, status, color }: any) => (
  <TouchableOpacity style={styles.settingItem}>
    <View style={[styles.settingIcon, {backgroundColor: color + '15'}]}>
      <Icon color={color} size={20} />
    </View>
    <View style={{flex: 1, marginLeft: 15}}>
      <Text style={styles.settingLabelText}>{label}</Text>
      <Text style={styles.settingStatusText}>{status}</Text>
    </View>
    <ChevronRight color="#CCC" size={18} />
  </TouchableOpacity>
);

// --- Styles ---
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#F0F2F5' },
  content: { flex: 1, paddingHorizontal: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15, marginBottom: 20 },
  headerTitle: { fontSize: 32, fontWeight: '900', color: '#1A1A1A' },
  subtitle: { fontSize: 14, color: '#888', marginTop: 2 },
  addBtn: { backgroundColor: '#000', width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  cameraCard: { height: 180, borderRadius: 28, overflow: 'hidden', marginBottom: 20, elevation: 4 },
  cameraHeader: { position: 'absolute', top: 12, left: 12, zIndex: 5, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  cameraLabel: { color: '#FFF', fontSize: 10, fontWeight: '700', marginLeft: 6, textTransform: 'uppercase' },
  cameraStream: { width: '100%', height: '100%' },
  energyCard: { backgroundColor: '#1A1A1A', borderRadius: 24, padding: 20, marginBottom: 20 },
  energyHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  energyTitle: { color: '#FFF', fontSize: 14, fontWeight: '600', flex: 1, marginLeft: 10 },
  energyValue: { color: '#FFD700', fontWeight: '800' },
  progressBarBg: { height: 8, backgroundColor: '#333', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#007AFF' },
  roomBar: { flexDirection: 'row', marginBottom: 20, maxHeight: 45 },
  roomBtn: { paddingHorizontal: 22, paddingVertical: 10, borderRadius: 20, marginRight: 10, backgroundColor: '#FFF' },
  roomBtnActive: { backgroundColor: '#007AFF' },
  roomBtnText: { fontWeight: '700', color: '#666' },
  deviceGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  deviceCard: { width: '48%', backgroundColor: '#FFF', padding: 18, borderRadius: 28, marginBottom: 15, borderWeight: 2, borderColor: 'transparent' },
  cardActive: { borderColor: '#007AFF', borderWidth: 1 },
  deviceName: { fontSize: 17, fontWeight: '800', marginTop: 12, color: '#1A1A1A' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  usageText: { fontSize: 12, color: '#AAA', fontWeight: '600' },
  navBar: { height: 90, flexDirection: 'row', backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EEE', paddingBottom: 20 },
  navItem: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  navText: { fontSize: 12, marginTop: 4, fontWeight: '700' },
  discoveryBox: { height: 220, backgroundColor: '#FFF', borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 30, marginTop: 10 },
  pulseCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(0,122,255,0.1)', position: 'absolute' },
  discoveryIcon: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#007AFF', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  discoveryText: { marginTop: 20, color: '#888', fontWeight: '600' },
  sectionLabel: { fontSize: 12, fontWeight: '800', color: '#BBB', textTransform: 'uppercase', marginBottom: 15, marginLeft: 5 },
  settingsGroup: { backgroundColor: '#FFF', borderRadius: 24, overflow: 'hidden' },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#F8F9FA' },
  settingIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  settingLabelText: { fontWeight: '700', fontSize: 16, color: '#1A1A1A' },
  settingStatusText: { fontSize: 13, color: '#888', marginTop: 2 }
});