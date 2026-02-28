import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // ✅ TAMBAHKAN INI

const { height } = Dimensions.get("window");

export default function SurveyBusinessScreen() {
  const router = useRouter(); // ✅ TAMBAHKAN INI

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />

      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 30,
          paddingTop: 60,
        }}
      >
        {/* Logo */}
        <View
          style={{
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.2,
            shadowRadius: 5,
            marginBottom: 60,
          }}
        >
          <LinearGradient
            colors={["#D31027", "#800000"]}
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              source={require("@/assets/images/Group59.png")}
              style={{ width: 65, height: 65, tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>

        {/* Form */}
        <View style={{ width: "100%", alignItems: "flex-start" }}>
          <Text
            style={{
              fontSize: 22,
              color: "#666",
              marginBottom: 30,
              fontWeight: "400",
            }}
          >
            Nama bisnis kamu apa?
          </Text>

          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 15,
              paddingHorizontal: 20,
              height: 60,
              borderWidth: 1,
              borderColor: "#EAEAEA",
              justifyContent: "center",
              elevation: 4,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.1,
              shadowRadius: 5,
            }}
          >
            <TextInput
              placeholder="Nama Bisnis"
              placeholderTextColor="#CCC"
              style={{ fontSize: 18, color: "#333" }}
            />
          </View>
        </View>

        {/* Tombol */}
        <View
          style={{
            position: "absolute",
            bottom: 50,
            width: "100%",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/survey2")} 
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
              colors={["#D31027", "#B21325"]}
              style={{
                paddingVertical: 16,
                borderRadius: 20,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: "600",
                }}
              >
                Lanjut
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
