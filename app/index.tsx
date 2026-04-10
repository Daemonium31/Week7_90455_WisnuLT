import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, { SlideInDown, SlideInLeft, SlideInRight } from "react-native-reanimated";

export default function App() {
  const screenWidth = Dimensions.get("window").width;
  const screenHeight = Dimensions.get("window").height;

  const [orientation, setOrientation] = useState("portrait");

  useEffect(() => {
    const updateOrientation = () => {
      const { width, height } = Dimensions.get("window");
      if (width < height) {
        setOrientation("portrait");
      } else {
        setOrientation("landscape");
      }
    };

    const subscription = Dimensions.addEventListener("change", updateOrientation);
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
    <Animated.View entering={SlideInLeft.duration(800)}>
        <Text>Screen width: {screenWidth}</Text>
    </Animated.View>

    <Animated.View entering={SlideInRight.duration(1200)}>
        <Text>Screen height: {screenHeight}</Text>
    </Animated.View>

    <Animated.View entering={SlideInDown.duration(1600)}>
        <Text>Orientation: {orientation}</Text>
    </Animated.View>

      <Link href="/home" push asChild>
        <Button title="Go to Home" />
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#b53df1",
    borderRadius: 20,
  },
});