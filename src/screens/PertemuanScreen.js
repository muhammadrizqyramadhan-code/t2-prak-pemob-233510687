import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { DATA_PERTEMUAN } from '../data/pertemuan';

export default function PertemuanScreen() {
  // Toggle untuk mendemonstrasikan ListEmptyComponent
  const [tampilkanData, setTampilkanData] = useState(true);
  const data = tampilkanData ? DATA_PERTEMUAN : [];

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.numberCol}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{item.pertemuanKe}</Text>
        </View>
        <View style={styles.verticalLine} />
      </View>
      <View style={styles.itemBody}>
        <Text style={styles.matkul}>{item.mataKuliah}</Text>
        <Text style={styles.topik}>{item.topik}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={12} color={COLORS.accentDark} />
          <Text style={styles.tanggal}>{item.tanggal}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={data}
        // keyExtractor: menghasilkan key unik per item pertemuan
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        // ItemSeparatorComponent: pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // ListHeaderComponent: judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <View style={styles.headerInfo}>
                <Text style={styles.headerTitle}>Rekap Pertemuan</Text>
                <Text style={styles.headerSubtitle}>
                  Semester Genap 2025/2026
                </Text>
              </View>
              <View style={styles.countCircle}>
                <Text style={styles.countNumber}>{DATA_PERTEMUAN.length}</Text>
                <Text style={styles.countLabel}>Total</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.toggleBtn}
              onPress={() => setTampilkanData(!tampilkanData)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={tampilkanData ? 'eye-outline' : 'eye-off-outline'}
                size={16}
                color={COLORS.textWhite}
              />
              <Text style={styles.toggleText}>
                {tampilkanData ? 'Sembunyikan Data' : 'Tampilkan Data'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        // ListEmptyComponent: tampilan jika data pertemuan kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyCircle}>
              <Ionicons name="document-text-outline" size={40} color={COLORS.textLight} />
            </View>
            <Text style={styles.emptyTitle}>Data Disembunyikan</Text>
            <Text style={styles.emptyText}>
              Tekan tombol di atas untuk menampilkan kembali data pertemuan.
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingBottom: 24,
    flexGrow: 1,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textWhite,
  },
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 4,
  },
  countCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  countNumber: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 20,
  },
  countLabel: {
    color: COLORS.accent,
    fontSize: 9,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  toggleText: {
    color: COLORS.textWhite,
    fontSize: 13,
    fontWeight: '600',
  },
  item: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
    paddingLeft: 12,
    borderRadius: 16,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  numberCol: {
    alignItems: 'center',
    marginRight: 12,
    width: 36,
  },
  numberBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 15,
  },
  verticalLine: {
    flex: 1,
    width: 2,
    backgroundColor: COLORS.divider,
    marginTop: 6,
    borderRadius: 1,
  },
  itemBody: {
    flex: 1,
  },
  matkul: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  topik: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 19,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 5,
  },
  tanggal: {
    fontSize: 12,
    color: COLORS.accentDark,
    fontWeight: '600',
  },
  separator: {
    height: 0,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.divider,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
});
