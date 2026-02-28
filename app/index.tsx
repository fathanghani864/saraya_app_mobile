import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Image, StyleSheet, View, Animated, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Pastikan sudah install expo-linear-gradient

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animasi fade in untuk logo
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Auto redirect setelah 3 detik
    const timer = setTimeout(() => {
      router.replace("/Halaman1");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Membuat status bar transparan agar gradasi full ke atas */}
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <LinearGradient
        // Warna gradasi dari merah terang ke merah gelap (maroon)
        colors={["#D31027", "#63030F"]}
        style={styles.gradient}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          <Image
            source={require("@/assets/images/Group59.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200, // Sesuaikan ukuran logo sesuai keinginan
    height: 200,
    // Jika logo asli Anda berwarna hitam/warna lain,
    // tintColor bisa membuatnya menjadi putih bersih seperti di gambar
    tintColor: "#FFFFFF",
  },
});
