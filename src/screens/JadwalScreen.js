import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { DATA_JADWAL } from '../data/jadwal';

export default function JadwalScreen() {
  const totalSesi = DATA_JADWAL.reduce((t, s) => t + s.data.length, 0);

  return (
    <View style={styles.screen}>
      <SectionList
        sections={DATA_JADWAL}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.timeCol}>
              <Text style={styles.timeStart}>{item.jamMulai}</Text>
              <View style={styles.timeDot} />
              <Text style={styles.timeEnd}>{item.jamSelesai}</Text>
            </View>
            <View style={styles.itemDivider} />
            <View style={styles.itemBody}>
              <Text style={styles.matkul}>{item.mataKuliah}</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={13} color={COLORS.accentDark} />
                <Text style={styles.ruangan}>{item.ruangan}</Text>
              </View>
            </View>
          </View>
        )}
        // Header setiap seksi (hari) diberi gaya berbeda agar terlihat jelas
        renderSectionHeader={({ section: { title, data } }) => (
          <View style={styles.sectionHeader}>
            <View style={styles.sectionLeft}>
              <Ionicons name="today-outline" size={16} color={COLORS.accentDark} />
              <Text style={styles.sectionTitle}>{title}</Text>
            </View>
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>{data.length} kelas</Text>
            </View>
          </View>
        )}
        ListHeaderComponent={() => (
          <View style={styles.pageHeader}>
            <View>
              <Text style={styles.pageTitle}>Jadwal Mingguan</Text>
              <Text style={styles.pageSubtitle}>
                {DATA_JADWAL.length} hari aktif • {totalSesi} sesi perkuliahan
              </Text>
            </View>
          </View>
        )}
        stickySectionHeadersEnabled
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
  },
  pageHeader: {
    padding: 18,
    paddingBottom: 10,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  pageSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.accentLight,
    paddingVertical: 11,
    paddingHorizontal: 18,
    marginTop: 14,
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    color: COLORS.accentDark,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  sectionBadge: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  sectionBadgeText: {
    color: COLORS.accentDark,
    fontSize: 11,
    fontWeight: '700',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    marginHorizontal: 16,
    marginTop: 10,
    padding: 14,
    borderRadius: 16,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  timeCol: {
    width: 50,
    alignItems: 'center',
  },
  timeStart: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  timeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
    marginVertical: 4,
  },
  timeEnd: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  itemDivider: {
    width: 2,
    height: '80%',
    backgroundColor: COLORS.accentSoft,
    borderRadius: 1,
    marginHorizontal: 12,
  },
  itemBody: {
    flex: 1,
  },
  matkul: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ruangan: {
    fontSize: 13,
    color: COLORS.accentDark,
    fontWeight: '500',
  },
});
