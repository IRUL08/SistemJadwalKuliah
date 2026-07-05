import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PERTEMUAN } from '../data';

export default function DaftarPertemuan() {
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name="book" size={18} color="#f59e0b" style={styles.cardIcon} />
        <Text style={styles.title}>{item.matkul}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>P-{item.pertemuan}</Text>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.cardDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="chatbubbles-outline" size={16} color="#64748b" />
          <Text style={styles.subtitle}>{item.topik}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={16} color="#64748b" />
          <Text style={styles.subtitle}>{item.tanggal}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PERTEMUAN}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.headerIconContainer}>
              <Ionicons name="layers" size={24} color="#f59e0b" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Jadwal Pertemuan</Text>
              <Text style={styles.headerSubtitle}>Total {PERTEMUAN.length} pertemuan · Semester Ganjil</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="folder-open-outline" size={48} color="#cbd5e1" />
            <Text style={styles.empty}>Tidak ada data pertemuan.</Text>
          </View>
        )}
        contentContainerStyle={styles.contentContainer}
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
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    marginRight: 8,
  },
  title: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#0f172a',
    flex: 1,
  },
  badge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fde68a'
  },
  badgeText: {
    color: '#d97706',
    fontSize: 12,
    fontWeight: '700'
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 12,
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
  },
  separator: { 
    height: 16 
  },
  header: { 
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbeb', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#fef3c7',
  },
  headerIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fde68a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 4,
    color: '#451a03'
  },
  headerSubtitle: { 
    fontSize: 13, 
    color: '#b45309',
    fontWeight: '500'
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  empty: { 
    textAlign: 'center', 
    marginTop: 12, 
    fontSize: 16, 
    color: '#94a3b8',
    fontWeight: '500'
  }
});
