export const unstable_settings = {
  headerShown: false,
};

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  description: string;
}

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  iconColor: string;
}

const dummyBooks: Book[] = [
  {
    id: '1',
    title: 'Judul Buku Contoh 1',
    author: 'Pengarang 1',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+1',
    description: 'Deskripsi buku contoh pertama',
  },
  {
    id: '2',
    title: 'Judul Buku Contoh 2',
    author: 'Pengarang 2',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+2',
    description: 'Deskripsi buku contoh kedua',
  },
  {
    id: '3',
    title: 'Judul Buku Contoh 3',
    author: 'Pengarang 3',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+3',
    description: 'Deskripsi buku contoh ketiga',
  },
  {
    id: '4',
    title: 'Judul Buku Contoh 4',
    author: 'Pengarang 4',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+4',
    description: 'Deskripsi buku contoh keempat',
  },
];

const featureItems: Feature[] = [
  {
    id: '1',
    icon: '📚',
    title: 'Koleksi Lengkap',
    description: 'Ribuan buku tersedia untukmu.',
    color: '#FEF3C7',
    iconColor: '#92400E',
  },
  {
    id: '2',
    icon: '⚡',
    title: 'Akses Cepat',
    description: 'Navigasi mudah dan responsif.',
    color: '#DBEAFE',
    iconColor: '#1E40AF',
  },
  {
    id: '3',
    icon: '📖',
    title: 'Pinjam Modern',
    description: 'Kelola buku hanya dengan satu sentuhan.',
    color: '#D1FAE5',
    iconColor: '#065F46',
  },
];

