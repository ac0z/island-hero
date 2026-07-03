import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, shadows } from '../theme';

type CardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function Card({ children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.rimLight} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(21, 27, 46, 0.92)',
    borderColor: 'rgba(244, 182, 74, 0.28)',
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 18,
    ...shadows.glass,
  },
  rimLight: {
    backgroundColor: colors.goldLight,
    height: 1,
    left: 18,
    opacity: 0.24,
    position: 'absolute',
    right: 18,
    top: 0,
  },
});
