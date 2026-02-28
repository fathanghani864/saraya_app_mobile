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
import { useRouter } from "expo-router";

export default function SurveyCategoryScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    "Makanan/Minuman",
    "Pakaian",
    "Kerajinan",
    "Retail",
    "Jasa",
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
              elevation: 10,
            }}
          >
            <Image
              source={require("@/assets/images/Group59.png")}
              style={{ width: 60, height: 60, tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>

        <Text style={{ fontSize: 20, color: "#666", marginBottom: 30 }}>
          Bisnis kamu di bidang apa?
        </Text>

        {/* List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {categories.map((item, index) => {
            const isSelected = selectedCategory === item;

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(item)}
                style={{
                  width: "100%",
                  backgroundColor: isSelected ? "#D31027" : "#FFFFFF",
                  borderRadius: 15,
                  height: 55,
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 15,
                  borderWidth: isSelected ? 0 : 1,
                  borderColor: "#E0E0E0",
                  elevation: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    color: isSelected ? "#FFFFFF" : "#666",
                    fontWeight: isSelected ? "600" : "400",
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!selectedCategory}
          onPress={() => router.push("/survey3")} 
          style={{
            position: "absolute",
            bottom: 40,
            left: 30,
            right: 30,
            opacity: selectedCategory ? 1 : 0.5,
          }}
        >
          <LinearGradient
            colors={["#D31027", "#B21325"]}
            style={{
              paddingVertical: 16,
              borderRadius: 20,
              alignItems: "center",
              elevation: 8,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
              Lanjut
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
