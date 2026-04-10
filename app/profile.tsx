import { Link, Stack, useLocalSearchParams } from "expo-router";
import { Button, Image, Text, View } from "react-native";
import styles from "./AppStyles";

export default function Profile() {
  const { userName, userEmail, userPhoto } = useLocalSearchParams<{
    userName: string;
    userEmail: string;
    userPhoto: string;
  }>();

  return (
    <>
      <Stack.Screen options={{ title: "profile" }} />
      <View style={styles.center}>
        <Image source={{ uri: userPhoto }} style={styles.profileImage} />
        <Text style={styles.profileName}>{userName}'s Profile</Text>
        <Text style={styles.profileEmail}>{userEmail}</Text>
        <Link href="/home" push asChild>
          <Button title="Go to Home Screen" />
        </Link>
      </View>
    </>
  );
}