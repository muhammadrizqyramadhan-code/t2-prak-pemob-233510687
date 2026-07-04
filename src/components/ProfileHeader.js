import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { MAHASISWA } from '../data/mahasiswa';

export default function ProfileHeader() {
  const initials = MAHASISWA.nama
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.avatarOuter}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>
        <View style={styles.info}>
          <Text style={styles.nama}>{MAHASISWA.nama}</Text>
          <View style={styles.npmRow}>
            <Ionicons name="id-card-outline" size={13} color={COLORS.accentLight} />
            <Text style={styles.npm}>{MAHASISWA.npm}</Text>
          </View>
          <Text style={styles.detail}>
            {MAHASISWA.prodi} • Sem. {MAHASISWA.semester}
          </Text>
          <Text style={styles.detail}>{MAHASISWA.universitas}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarOuter: {
    padding: 3,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '800',
  },
  info: {
    flex: 1,
  },
  nama: {
    color: COLORS.textWhite,
    fontSize: 16,
    fontWeight: '700',
  },
  npmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  npm: {
    color: COLORS.accentLight,
    fontSize: 13,
    fontWeight: '600',
  },
  detail: {
    color: COLORS.textLight,
    fontSize: 12,
    marginTop: 2,
  },
});
