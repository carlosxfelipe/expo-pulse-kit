import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { testProps, viewTestProps } from "@/constants/test-ids";
import { BLOOD_SIM_COLORS, useAppTheme, withAlpha } from "@/theme";

import { AppButton } from "@/components/controls";
import { AppText } from "@/components/display";

// Spring presets matching blood-native/native/spring.blood.
const SMOOTH = { stiffness: 170, damping: 26, mass: 1 } as const;
const SNAPPY = { stiffness: 420, damping: 32, mass: 1 } as const;
const BOUNCY = { stiffness: 260, damping: 14, mass: 1 } as const;

interface BloodCellSpec {
  size: number;
  ampX: number;
  ampY: number;
  speed: number;
  phase: number;
  alpha: number;
}

const BLOOD_CELLS: readonly BloodCellSpec[] = [
  { size: 22, ampX: 112, ampY: 36, speed: 0.65, phase: 0.0, alpha: 0.9 },
  { size: 16, ampX: 92, ampY: 44, speed: 0.85, phase: 1.4, alpha: 0.72 },
  { size: 26, ampX: 126, ampY: 28, speed: 0.52, phase: 2.7, alpha: 0.85 },
  { size: 14, ampX: 78, ampY: 48, speed: 0.95, phase: 4.1, alpha: 0.65 },
  { size: 19, ampX: 104, ampY: 34, speed: 0.74, phase: 5.2, alpha: 0.78 },
];

function bloodHeartbeatScale(tick: number): number {
  const beat = tick % 6;
  if (beat === 0) return 1.24;
  if (beat === 1) return 1.05;
  if (beat === 2) return 1.16;
  if (beat === 3) return 0.98;
  if (beat === 4) return 0.94;
  return 0.96;
}

function BloodCell({
  cell,
  t,
  surge,
}: {
  cell: BloodCellSpec;
  t: number;
  surge: SharedValue<number>;
}) {
  const x = useSharedValue(cell.ampX * Math.cos(t * cell.speed + cell.phase));
  const y = useSharedValue(
    cell.ampY * Math.sin(t * cell.speed * 1.35 + cell.phase),
  );
  const rot = useSharedValue(28 * Math.sin(t * cell.speed * 0.8 + cell.phase));

  useEffect(() => {
    x.value = withSpring(
      cell.ampX * Math.cos(t * cell.speed + cell.phase),
      SMOOTH,
    );
    y.value = withSpring(
      cell.ampY * Math.sin(t * cell.speed * 1.35 + cell.phase) -
        surge.value * 8,
      SMOOTH,
    );
    rot.value = withSpring(
      28 * Math.sin(t * cell.speed * 0.8 + cell.phase),
      SMOOTH,
    );
  }, [cell, rot, surge, t, x, y]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { rotate: `${rot.value}deg` },
      { scale: 1 + surge.value * 0.16 },
    ],
  }));

  const height = cell.size * 0.82;
  const bgStart = withAlpha(BLOOD_SIM_COLORS.cellBgColor, cell.alpha);
  const bgEnd = withAlpha(BLOOD_SIM_COLORS.cellDeepColor, cell.alpha);

  return (
    <Animated.View
      style={[
        styles.cell,
        {
          width: cell.size,
          height,
          borderRadius: cell.size * 0.5,
          backgroundColor: bgStart,
          backgroundImage: `linear-gradient(135deg, ${bgStart}, ${bgEnd})`,
          borderWidth: 1.5,
          borderColor: withAlpha(
            BLOOD_SIM_COLORS.cellHighlightColor,
            cell.alpha * 0.42,
          ),
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          width: cell.size * 0.46,
          height: height * 0.46,
          borderRadius: cell.size * 0.25,
          backgroundColor: withAlpha(
            BLOOD_SIM_COLORS.cellDimpleColor,
            cell.alpha * 0.75,
          ),
        }}
      />
    </Animated.View>
  );
}

