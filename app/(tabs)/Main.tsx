import React from "react";
import { View, Image, ScrollView } from "react-native";
import { Text, Button } from "react-native-paper";

export default function Main() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 16,
      }}
    >
      {/* Greeting */}
      <Text
        style={{
          fontWeight: "600",
          fontSize: 20,
          marginTop: 20,
          marginBottom: 20,
        }}
      >
        📍Hello Sivakanagapriyan
      </Text>

    </ScrollView>
  )
}


