import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  FlatList,
  Dimensions,
  Alert,
  ListRenderItem,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router, useRouter } from "expo-router";

const { width } = Dimensions.get("window");

interface Topik {
  id: string;
  title: string;
  image: any; // Properti untuk menampung file gambar
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [pilihan, setPilihan] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Tambahkan path gambar Anda di sini
const topikData: Topik[] = [
  {
    id: "1",
    title: "Kelola Keuangan",
    image: require("../assets/images/undraw_books_re_8gea 1.png"), // Perhatikan spasi
  },
  {
    id: "2",
    title: "Akses Modal",
    image: require("../assets/images/undraw_pitching_re_fpgk 1.png"), // Tambah spasi
  },
  {
    id: "3",
    title: "Investasi",
    image: require("../assets/images/undraw_investment_re_rpk5 1.png"), // Tambah spasi
  },
  {
    id: "4",
    title: "Tabungan",
    image: require("../assets/images/undraw_vault_re_s4my 1.png"), // Tambah spasi
  },
  {
    id: "5",
    title: "Kelola Arus Kas",
    image: require("../assets/images/undraw_receipt_re_fre3 (1) 1.png"), // Format dengan tanda kurung
  },
  {
    id: "6",
    title: "Perencanaan Pajak",
    image: require("../assets/images/undraw_predictive_analytics_re_wxt8 1.png"), // Nama file terpotong
  },
  {
    id: "7",
    title: "Asuransi Bisnis",
    image: require("../assets/images/undraw_security_on_re_e491 1.png"), // Tambah spasi
  },
  {
    id: "8",
    title: "Menyusun Anggaran",
    image: require("../assets/images/undraw_growth_chart_r99m 1.png"), // Tambah spasi
  },
  {
    id: "9",
    title: "Perencanaan Ekspansi",
    image: require("../assets/images/undraw_progress_data_re_rv4p 1.png"), // Tambah spasi
  },
  {
    id: "10",
    title: "Pemasaran Konten",
    image: require("../assets/images/undraw_mobile_marketing_re_p77p 2.png"), // Nama file terpotong
  },
  {
    id: "11",
    title: "Strategi KOL",
    image: require("../assets/images/undraw_social_media_re_sulg 1.png"), // Tambah spasi
  },
  {
    id: "12",
    title: "Pemasaran Digital",
    image: require("../assets/images/undraw_marketing_re_7f1g 2.png"), // Ini mungkin tidak ada di folder
  },
];

  const handlePilih = (id: string): void => {
    if (pilihan.includes(id)) {
      setPilihan(pilihan.filter((item) => item !== id));
    } else if (pilihan.length < 3) {
      setPilihan([...pilihan, id]);
    } else {
      Alert.alert("Info", "Anda hanya dapat memilih maksimal 3 topik");
    }
  };

  if (showSplash) {
    return (
      <View style={{ flex: 1 }}>
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />
        <LinearGradient
          colors={["#BD1622", "#63030F"]}
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Image
            source={require("@/assets/images/Group59.png")}
            style={{ width: 120, height: 120, tintColor: "white" }}
            resizeMode="contain"
          />
        </LinearGradient>
      </View>
    );
  }

  const renderItem: ListRenderItem<Topik> = ({ item }) => {
    const isSelected = pilihan.includes(item.id);

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePilih(item.id)}
        style={{
          width: (width - 60) / 2,
          height: 140, // Tinggi ditambah sedikit agar gambar & teks muat
          margin: 5,
          borderRadius: 20,
          elevation: isSelected ? 12 : 3,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: isSelected ? 6 : 2 },
          shadowOpacity: isSelected ? 0.3 : 0.1,
          shadowRadius: isSelected ? 8 : 4,
        }}
      >
        <LinearGradient
          colors={isSelected ? ["#A91D26", "#63030F"] : ["#FFFFFF", "#F9F9F9"]}
          style={{
            flex: 1,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
          }}
        >
          {/* FOTO DI TEMPAT OPSI */}
          <Image
            source={item.image}
            style={{
              width: 70, // Ukuran disesuaikan dengan foto
              height: 70,
              marginBottom: 8,
            }}
            resizeMode="contain"
          />

          <Text
            style={{
              color: isSelected ? "#FFFFFF" : "#333",
              fontSize: 12,
              fontWeight: isSelected ? "700" : "600",
              textAlign: "center",
            }}
          >
            {item.title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 40 }}>
        <Text
          style={{
            fontSize: 18,
            color: "#333",
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          Apa jenis topik edukasi yang paling Anda butuhkan?
        </Text>

        <Text style={{ textAlign: "center", marginTop: 10, color: "#666" }}>
          Pilih{" "}
          <Text style={{ color: "#A91D26", fontWeight: "bold" }}>
            {pilihan.length}/3
          </Text>
        </Text>

        <FlatList
          data={topikData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
          showsVerticalScrollIndicator={false}
        />

        <View style={{ position: "absolute", bottom: 30, left: 30, right: 30 }}>
          <TouchableOpacity
            disabled={pilihan.length === 0}
            style={{ opacity: pilihan.length > 0 ? 1 : 0.5 }}
            onPress={() => router.push("/survey5")} 
          >
            <LinearGradient
              colors={["#D31027", "#800000"]}
              style={{
                paddingVertical: 16,
                borderRadius: 30,
                alignItems: "center",
              }}
            >
              <Text
                style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}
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
