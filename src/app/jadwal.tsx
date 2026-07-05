import React from 'react';
import { SectionList, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { JADWAL_HARIAN } from '../data';

export default function JadwalMingguan() {
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name="time" size={20} color="#10b981" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.title}>{item.matkul}</Text>
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={14} color="#64748b" />
            <Text style={styles.subtitle}>{item.ruangan}</Text>
          </View>
        </View>
      </View>
      <View style={styles.timeBadge}>
        <Text style={styles.timeText}>{item.waktu}</Text>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }: { section: any }) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderInner}>
        <Ionicons name="calendar-clear" size={18} color="#059669" />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={JADWAL_HARIAN}
        keyExtractor={(item, index) => item.id + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.contentContainer}
        stickySectionHeadersEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8fafc', 
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 16, 
    borderRadius: 16, 
    marginBottom: 16, 
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#d1fae5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  title: { 
    fontSize: 15, 
    fontWeight: '700', 
    marginBottom: 4,
    color: '#0f172a'
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  subtitle: { 
    fontSize: 13, 
    color: '#64748b',
    fontWeight: '500'
  },
  timeBadge: {
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a7f3d0'
  },
  timeText: {
    color: '#059669',
    fontSize: 12,
    fontWeight: '700'
  },
  sectionHeader: { 
    paddingVertical: 8, 
    marginBottom: 12, 
    marginTop: 8,
    backgroundColor: '#f8fafc',
  },
  sectionHeaderInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#10b981',
    paddingBottom: 8,
    alignSelf: 'flex-start'
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '800', 
    color: '#064e3b',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  }
});