export default function LandingPageMobile() {
  const [search, setSearch] = useState('');
  const [books, setBooks] = useState<Book[]>(dummyBooks);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setBooks(dummyBooks);
      setLoading(false);
    }, 500);
  }, []);

  const handleSearch = () => {
    if (search.trim() === '') {
      setBooks(dummyBooks);
    } else {
      const filteredBooks = dummyBooks.filter(
        (book) =>
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.toLowerCase().includes(search.toLowerCase())
      );
      setBooks(filteredBooks);
    }
  };

  const handleRegister = () => router.push('/register');
  const handleLogin = () => router.push('/login');

  const handleBorrow = (bookTitle: string) => {
    Alert.alert(
      'Konfirmasi',
      `Apakah Anda ingin meminjam buku "${bookTitle}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Pinjam',
          onPress: () =>
            Alert.alert('Berhasil', `Buku "${bookTitle}" berhasil dipinjam!`),
        },
      ]
    );
  };

  const renderBookItem = ({ item, index }: { item: Book; index: number }) => (
    <View style={[styles.bookCard, index % 2 === 0 && { marginRight: 12 }]}>
      <View style={styles.bookImageWrap}>
        <Image
          source={{ uri: item.cover }}
          style={styles.bookImage}
          resizeMode="cover"
        />
        <View style={styles.bookBadge}>
          <Text style={styles.bookBadgeText}>Baru</Text>
        </View>
      </View>
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
        <TouchableOpacity
          style={styles.borrowButton}
          onPress={() => handleBorrow(item.title)}
          activeOpacity={0.85}
        >
          <Text style={styles.borrowButtonText}>Pinjam Sekarang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderFeatureItem = ({ item }: { item: Feature }) => (
    <View style={styles.featureCard}>
      <View style={[styles.featureIconWrap, { backgroundColor: item.color }]}>
        <Text style={styles.featureIcon}>{item.icon}</Text>
      </View>
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{item.title}</Text>
        <Text style={styles.featureDescription}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#B45309" />

        <View style={styles.header}>
          <View style={styles.headerBlob} />
          <View style={styles.headerContent}>
            <View style={styles.logoRow}>
              <View style={styles.logoIconBox}>
                <Text style={{ fontSize: 18 }}>📚</Text>
              </View>
              <View>
                <Text style={styles.headerTitle}>STARBOOK</Text>
                <Text style={styles.headerSub}>Portal Buku Digital</Text>
              </View>
            </View>

            <View style={styles.headerButtons}>
              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                activeOpacity={0.85}
              >
                <Text style={styles.loginButtonText}>Masuk</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.registerButton}
                onPress={handleRegister}
                activeOpacity={0.85}
              >
                <Text style={styles.registerButtonText}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.heroSection}>
            <View style={styles.heroBlobTR} />
            <View style={styles.heroBlobBL} />

            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>🌟 Perpustakaan Digital #1</Text>
            </View>

            <Text style={styles.heroTitle}>Jelajahi Dunia{'\n'}Literasi Digital</Text>
            <Text style={styles.heroSubtitle}>
              Temukan ribuan buku favoritmu dan nikmati pengalaman membaca yang menyenangkan.
            </Text>

            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Cari judul atau pengarang..."
                placeholderTextColor="#A16207"
                value={search}
                onChangeText={setSearch}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
              <TouchableOpacity
                style={styles.searchBtn}
                onPress={handleSearch}
                activeOpacity={0.85}
              >
                <Text style={styles.searchBtnText}>Cari</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>2.4K+</Text>
                <Text style={styles.statLabel}>Koleksi Buku</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>1.2K+</Text>
                <Text style={styles.statLabel}>Pengguna Aktif</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>500+</Text>
                <Text style={styles.statLabel}>Dipinjam/Bulan</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionEyebrow}>Pilihan Editor</Text>
                <Text style={styles.sectionTitle}>Koleksi Populer</Text>
              </View>
              <TouchableOpacity style={styles.seeAllBtn}>
                <Text style={styles.seeAllText}>Lihat Semua →</Text>
              </TouchableOpacity>
            </View>

            {loading ? (
              <ActivityIndicator
                size="large"
                color="#D97706"
                style={styles.loader}
              />
            ) : (
              <FlatList
                data={books}
                renderItem={renderBookItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                scrollEnabled={false}
                columnWrapperStyle={styles.bookRow}
              />
            )}
          </View>

          <View style={styles.featureSection}>
            <View style={styles.featureSectionHeader}>
              <Text style={styles.sectionEyebrow}>Kenapa Memilih Kami?</Text>
              <Text style={styles.sectionTitle}>Fitur Unggulan</Text>
            </View>

            <FlatList
              data={featureItems}
              renderItem={renderFeatureItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>

          <View style={styles.ctaBanner}>
            <View style={styles.ctaBlob} />
            <Text style={styles.ctaTitle}>Mulai Membaca Hari Ini!</Text>
            <Text style={styles.ctaDesc}>
              Daftar gratis dan akses ribuan koleksi buku sekarang.
            </Text>
            <TouchableOpacity
              style={styles.ctaBtn}
              onPress={handleRegister}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaBtnText}>Daftar Gratis →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerLogo}>📚 STARBOOK</Text>
            <Text style={styles.footerText}>© 2025 STARBOOK · All rights reserved</Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEB',
  },

  header: {
    backgroundColor: '#D97706',
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#92400E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  headerBlob: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#B45309',
    opacity: 0.5,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 1.5,
  },
  headerSub: {
    fontSize: 10,
    color: '#FDE68A',
    letterSpacing: 0.3,
    marginTop: 1,
  },
  headerButtons: {
    flexDirection: 'row',
  },
  loginButton: {
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    marginRight: 8,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  registerButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    elevation: 2,
  },
  registerButtonText: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: '700',
  },

  heroSection: {
    backgroundColor: '#D97706',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 48,
    overflow: 'hidden',
  },
  heroBlobTR: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#F59E0B',
    opacity: 0.35,
  },
  heroBlobBL: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#92400E',
    opacity: 0.3,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FEF3C7',
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFF',
    lineHeight: 38,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#FDE68A',
    lineHeight: 22,
    marginBottom: 24,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 28,
    elevation: 8,
    shadowColor: '#92400E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
    paddingVertical: 12,
  },
  searchBtn: {
    backgroundColor: '#D97706',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  searchBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 10,
    color: '#FDE68A',
    marginTop: 2,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 4,
  },

  section: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 24,
    padding: 18,
    elevation: 5,
    shadowColor: '#92400E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  featureSectionHeader: {
    marginBottom: 16,
  },
  sectionEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: -0.3,
  },
  seeAllBtn: {
    paddingVertical: 4,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D97706',
  },

  bookRow: {
    justifyContent: 'flex-start',
  },
  bookCard: {
    width: (width - 56) / 2,
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FEF3C7',
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  bookImageWrap: {
    position: 'relative',
  },
  bookImage: {
    width: '100%',
    height: 130,
  },
  bookBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#D97706',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  bookBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  bookInfo: {
    padding: 10,
  },
  bookTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    lineHeight: 18,
    marginBottom: 2,
  },
  bookAuthor: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 10,
  },
  borrowButton: {
    backgroundColor: '#D97706',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 1,
  },
  borrowButtonText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  featureSection: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#92400E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FEF3C7',
    elevation: 1,
  },
  featureIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  featureIcon: {
    fontSize: 26,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },

  ctaBanner: {
    backgroundColor: '#92400E',
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  ctaBlob: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#D97706',
    opacity: 0.3,
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  ctaDesc: {
    fontSize: 13,
    color: '#FDE68A',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  ctaBtn: {
    backgroundColor: '#FFF',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 14,
    elevation: 3,
  },
  ctaBtnText: {
    color: '#D97706',
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  footerLogo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#D97706',
    letterSpacing: 1,
    marginBottom: 4,
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  loader: {
    marginVertical: 24,
  },
});