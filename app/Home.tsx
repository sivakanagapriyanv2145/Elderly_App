import { View, Text, Button, Image } from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("Login");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#5A2D82",
      }}
    >
      <Image
        source={require("../assets/images/logo.png")}
        style={{ height: "10%", width: 250 }}
      />
    </View>
  );
}
