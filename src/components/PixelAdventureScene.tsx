import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import type { AdventureEvent } from '../types/game';

type PixelAdventureSceneProps = {
  event?: AdventureEvent;
  dungeonIcon?: string;
  active: boolean;
  ready: boolean;
};

export function PixelAdventureScene({ event, dungeonIcon, active, ready }: PixelAdventureSceneProps) {
  const loopValue = useRef(new Animated.Value(0)).current;
  const slashValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(loopValue, {
        toValue: 1,
        duration: event?.kind === 'fleeing' ? 850 : 1400,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    );

    loopValue.setValue(0);
    loop.start();
    return () => loop.stop();
  }, [event?.id, event?.kind, loopValue]);

  useEffect(() => {
    if (event?.kind !== 'slashing' && event?.kind !== 'fighting') {
      slashValue.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(slashValue, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(slashValue, {
          toValue: 0,
          duration: 520,
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [event?.kind, event?.id, slashValue]);

  const heroTranslateX = loopValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: getHeroXRange(event?.kind),
  });
  const heroTranslateY = loopValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: event?.kind === 'sleeping' ? [0, 0, 0] : [0, -8, 0],
  });
  const enemyTranslateX = loopValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: event?.kind === 'fleeing' ? [14, -5, 14] : [0, -12, 0],
  });
  const slashOpacity = slashValue.interpolate({
    inputRange: [0, 0.25, 1],
    outputRange: [0, 1, 0],
  });
  const slashScale = slashValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1.25],
  });
  const fireScale = loopValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.18, 1],
  });

  return (
    <View style={styles.wrap}>
      <View style={styles.scene}>
        <View style={styles.topCurtain} />
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{ready ? 'READY' : active ? event?.kind.toUpperCase() : 'RESTING'}</Text>
        </View>

        <View style={styles.fireRow}>
          {Array.from({ length: 11 }).map((_, index) => (
            <Animated.Text key={index} style={[styles.flame, { transform: [{ scaleY: fireScale }] }]}>🔥</Animated.Text>
          ))}
        </View>

        <View style={styles.actorLayer}>
          <Animated.View style={[styles.hero, { transform: [{ translateX: heroTranslateX }, { translateY: heroTranslateY }] }]}>
            <Text style={styles.heroHead}>{event?.kind === 'sleeping' ? '😴' : '🧑‍🚀'}</Text>
            <Text style={styles.heroBody}>🛡️</Text>
          </Animated.View>

          <Animated.Text style={[styles.slash, { opacity: slashOpacity, transform: [{ scale: slashScale }] }]}>⚡</Animated.Text>

          <Animated.View style={[styles.target, { transform: [{ translateX: enemyTranslateX }] }]}>
            <Text style={styles.targetEmoji}>{getTargetEmoji(event?.kind, dungeonIcon)}</Text>
          </Animated.View>

          {event?.kind === 'sleeping' ? <Animated.Text style={[styles.sleepBubble, { opacity: loopValue }]}>Z z z</Animated.Text> : null}
          {event?.kind === 'fleeing' ? <Text style={styles.speedLines}>≋ ≋ ≋</Text> : null}
        </View>

        <View style={styles.platform}>
          {Array.from({ length: 18 }).map((_, index) => <View key={index} style={styles.pixel} />)}
        </View>
      </View>

      <View style={styles.captionBox}>
        <Text style={styles.eventEmoji}>{event?.emoji ?? '💤'}</Text>
        <View style={styles.captionTextWrap}>
          <Text style={styles.eventTitle}>{event?.title ?? 'Island Rest'}</Text>
          <Text style={styles.eventDescription}>{event?.description ?? 'Tiny Knight is waiting for your next command.'}</Text>
        </View>
      </View>
    </View>
  );
}

function getHeroXRange(kind: AdventureEvent['kind'] | undefined): [number, number, number] {
  switch (kind) {
    case 'fleeing':
      return [42, -20, 42];
    case 'fighting':
      return [-8, 22, -8];
    case 'slashing':
      return [-6, 32, -6];
    case 'walking':
    case 'scouting':
      return [-40, 18, -40];
    case 'looting':
      return [-8, 6, -8];
    case 'guarding':
      return [-4, -1, -4];
    case 'sleeping':
    default:
      return [0, 0, 0];
  }
}

function getTargetEmoji(kind: AdventureEvent['kind'] | undefined, dungeonIcon?: string): string {
  switch (kind) {
    case 'looting':
      return '🎁';
    case 'sleeping':
      return '⛺';
    case 'scouting':
      return '🚪';
    case 'walking':
      return dungeonIcon ?? '🏰';
    case 'guarding':
      return '🪨';
    case 'fleeing':
    case 'fighting':
    case 'slashing':
    default:
      return dungeonIcon ?? '👹';
  }
}

const styles = StyleSheet.create({
  wrap: {
    gap: 12,
  },
  scene: {
    backgroundColor: colors.background,
    borderColor: 'rgba(84, 213, 253, 0.26)',
    borderRadius: 22,
    borderWidth: 1,
    height: 160,
    overflow: 'hidden',
  },
  topCurtain: {
    backgroundColor: 'rgba(168, 121, 255, 0.38)',
    height: 30,
    left: -12,
    position: 'absolute',
    top: -10,
    transform: [{ rotate: '-8deg' }],
    width: 150,
    zIndex: 5,
  },
  statusBadge: {
    backgroundColor: colors.goldLight,
    borderColor: colors.goldDark,
    borderRadius: 8,
    borderWidth: 2,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
    right: 12,
    top: 10,
    zIndex: 8,
  },
  statusText: {
    color: '#432c00',
    fontSize: 11,
    fontWeight: '900',
  },
  fireRow: {
    bottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    left: 0,
    opacity: 0.9,
    position: 'absolute',
    right: 0,
  },
  flame: {
    fontSize: 24,
  },
  actorLayer: {
    bottom: 32,
    height: 96,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  hero: {
    alignItems: 'center',
    bottom: 3,
    left: 74,
    position: 'absolute',
    zIndex: 5,
  },
  heroHead: {
    fontSize: 24,
    marginBottom: -7,
  },
  heroBody: {
    fontSize: 37,
  },
  target: {
    bottom: 6,
    position: 'absolute',
    right: 58,
    zIndex: 4,
  },
  targetEmoji: {
    fontSize: 42,
  },
  slash: {
    bottom: 33,
    color: '#fff0a6',
    fontSize: 42,
    left: 160,
    position: 'absolute',
    zIndex: 7,
  },
  sleepBubble: {
    color: '#dce9ff',
    fontSize: 18,
    fontWeight: '900',
    left: 128,
    position: 'absolute',
    top: 6,
  },
  speedLines: {
    bottom: 42,
    color: '#dce9ff',
    fontSize: 24,
    fontWeight: '900',
    left: 118,
    position: 'absolute',
  },
  platform: {
    alignItems: 'center',
    backgroundColor: '#241a17',
    bottom: 0,
    flexDirection: 'row',
    height: 28,
    justifyContent: 'space-around',
    left: 0,
    position: 'absolute',
    right: 0,
  },
  pixel: {
    backgroundColor: colors.gold,
    height: 12,
    width: 12,
  },
  captionBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(7, 13, 32, 0.72)',
    borderColor: 'rgba(84, 213, 253, 0.18)',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 12,
  },
  eventEmoji: {
    fontSize: 28,
  },
  captionTextWrap: {
    flex: 1,
  },
  eventTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  eventDescription: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
});
