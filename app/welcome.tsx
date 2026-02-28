import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 40,
        }}
      >
        {/* Logo */}
        <View
          style={{
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            marginBottom: 20,
          }}
        >
          <LinearGradient
            colors={["#D31027", "#63030F"]}
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              source={require("@/assets/images/Group59.png")}
              style={{ width: 75, height: 75, tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>

        {/* Brand */}
        <Text
          style={{
            fontSize: 36,
            fontWeight: "300",
            color: "#000",
            letterSpacing: 2,
            marginBottom: 80,
          }}
        >
          SARAYA
        </Text>

        {/* Welcome Text */}
        <Text
          style={{
            fontSize: 26,
            fontWeight: "600",
            textAlign: "center",
            color: "#000",
            lineHeight: 34,
            marginBottom: 25,
          }}
        >
          Selamat datang di Saraya, Gloria
        </Text>

        {/* Description */}
        <Text
          style={{
            fontSize: 16,
            textAlign: "center",
            color: "#777",
            lineHeight: 24,
            marginBottom: 50,
            paddingHorizontal: 10,
          }}
        >
          Mari kita mulai untuk mempersiapkan konten pilihan sesuai dengan
          kebutuhan kamu!
        </Text>

        {/* Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push("/survey")}
          style={{
            width: "100%",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            elevation: 8,
          }}
        >
          <LinearGradient
            colors={["#D31027", "#800000"]}
            style={{
              paddingVertical: 16,
              borderRadius: 20,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
              Mulai Sekarang!
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
