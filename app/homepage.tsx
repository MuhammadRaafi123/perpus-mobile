import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  FontAwesome,
  Feather,
  MaterialCommunityIcons,
  Entypo,
  MaterialIcons,
} from "@expo/vector-icons";

export default function Homepage() {
  const [searchQuery, setSearchQuery] = useState("");

  const popularBooks = [
    { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata", category: "Novel", publisher: "Bentang Pustaka" },
    { id: 2, title: "Dilan 1990", author: "Pidi Baiq", category: "Novel", publisher: "Pastel Books" },
    { id: 3, title: "Sang Pemimpi", author: "Andrea Hirata", category: "Novel", publisher: "Bentang Pustaka" },
    { id: 4, title: "Ronggeng Dukuh Paruk", author: "Ahmad Tohari", category: "Novel", publisher: "Gramedia" },
  ];

  const stats = [
    { id: 1, title: "Total Buku", value: "20", icon: <FontAwesome name="book" size={28} color="#4f46e5" /> },
    { id: 2, title: "Wishlist", value: "3", icon: <FontAwesome name="heart" size={28} color="#ef4444" /> },
    { id: 3, title: "Aktif", value: "0", icon: <Feather name="pen-tool" size={28} color="#8b5cf6" /> },
    { id: 4, title: "Dipinjam", value: "2", icon: <Entypo name="shopping-cart" size={28} color="#10b981" /> },
  ];

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <View style={styles.row}>
          <View style={styles.iconBox}>
            <MaterialIcons name="stars" size={32} color="#fff" />
          </View>

          <View>
            <Text style={styles.headerTitle}>STARBOOK</Text>
            <Text style={styles.headerSubtitle}>Portal Buku Digital</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Selamat Datang 👋</Text>
        <Text style={styles.desc}>
          Jelajahi koleksi buku dan temukan bacaan favoritmu.
        </Text>

        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <View key={item.id} style={styles.statBox}>
              <View>{item.icon}</View>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.searchLabel}>Cari buku atau penulis…</Text>
        <View style={styles.searchBox}>
          <FontAwesome name="search" size={20} color="#666" style={{ marginRight: 10 }} />
          <TextInput
            placeholder="Masukkan judul atau penulis"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{ flex: 1, fontSize: 15 }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>Koleksi Populer</Text>
          <TouchableOpacity style={styles.seeAllBtn}>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
            <Feather name="arrow-right" size={16} color="#2563eb" />
          </TouchableOpacity>
        </View>

        <View style={styles.bookGrid}>
          {popularBooks.map((book) => (
            <View key={book.id} style={styles.bookCard}>
              
              <View style={styles.bookHeader}>
                <View style={styles.bookIcon}>
                  <FontAwesome name="book" size={22} color="#fff" />
                </View>
                <Text style={styles.category}>{book.category}</Text>
              </View>

              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookAuthor}>{book.author}</Text>

              <View style={styles.rowBetween}>
                <Text style={styles.publisher}>{book.publisher}</Text>
                <TouchableOpacity>
                  <Text style={styles.detailLink}>Detail</Text>
                </TouchableOpacity>
              </View>

            </View>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>© 2025 STARBOOK • All rights reserved.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f4f6" },

  header: {
    backgroundColor: "#4f46e5",
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },

  row: { flexDirection: "row", alignItems: "center" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },

  iconBox: {
    backgroundColor: "#6366f1",
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
    elevation: 4,
  },

  headerTitle: { fontSize: 26, fontWeight: "bold", color: "white" },
  headerSubtitle: { fontSize: 13, color: "#e5e7eb", marginTop: 2 },

  section: {
    backgroundColor: "white",
    margin: 15,
    padding: 18,
    borderRadius: 16,
    elevation: 4,
  },

  title: { fontSize: 20, fontWeight: "bold", marginBottom: 6, color: "#1f2937" },
  desc: { color: "#555", marginBottom: 15, fontSize: 14 },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statBox: {
    width: "23%",
    backgroundColor: "#eef2ff",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
    elevation: 2,
  },

  statValue: { fontSize: 20, fontWeight: "bold", marginTop: 6, color: "#1e3a8a" },
  statTitle: { fontSize: 12, color: "#555", marginTop: 2 },

  searchLabel: { fontWeight: "600", marginBottom: 8, fontSize: 14 },
  searchBox: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },

  bookGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },

  bookCard: {
    width: "48%",
    backgroundColor: "#f8fafc",
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,
    elevation: 3,
  },

  bookHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bookIcon: {
    backgroundColor: "#4f46e5",
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },

  category: {
    backgroundColor: "#dbeafe",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    fontSize: 12,
    color: "#1d4ed8",
  },

  bookTitle: { fontSize: 16, fontWeight: "bold", marginTop: 12, color: "#1f2937" },
  bookAuthor: { color: "#666", marginTop: 3, marginBottom: 8 },

  publisher: { fontSize: 12, color: "#999" },
  detailLink: { color: "#2563eb", fontWeight: "600", fontSize: 12 },

  seeAllBtn: { flexDirection: "row", alignItems: "center" },
  seeAllText: { color: "#2563eb", marginRight: 4, fontWeight: "600" },

  footer: {
    textAlign: "center",
    padding: 20,
    color: "#aaa",
    fontSize: 13,
  },
});
