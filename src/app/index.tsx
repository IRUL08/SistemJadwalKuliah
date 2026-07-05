import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MATA_KULIAH } from '../data';

export default function RingkasanMatkul() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Ionicons name="school" size={24} color="#6366f1" style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Mata Kuliah Semester Ini</Text>
      </View>
      {MATA_KULIAH.map((mk) => (
        <View key={mk.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.title}>{mk.nama}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{mk.sks} SKS</Text>
            </View>
          </View>
          <View style={styles.cardDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="barcode-outline" size={16} color="#64748b" />
              <Text style={styles.subtitle}>{mk.kode}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="person-outline" size={16} color="#64748b" />
              <Text style={styles.subtitle}>{mk.dosen}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8fafc', 
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#e0e7ff',
    padding: 16,
    borderRadius: 12,
  },
  headerIcon: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b'
  },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 20, 
    borderRadius: 16, 
    marginBottom: 16, 
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f1f5f9'
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#0f172a',
    flex: 1,
    marginRight: 8,
  },
  badge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#bfdbfe'
  },
  badgeText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600'
  },
  cardDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  subtitle: { 
    fontSize: 14, 
    color: '#64748b',
    fontWeight: '500'
  }
});
