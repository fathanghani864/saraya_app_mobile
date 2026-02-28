import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function GetStartedScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* ====== BAGIAN ATAS ====== */}
      <View
        style={{
          height: height * 0.5,
          width: "100%",
          backgroundColor: "#FFFFFF",
        }}
      >
        <LinearGradient
          colors={["#4a0000", "#D31027"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: "140%",
            height: 400,
            borderBottomLeftRadius: width * 1.5,
            position: "absolute",
            top: 0,
            left: "-20%",
          }}
        />

        {/* Logo */}
        <View
          style={{
            position: "absolute",
            bottom: 30,
            alignSelf: "center",
            elevation: 15,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.5,
            shadowRadius: 10,
            borderRadius: 65,
          }}
        >
          <LinearGradient
            colors={["#D31027", "#63030F"]}
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 4,
              borderColor: "#FFFFFF",
            }}
          >
            <Image
              source={require("@/assets/images/Group59.png")}
              style={{ width: 80, height: 80, tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>
      </View>

      {/* ====== BAGIAN BAWAH ====== */}
      <SafeAreaView
        style={{
          flex: 1,
          marginTop: 80,
          alignItems: "center",
        }}
      >
        <View
          style={{
            alignItems: "center",
            paddingHorizontal: 40,
            width: "100%",
          }}
        >
          <Text
            style={{
              fontSize: 42,
              fontWeight: "300",
              color: "#000",
              letterSpacing: 4,
              marginBottom: 20,
              textAlign: "center",
            }}
          >
            SARAYA
          </Text>

          <Text
            style={{
              fontSize: 18,
              textAlign: "center",
              color: "#333",
              lineHeight: 28,
              marginBottom: 60,
            }}
          >
            Master Finance, Earn Rewards,{"\n"}Grow Faster!
          </Text>

          {/* BUTTON FIX */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.replace("/register")}
            style={{
              width: "100%",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 0.3,
              shadowRadius: 5,
              elevation: 8,
            }}
          >
            <LinearGradient
              colors={["#D31027", "#7a0512"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingVertical: 16,
                borderRadius: 30,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "700",
                }}
              >
                Mulai Sekarang!
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}
