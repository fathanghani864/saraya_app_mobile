import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function SignUpScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          paddingHorizontal: 30,
          paddingTop: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <LinearGradient
          colors={["#D31027", "#800000"]}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
            elevation: 8,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 5,
          }}
        >
          <Image
            source={require("@/assets/images/Group59.png")}
            style={{ width: 65, height: 65, tintColor: "#FFFFFF" }}
            resizeMode="contain"
          />
        </LinearGradient>

        <Text
          style={{
            fontSize: 34,
            fontWeight: "600",
            color: "#4A4A4A",
            marginBottom: 30,
          }}
        >
          Sign Up
        </Text>

        <View style={{ width: "100%" }}>
          <Text style={{ fontSize: 18, color: "#666", marginBottom: 20 }}>
            Daftar akun Anda
          </Text>

          {/* Nama */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 15,
              height: 55,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: "#F0F0F0",
              justifyContent: "center",
              elevation: 3,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            }}
          >
            <TextInput
              placeholder="Nama"
              placeholderTextColor="#AAA"
              style={{ fontSize: 16, color: "#333" }}
            />
          </View>

          {/* Username */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 15,
              height: 55,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: "#F0F0F0",
              justifyContent: "center",
              elevation: 3,
            }}
          >
            <TextInput
              placeholder="Username"
              placeholderTextColor="#AAA"
              style={{ fontSize: 16, color: "#333" }}
            />
          </View>

          {/* Email */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 15,
              height: 55,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: "#F0F0F0",
              justifyContent: "center",
              elevation: 3,
            }}
          >
            <TextInput
              placeholder="Email"
              placeholderTextColor="#AAA"
              keyboardType="email-address"
              style={{ fontSize: 16, color: "#333" }}
            />
          </View>

          {/* Password */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 15,
              height: 55,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: "#F0F0F0",
              flexDirection: "row",
              alignItems: "center",
              elevation: 3,
            }}
          >
            <TextInput
              placeholder="Password"
              placeholderTextColor="#AAA"
              secureTextEntry={!showPassword}
              style={{ fontSize: 16, color: "#333", flex: 1 }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye" : "eye-outline"}
                size={22}
                color="#999"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tombol Daftar */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.replace("/login")}
          style={{ width: "100%", marginTop: 10 }}
        >
          <LinearGradient
            colors={["#D31027", "#800000"]}
            style={{
              paddingVertical: 15,
              borderRadius: 30,
              alignItems: "center",
              elevation: 5,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
            }}
          >
            <Text style={{ color: "#FFF", fontSize: 18, fontWeight: "600" }}>
              Daftar
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={{ color: "#888", marginVertical: 20 }}>atau</Text>

        {/* Google */}
        <TouchableOpacity
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: 55,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#E0E0E0",
            backgroundColor: "#FFF",
            marginBottom: 20,
          }}
        >
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
            }}
            style={{ width: 24, height: 24, marginRight: 15 }}
          />
          <Text style={{ color: "#555", fontWeight: "500", fontSize: 16 }}>
            Daftar dengan Google
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={{ flexDirection: "row", marginBottom: 30 }}>
          <Text style={{ color: "#777", fontSize: 16 }}>
            Sudah punya akun?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text
              style={{ color: "#1E56A0", fontWeight: "bold", fontSize: 16 }}
            >
              Masuk
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
