import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  Image,
  ActivityIndicator,
} from "react-native";
import {
  FontAwesome,
  Feather,
  Entypo,
  MaterialIcons,
} from "@expo/vector-icons";

type BookCoverProps = {
  title: string;
  author: string;
  accent?: string;
};

function BookCover({ title, author, accent }: BookCoverProps) {
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const query = encodeURIComponent(`${title} ${author}`);

    fetch(`https://openlibrary.org/search.json?q=${query}&limit=1&fields=cover_i`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;

        const coverId = data?.docs?.[0]?.cover_i;

        if (coverId) {
          setCoverUrl(`https://covers.openlibrary.org/b/id/${coverId}-M.jpg`);
        } else {
          setError(true);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [title, author]);

  if (loading) {
    return (
      <View style={[coverStyles.wrap, { backgroundColor: accent + "18" }]}>
        <ActivityIndicator size="small" color={accent} />
      </View>
    );
  }

  if (error || !coverUrl) {
    return (
      <View style={[coverStyles.wrap, { backgroundColor: accent + "18" }]}>
        <FontAwesome name="book" size={32} color={accent} />
        <Text style={[coverStyles.fallbackText, { color: accent }]} numberOfLines={2}>
          {title}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: coverUrl }}
      style={coverStyles.image}
      resizeMode="cover"
      onError={() => setError(true)}
    />
  );
}

const coverStyles = StyleSheet.create({
  wrap: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    gap: 6,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fallbackText: {
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 13,
  },
});

