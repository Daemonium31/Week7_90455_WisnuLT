import { Link, Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: "home" }} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Navigation List</Text>

        <Link href="/userList" push asChild>
          <Button title="Go to User List Page" />
        </Link>
      </View>
    </>
  );
}