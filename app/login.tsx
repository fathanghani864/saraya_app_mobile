import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function SignInScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />

      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 30,
          paddingTop: 40,
        }}
      >
        {/* Logo */}
        <LinearGradient
          colors={["#D31027", "#63030F"]}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
            elevation: 5,
          }}
        >
          <Image
            source={require("@/assets/images/Group59.png")}
            style={{ width: 60, height: 60, tintColor: "#FFFFFF" }}
            resizeMode="contain"
          />
        </LinearGradient>

        <Text
          style={{
            fontSize: 32,
            fontWeight: "600",
            color: "#555",
            marginBottom: 30,
          }}
        >
          Sign In
        </Text>

        <View style={{ width: "100%" }}>
          <Text style={{ fontSize: 18, color: "#666", marginBottom: 20 }}>
            Masuk ke akun Anda
          </Text>

          {/* Email */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 15,
              height: 55,
              marginBottom: 20,
              borderWidth: 1,
              borderColor: "#E0E0E0",
              justifyContent: "center",
            }}
          >
            <TextInput
              placeholder="Email"
              placeholderTextColor="#AAA"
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
              borderColor: "#E0E0E0",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <TextInput
              placeholder="Password"
              placeholderTextColor="#AAA"
              secureTextEntry={!showPassword}
              style={{ flex: 1, fontSize: 16, color: "#333" }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye" : "eye-outline"}
                size={22}
                color="#999"
              />
            </TouchableOpacity>
          </View>

          {/* Remember & Forgot */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
              marginBottom: 30,
            }}
          >
            <Text style={{ color: "#777" }}>Ingat saya</Text>
            {/* <TouchableOpacity onPress={() => router.push("/forgot-password")}> */}
              <Text style={{ color: "#1E56A0", fontWeight: "600" }}>
                Lupa password?
              </Text>
            {/* </TouchableOpacity> */}
          </View>
        </View>

        {/* Button Masuk */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{ width: "100%", marginBottom: 20 }}
          onPress={() => router.replace("/welcome")}
        >
          <LinearGradient
            colors={["#D31027", "#800000"]}
            style={{
              paddingVertical: 15,
              borderRadius: 25,
              alignItems: "center",
              elevation: 5,
            }}
          >
            <Text style={{ color: "#FFF", fontSize: 18, fontWeight: "600" }}>
              Masuk
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={{ color: "#888", marginBottom: 20 }}>atau</Text>

        {/* Google */}
        <TouchableOpacity
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: 50,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            marginBottom: 15,
          }}
        >
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
            }}
            style={{ width: 24, height: 24, marginRight: 10 }}
          />
          <Text style={{ color: "#555", fontWeight: "500" }}>
            Masuk dengan Google
          </Text>
        </TouchableOpacity>

        {/* Register */}
        <View style={{ flexDirection: "row" }}>
          <Text style={{ color: "#777" }}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={{ color: "#1E56A0", fontWeight: "bold" }}>Daftar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
