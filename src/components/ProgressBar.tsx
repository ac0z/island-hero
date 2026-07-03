import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { clamp } from '../utils/clamp';

type ProgressBarProps = {
  progress: number;
};

export function ProgressBar({ progress }: ProgressBarProps) {
  const animatedProgress = useRef(new Animated.Value(clamp(progress, 0, 1))).current;
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: clamp(progress, 0, 1),
      duration: 550,
      useNativeDriver: false,
    }).start();
  }, [animatedProgress, progress]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [shimmer]);

  const width = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });
  const shimmerOpacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.95],
  });

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { width }]}>
        <Animated.View style={[styles.shimmer, { opacity: shimmerOpacity }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: '#101421',
    borderRadius: 999,
    height: 12,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    backgroundColor: '#f0b84b',
    borderRadius: 999,
    height: '100%',
    overflow: 'hidden',
  },
  shimmer: {
    backgroundColor: '#fff2b8',
    borderRadius: 999,
    height: '100%',
    marginLeft: '58%',
    width: '28%',
  },
});