export default function Homepage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", "Novel", "Fiksi", "Sejarah", "Sains"];

  const popularBooks = [
    {
      id: 1,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      category: "Novel",
      publisher: "Bentang Pustaka",
      accent: "#4f46e5",
      rating: "4.8",
    },
    {
      id: 2,
      title: "Dilan 1990",
      author: "Pidi Baiq",
      category: "Novel",
      publisher: "Pastel Books",
      accent: "#2563eb",
      rating: "4.6",
    },
    {
      id: 3,
      title: "Sang Pemimpi",
      author: "Andrea Hirata",
      category: "Novel",
      publisher: "Bentang Pustaka",
      accent: "#8b5cf6",
      rating: "4.7",
    },
    {
      id: 4,
      title: "Ronggeng Dukuh Paruk",
      author: "Ahmad Tohari",
      category: "Novel",
      publisher: "Gramedia",
      accent: "#10b981",
      rating: "4.5",
    },
  ];

  const stats = [
    {
      id: 1,
      title: "Total\nBuku",
      value: "20",
      icon: <FontAwesome name="book" size={20} color="#4f46e5" />,
      bg: "#eef2ff",
      color: "#4f46e5",
    },
    {
      id: 2,
      title: "Wish-\nlist",
      value: "3",
      icon: <FontAwesome name="heart" size={20} color="#ef4444" />,
      bg: "#fef2f2",
      color: "#ef4444",
    },
    {
      id: 3,
      title: "Sedang\nDibaca",
      value: "0",
      icon: <Feather name="pen-tool" size={20} color="#8b5cf6" />,
      bg: "#f5f3ff",
      color: "#8b5cf6",
    },
    {
      id: 4,
      title: "Di-\npinjam",
      value: "2",
      icon: <Entypo name="shopping-cart" size={20} color="#10b981" />,
      bg: "#ecfdf5",
      color: "#10b981",
    },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#3730a3" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerBlob1} />
          <View style={styles.headerBlob2} />

          <View style={styles.headerContent}>
            <View style={styles.topBar}>
              <View style={styles.logoArea}>
                <View style={styles.logoIcon}>
                  <MaterialIcons name="stars" size={20} color="#fff" />
                </View>
                <View>
                  <Text style={styles.logoTitle}>STARBOOK</Text>
                  <Text style={styles.logoSub}>Portal Buku Digital</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.avatarBtn}>
                <FontAwesome name="user-circle" size={32} color="#c7d2fe" />
              </TouchableOpacity>
            </View>

            <Text style={styles.greetTitle}>Selamat Datang 👋</Text>
            <Text style={styles.greetSub}>
              Jelajahi koleksi dan temukan bacaan favoritmu
            </Text>

            <View style={styles.searchBar}>
              <FontAwesome
                name="search"
                size={16}
                color="#6366f1"
                style={{ marginRight: 10 }}
              />
              <TextInput
                placeholder="Cari judul atau penulis..."
                placeholderTextColor="#94a3b8"
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={styles.searchInput}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Feather name="x-circle" size={17} color="#94a3b8" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        <View style={styles.statsRow}>
          {stats.map((s) => (
            <View key={s.id} style={styles.statCard}>
              <View style={[styles.statIconWrap, { backgroundColor: s.bg }]}>
                {s.icon}
              </View>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Kategori</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 10 }}
            contentContainerStyle={{ paddingRight: 4 }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setActiveCategory(cat)}
                  style={[styles.chip, isActive && styles.chipActive]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Koleksi Populer</Text>
            <TouchableOpacity style={styles.seeAllBtn}>
              <Text style={styles.seeAllText}>Lihat Semua</Text>
              <Feather name="arrow-right" size={14} color="#4f46e5" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          </View>

          <View style={styles.bookGrid}>
            {popularBooks.map((book) => (
              <TouchableOpacity
                key={book.id}
                style={styles.bookCard}
                activeOpacity={0.88}
              >
                <View style={styles.coverContainer}>
                  <BookCover
                    title={book.title}
                    author={book.author}
                    accent={book.accent}
                  />

                  <View style={styles.ratingBadge}>
                    <FontAwesome name="star" size={9} color="#f59e0b" style={{ marginRight: 3 }} />
                    <Text style={styles.ratingBadgeText}>{book.rating}</Text>
                  </View>

                  <View style={[styles.catOverlay, { backgroundColor: book.accent }]}>
                    <Text style={styles.catOverlayText}>{book.category}</Text>
                  </View>
                </View>

                <View style={styles.bookInfo}>
                  <Text style={styles.bookTitle} numberOfLines={2}>
                    {book.title}
                  </Text>
                  <Text style={styles.bookAuthor} numberOfLines={1}>
                    {book.author}
                  </Text>

                  <View style={styles.cardFooter}>
                    <Text style={styles.publisherText} numberOfLines={1}>
                      {book.publisher}
                    </Text>
                    <View style={[styles.detailDot, { backgroundColor: book.accent }]}>
                      <Feather name="arrow-right" size={11} color="#fff" />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <MaterialIcons name="stars" size={14} color="#a5b4fc" style={{ marginRight: 6 }} />
          <Text style={styles.footerText}>© 2025 STARBOOK · All rights reserved</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f1f5f9" },
  scroll: { flex: 1 },

  header: {
    backgroundColor: "#4f46e5",
    paddingBottom: 44,
    overflow: "hidden",
  },
  headerBlob1: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#6366f1",
    opacity: 0.45,
  },
  headerBlob2: {
    position: "absolute",
    bottom: -30,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#3730a3",
    opacity: 0.5,
  },
  headerContent: {
    paddingTop: Platform.OS === "android" ? 44 : 58,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  logoArea: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    marginRight: 10,
  },
  logoTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 1.8,
  },
  logoSub: {
    fontSize: 10,
    color: "#c7d2fe",
    letterSpacing: 0.4,
    marginTop: 1,
  },
  avatarBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  greetTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 5,
    letterSpacing: -0.3,
  },
  greetSub: {
    fontSize: 13,
    color: "#c7d2fe",
    marginBottom: 22,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    shadowColor: "#1e1b4b",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#1e293b",
  },

  /* ── STATS ── */
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: -22,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: "center",
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 5,
    marginRight: 10,
  },
  statIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 10,
    color: "#64748b",
    marginTop: 2,
    textAlign: "center",
    lineHeight: 14,
  },

  /* ── SECTION ── */
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    padding: 18,
    shadowColor: "#94a3b8",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4f46e5",
  },

  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748b",
  },
  chipTextActive: {
    color: "#fff",
  },

  bookGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  bookCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f1f5f9",
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 12,
  },

  coverContainer: {
    width: "100%",
    height: 160,
    backgroundColor: "#f8fafc",
    position: "relative",
    overflow: "hidden",
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  ratingBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fde68a",
  },
  catOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderTopRightRadius: 10,
  },
  catOverlayText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  bookInfo: {
    padding: 12,
  },
  bookTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
    lineHeight: 18,
    marginBottom: 2,
  },
  bookAuthor: {
    fontSize: 11,
    color: "#64748b",
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  publisherText: {
    fontSize: 10,
    color: "#94a3b8",
    flex: 1,
    marginRight: 6,
  },
  detailDot: {
    width: 24,
    height: 24,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 8,
  },
  footerText: {
    fontSize: 12,
    color: "#94a3b8",
  },
}); 