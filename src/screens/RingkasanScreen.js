import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileHeader from '../components/ProfileHeader';
import { COLORS } from '../theme/colors';
import { DATA_MATKUL } from '../data/matkul';

export default function RingkasanScreen() {
  const totalSKS = DATA_MATKUL.reduce((total, mk) => total + mk.sks, 0);

  return (
    <View style={styles.screen}>
      <ProfileHeader />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.statNumber}>{DATA_MATKUL.length}</Text>
            <Text style={styles.statLabel}>Mata Kuliah</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: COLORS.accent }]}>
            <Text style={[styles.statNumber, { color: COLORS.primary }]}>{totalSKS}</Text>
            <Text style={[styles.statLabel, { color: COLORS.primary }]}>Total SKS</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Semester</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>DAFTAR MATA KULIAH</Text>

        {/*
          Rendering array statis menggunakan .map()
          Setiap item diberi 'key' unik (mk.id) sesuai ketentuan tugas
        */}
        {DATA_MATKUL.map((mk) => (
          <View key={mk.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.kodeBadge}>
                <Text style={styles.kodeText}>{mk.kode}</Text>
              </View>
              <View style={styles.sksBadge}>
                <Text style={styles.sksText}>{mk.sks} SKS</Text>
              </View>
            </View>
            <Text style={styles.namaMatkul}>{mk.nama}</Text>
            <View style={styles.dosenRow}>
              <Ionicons name="person-circle-outline" size={16} color={COLORS.textSecondary} />
              <Text style={styles.dosenText}>{mk.dosen}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.accent,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  kodeBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  kodeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.accentDark,
    letterSpacing: 0.3,
  },
  sksBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sksText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '700',
  },
  namaMatkul: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
    lineHeight: 22,
  },
  dosenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dosenText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
});