function BloodDrop({
  tick,
  surge,
}: {
  tick: number;
  surge: SharedValue<number>;
}) {
  const phase = tick % 12;
  const targetY =
    phase <= 3
      ? phase * 2.5
      : phase <= 7
        ? 8 + (phase - 3) * (phase - 3) * 5.8
        : phase === 8
          ? 104
          : 0;
  const targetScale =
    phase <= 3
      ? 0.48 + phase * 0.16
      : phase <= 7
        ? 1
        : phase === 8
          ? 0.72
          : 0.35;
  const targetAlpha = phase <= 7 ? 0.98 : 0;

  const dropY = useSharedValue(targetY);
  const dropScale = useSharedValue(targetScale);
  const dropAlpha = useSharedValue(targetAlpha);

  const rippleScale = useSharedValue(0.45);
  const rippleAlpha = useSharedValue(0);

  useEffect(() => {
    dropY.value = withSpring(targetY, SMOOTH);
    dropScale.value = withSpring(targetScale, SNAPPY);
    dropAlpha.value = withSpring(targetAlpha, SNAPPY);

    const rippleOn = phase === 8 || phase === 9 || surge.value > 0.06;
    rippleScale.value = withSpring(rippleOn ? 2.1 + surge.value : 0.45, SMOOTH);
    rippleAlpha.value = withSpring(rippleOn ? 0.68 : 0, SNAPPY);
  }, [
    dropAlpha,
    dropScale,
    dropY,
    phase,
    rippleAlpha,
    rippleScale,
    surge,
    targetAlpha,
    targetScale,
    targetY,
  ]);

  const dropStyle = useAnimatedStyle(() => ({
    opacity: dropAlpha.value,
    transform: [
      { translateY: dropY.value },
      { scale: dropScale.value },
      { rotate: "45deg" },
    ],
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    opacity: rippleAlpha.value,
    transform: [{ scale: rippleScale.value }],
  }));

  return (
    <>
      <View style={styles.dropStage} pointerEvents="none">
        <Animated.View
          style={[
            styles.drop,
            {
              backgroundColor: BLOOD_SIM_COLORS.dropBgColor,
              backgroundImage: `linear-gradient(135deg, ${BLOOD_SIM_COLORS.dropBgColor}, ${BLOOD_SIM_COLORS.dropDeepColor})`,
              borderColor: withAlpha(BLOOD_SIM_COLORS.dropBorderColor, 0.38),
            },
            dropStyle,
          ]}
        >
          <View style={styles.dropShine} />
        </Animated.View>
      </View>

      <View style={styles.rippleStage} pointerEvents="none">
        <Animated.View
          style={[
            styles.ripple,
            { borderColor: BLOOD_SIM_COLORS.cellHighlightColor },
            rippleStyle,
          ]}
        />
      </View>
    </>
  );
}

function BloodWaves({ t, surge }: { t: number; surge: SharedValue<number> }) {
  const bx = useSharedValue(18 * Math.sin(t * 0.85));
  const by = useSharedValue(4 * Math.cos(t * 1.1));
  const br = useSharedValue(2.2 * Math.sin(t * 0.7));
  const fx = useSharedValue(-22 * Math.cos(t * 0.75));
  const fy = useSharedValue(5 * Math.sin(t * 1.25));
  const fr = useSharedValue(-2 * Math.cos(t * 0.65));

  useEffect(() => {
    bx.value = withSpring(18 * Math.sin(t * 0.85), SMOOTH);
    by.value = withSpring(4 * Math.cos(t * 1.1) - surge.value * 14, SMOOTH);
    br.value = withSpring(2.2 * Math.sin(t * 0.7), SMOOTH);
    fx.value = withSpring(-22 * Math.cos(t * 0.75), SMOOTH);
    fy.value = withSpring(5 * Math.sin(t * 1.25) - surge.value * 18, SMOOTH);
    fr.value = withSpring(-2 * Math.cos(t * 0.65), SMOOTH);
  }, [br, bx, by, fr, fx, fy, surge, t]);

  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: bx.value },
      { translateY: by.value },
      { rotate: `${br.value}deg` },
    ],
  }));

  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: fx.value },
      { translateY: fy.value },
      { rotate: `${fr.value}deg` },
    ],
  }));

  const backBgStart = withAlpha(BLOOD_SIM_COLORS.cellDeepColor, 0.88);
  const backBgEnd = withAlpha(BLOOD_SIM_COLORS.waveBackGradient, 0.92);

  return (
    <View style={styles.wavesStage} pointerEvents="none">
      <Animated.View
        style={[
          styles.waveBack,
          {
            backgroundColor: backBgStart,
            backgroundImage: `linear-gradient(90deg, ${backBgStart}, ${backBgEnd})`,
          },
          backStyle,
        ]}
      />
      <Animated.View
        style={[
          styles.waveFront,
          {
            backgroundColor: BLOOD_SIM_COLORS.blood,
            backgroundImage: `linear-gradient(90deg, ${BLOOD_SIM_COLORS.blood}, ${BLOOD_SIM_COLORS.waveFrontGradient})`,
            borderColor: withAlpha(BLOOD_SIM_COLORS.waveFrontBorder, 0.32),
          },
          frontStyle,
        ]}
      />
    </View>
  );
}

