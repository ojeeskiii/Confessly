import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Image, StyleSheet, Text, useColorScheme, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const theme = useColorScheme(); // "light" | "dark"

  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const progress = useSharedValue(0);

  // --- ANIMATIONS ---
  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 800 });
    textOpacity.value = withDelay(300, withTiming(1, { duration: 800 }));

    progress.value = withTiming(1, { duration: 2200 }, () => {
      runOnJS(onFinish)();
    });
  }, []);

  // --- PROGRESS BAR WIDTH ---
  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  // Dynamic text and background for dark mode
  const textColor = theme === "dark" ? "#FFFFFF" : "#000000";
  const backgroundColor = theme === "dark" ? "#000000" : "#FFFFFF";

  // Confessly purple gradient (typed as tuple)
  const progressGradient = ["#6E8EF5", "#A777E3"] as const;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* LOGO */}
      <Animated.View style={{ opacity: logoOpacity }}>
        <Image
          source={
            theme === "dark"
              ? require("../assets/images/splash-dark.png")
              : require("../assets/images/splash.png")
          }
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      {/* TEXT */}
      <Animated.View style={{ opacity: textOpacity }}>
        <Text style={[styles.text, { color: textColor }]}>Confessly</Text>
      </Animated.View>

      {/* PROGRESS BAR */}
      <View style={styles.progressContainer}>
        <Animated.View style={[styles.progressBar, animatedProgressStyle]}>
          <LinearGradient
            colors={progressGradient}
            style={styles.gradientFill}
          />
        </Animated.View>
      </View>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 150,
    height: 150,
  },

  text: {
    fontSize: 28,
    fontWeight: "600",
    marginTop: 20,
  },

  progressContainer: {
    width: "70%",
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
    marginTop: 40,
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    borderRadius: 10,
    overflow: "hidden",
  },

  gradientFill: {
    flex: 1,
  },
});
