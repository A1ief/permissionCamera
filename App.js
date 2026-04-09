import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Camera } from 'expo-camera';

export default function App() {
  const [hasPermission, setHasPermission] = useState(null);

  const requestCameraPermission = async () => {
    try {
      // 👇 Saat ini dipanggil, dialog sistem akan muncul otomatis
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      
      if (status === 'granted') {
        Alert.alert('Sukses', 'Izin kamera diberikan!');
      } else {
        Alert.alert('Ditolak', 'Izin kamera tidak diberikan');
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal meminta izin');
    }
  };

  const checkPermissionStatus = async () => {
    const { status } = await Camera.getCameraPermissionsAsync();
    Alert.alert('Status Izin', `Status: ${status}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>IZIN KAMERA</Text>
        
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Status Izin:</Text>
          <Text style={[
            styles.statusValue,
            { color: hasPermission === null ? '#FFA000' : hasPermission ? '#4CAF50' : '#F44336' }
          ]}>
            {hasPermission === null ? 'Belum diminta' : 
             hasPermission ? 'Diberikan ✅' : 'Ditolak ❌'}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={requestCameraPermission}>
            <Text style={styles.buttonText}>Minta Izin Kamera</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={checkPermissionStatus}>
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Cek Status Izin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f2f5',
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
  },
  statusBox: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 25,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  secondaryButtonText: {
    color: '#2196F3',
  },
});