function BloodHud({
  playing,
  pulses,
  bpm,
  coreScale,
}: {
  playing: boolean;
  pulses: number;
  bpm: number;
  coreScale: SharedValue<number>;
}) {
  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: playing ? coreScale.value : 1 }],
  }));

  return (
    <View style={styles.hud} pointerEvents="none">
      <View style={styles.hudRow}>
        <View style={styles.pill}>
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor: playing
                  ? BLOOD_SIM_COLORS.chamberAccent
                  : BLOOD_SIM_COLORS.hudPausedDot,
              },
              dotStyle,
            ]}
          />
          <AppText style={styles.hudText}>
            {playing ? `${bpm} BPM` : "-- BPM"}
          </AppText>
        </View>

        <View style={styles.pill}>
          <AppText
            style={[
              styles.statusText,
              {
                color: playing
                  ? BLOOD_SIM_COLORS.hudLiveText
                  : "rgba(255, 255, 255, 0.72)",
              },
            ]}
          >
            {playing ? "LIVE" : "PAUSED"}
          </AppText>
        </View>
      </View>

      <View style={styles.hudRow}>
        <AppText
          style={[styles.hudText, { color: "rgba(255, 255, 255, 0.86)" }]}
        >
          Tap chamber to pulse
        </AppText>
        <AppText
          style={[styles.hudText, { color: "rgba(255, 255, 255, 0.92)" }]}
        >
          {`Pulses: ${pulses}`}
        </AppText>
      </View>
    </View>
  );
}

export interface BloodAnimationProps {
  active?: boolean;
  testID?: string;
  chamberTestID?: string;
  pulseButtonTestID?: string;
  toggleButtonTestID?: string;
}

/**
 * Interactive crimson blood simulation component with heartbeat aura,
 * flowing red blood cells, dripping droplet, and liquid waves.
 */
