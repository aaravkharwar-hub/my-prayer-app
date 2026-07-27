import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Heart, Clock } from 'lucide-react-native';
import type { Prayer } from '@/types/prayer';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme/useTheme';
import { radius, spacing, fonts } from '@/theme/colors';
import { formatDuration } from '@/utils/dailyPrayer';

interface PrayerCardProps {
  prayer: Prayer;
  onPress: () => void;
  compact?: boolean;
}

export function PrayerCard({ prayer, onPress, compact = false }: PrayerCardProps) {
  const { colors, fs } = useTheme();
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(prayer.id);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${prayer.title}, ${prayer.deity}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          shadowColor: colors.shadow,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.primary, fontSize: fs(12), fontWeight: '700' }}>
            {prayer.deity.toUpperCase()}
          </Text>
          <Text
            style={{ color: colors.text, fontFamily: fonts.serif, fontSize: fs(18), fontWeight: '600', marginTop: 3 }}
            numberOfLines={2}
          >
            {prayer.title}
          </Text>
        </View>
        <Pressable
          onPress={() => toggleFavorite(prayer.id)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            size={fs(22)}
            color={fav ? colors.primary : colors.textMuted}
            fill={fav ? colors.primary : 'transparent'}
          />
        </Pressable>
      </View>

      {!compact && (
        <Text
          style={{ color: colors.textMuted, fontSize: fs(14), marginTop: spacing.sm }}
          numberOfLines={2}
        >
          {prayer.benefits}
        </Text>
      )}

      <View style={styles.metaRow}>
        <View style={[styles.pill, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={{ color: colors.textMuted, fontSize: fs(12), fontWeight: '600' }}>
            {prayer.category}
          </Text>
        </View>
        <View style={styles.time}>
          <Clock size={fs(13)} color={colors.textMuted} />
          <Text style={{ color: colors.textMuted, fontSize: fs(12) }}>
            {formatDuration(prayer.duration)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 1,
  },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  time: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
