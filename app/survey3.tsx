import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // ✅ BENAR

export default function SurveyChallengeScreen() {
  const router = useRouter(); // ✅ buat router

  const [pilihan, setPilihan] = useState("");

  const daftarTantangan = [
    "Manajemen Keuangan",
    "Pemasaran",
    "Operasional",
    "Modal Usaha",
    "Lainnya",
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />

      <View style={{ flex: 1, paddingHorizontal: 30, paddingTop: 60 }}>
        {/* Logo */}
        <View style={{ alignSelf: "center", marginBottom: 50 }}>
          <LinearGradient
            colors={["#D31027", "#800000"]}
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
              elevation: 5,
            }}
          >
            <Image
              source={require("@/assets/images/Group59.png")}
              style={{ width: 60, height: 60, tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>

        {/* Pertanyaan */}
        <Text style={{ fontSize: 18, color: "#666", marginBottom: 30 }}>
          Apa tantangan terbesar yang Anda hadapi saat ini dalam membangun
          bisnis?
        </Text>

        {/* Opsi */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {daftarTantangan.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setPilihan(item)}
              activeOpacity={0.8}
              style={{
                width: "100%",
                backgroundColor: pilihan === item ? "#D31027" : "#FFFFFF",
                borderRadius: 15,
                height: 55,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 15,
                borderWidth: 1,
                borderColor: "#EEE",
                elevation: 3,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: pilihan === item ? "#FFFFFF" : "#666",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tombol Lanjut */}
        <View style={{ paddingVertical: 20 }}>
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={!pilihan} // ✅ pakai pilihan
            onPress={() => router.push("/survey4")}
            style={{
              opacity: pilihan ? 1 : 0.5, // efek disable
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
              <Text
                style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}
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