export function BloodAnimation({
  active = true,
  testID,
  chamberTestID,
  pulseButtonTestID,
  toggleButtonTestID,
}: BloodAnimationProps) {
  const { isDark } = useAppTheme();
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pulses, setPulses] = useState(0);
  const [bpm, setBpm] = useState(72);

  const pulsesTarget = useSharedValue(0);
  const surgeSpring = useSharedValue(0);
  const surge = useDerivedValue(
    () => Math.abs(pulsesTarget.value - surgeSpring.value) * 0.35,
  );
  const auraScale = useSharedValue(1.24);
  const coreScale = useSharedValue(1.145);

  useEffect(() => {
    if (!playing || !active) return;
    const interval = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 160);
    return () => clearInterval(interval);
  }, [active, playing]);

  useEffect(() => {
    pulsesTarget.value = pulses;
    surgeSpring.value = withSpring(pulses, BOUNCY);
  }, [pulses, pulsesTarget, surgeSpring]);

  useEffect(() => {
    const beatScale = bloodHeartbeatScale(tick);
    const currentSurge = Math.abs(pulses - surgeSpring.value) * 0.35;
    auraScale.value = withSpring(beatScale + currentSurge, BOUNCY);
    coreScale.value = withSpring(
      0.95 + (beatScale - 0.94) * 0.65 + currentSurge * 0.5,
      SNAPPY,
    );
    setBpm(Math.floor(72 + currentSurge * 90));
  }, [auraScale, coreScale, pulses, surgeSpring, tick]);

  const auraOuterStyle = useAnimatedStyle(() => {
    const alpha = Math.min(
      Math.max(0.16 + (auraScale.value - 0.94) * 0.55, 0.12),
      0.45,
    );
    return {
      opacity: alpha,
      transform: [{ translateY: -10 }, { scale: auraScale.value }],
    };
  });

  const auraInnerStyle = useAnimatedStyle(() => {
    const alpha = Math.min(
      Math.max(0.16 + (auraScale.value - 0.94) * 0.55, 0.12),
      0.45,
    );
    return {
      opacity: Math.min(alpha + 0.1, 1),
      transform: [{ translateY: -10 }, { scale: coreScale.value }],
    };
  });

  const handlePulse = () => {
    const nextPulses = pulses + 1;
    setPulses(nextPulses);
    setTick((prev) => prev + 1);
    setBpm(Math.floor(72 + 0.35 * 90));
  };

  const handleToggle = () => {
    setPlaying((prev) => !prev);
  };

  const t = tick * 0.28;
  const chamberBg = isDark
    ? BLOOD_SIM_COLORS.chamberBgDark
    : BLOOD_SIM_COLORS.chamberBgLight;
  const chamberGradient = isDark
    ? BLOOD_SIM_COLORS.chamberGradientDark
    : BLOOD_SIM_COLORS.chamberGradientLight;

  return (
    <View {...viewTestProps(testID)} style={styles.container}>
      <Pressable
        onPress={handlePulse}
        accessibilityRole="button"
        {...testProps(
          chamberTestID,
          "Blood flow simulation. Tap to trigger pulse.",
        )}
        style={({ pressed }) => [
          styles.chamber,
          {
            backgroundColor: chamberBg,
            backgroundImage: `linear-gradient(165deg, ${chamberBg}, ${chamberGradient})`,
            borderColor: withAlpha(
              BLOOD_SIM_COLORS.chamberAccent,
              isDark ? 0.22 : 0.3,
            ),
            boxShadow: `0px 8px 18px ${withAlpha(BLOOD_SIM_COLORS.blood, 0.28)}`,
            transform: [{ scale: pressed ? 0.985 : 1 }],
          },
        ]}
      >
        <View style={styles.stage} pointerEvents="none">
          <Animated.View
            style={[
              styles.auraOuter,
              { backgroundColor: BLOOD_SIM_COLORS.auraOuterColor },
              auraOuterStyle,
            ]}
          />
          <Animated.View
            style={[
              styles.auraInner,
              { backgroundColor: BLOOD_SIM_COLORS.auraInnerColor },
              auraInnerStyle,
            ]}
          />
        </View>

        <View style={styles.stage} pointerEvents="none">
          {BLOOD_CELLS.map((cell, index) => (
            <BloodCell key={index} cell={cell} t={t} surge={surge} />
          ))}
        </View>

        <BloodDrop tick={tick} surge={surge} />
        <BloodWaves t={t} surge={surge} />
        <BloodHud
          playing={playing}
          pulses={pulses}
          bpm={bpm}
          coreScale={coreScale}
        />
      </Pressable>

      <View style={styles.controls}>
        <AppButton
          label="Pulse"
          leftIcon="heart"
          height={42}
          onPress={handlePulse}
          testID={pulseButtonTestID}
        />
        <AppButton
          label={playing ? "Pause" : "Resume"}
          variant="tonal"
          height={42}
          onPress={handleToggle}
          testID={toggleButtonTestID}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  chamber: {
    height: 204,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
  },
  stage: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  auraOuter: {
    width: 148,
    height: 148,
    borderRadius: 74,
  },
  auraInner: {
    position: "absolute",
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  cell: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  dropStage: {
    position: "absolute",
    top: 18,
    right: 0,
    left: 0,
    alignItems: "center",
  },
  drop: {
    width: 24,
    height: 24,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderWidth: 1,
  },
  dropShine: {
    position: "absolute",
    top: 6,
    left: 10,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
  rippleStage: {
    position: "absolute",
    bottom: 48,
    right: 0,
    left: 0,
    alignItems: "center",
  },
  ripple: {
    width: 56,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  wavesStage: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    height: 74,
    alignItems: "center",
  },
  waveBack: {
    position: "absolute",
    bottom: -54,
    width: 620,
    height: 112,
    borderRadius: 56,
  },
  waveFront: {
    position: "absolute",
    bottom: -62,
    width: 620,
    height: 112,
    borderRadius: 56,
    borderWidth: 1,
  },
  hud: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    padding: 14,
    justifyContent: "space-between",
  },
  hudRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "rgba(0, 0, 0, 0.36)",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  hudText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
    color: "#FFFFFF",
  },
  statusText: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  controls: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
});
