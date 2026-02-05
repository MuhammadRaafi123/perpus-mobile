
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
    description: 'Deskripsi buku contoh pertama'
  },
  {
    id: '2',
    title: 'Judul Buku Contoh 2',
    author: 'Pengarang 2',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+2',
    description: 'Deskripsi buku contoh kedua'
  },
  {
    id: '3',
    title: 'Judul Buku Contoh 3',
    author: 'Pengarang 3',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+3',
    description: 'Deskripsi buku contoh ketiga'
  },
  {
    id: '4',
    title: 'Judul Buku Contoh 4',
    author: 'Pengarang 4',
    cover: 'https://via.placeholder.com/150x200/FFD700/000000?text=Buku+4',
    description: 'Deskripsi buku contoh keempat'
  },
];

const featureItems: Feature[] = [
  {
    id: '1',
    icon: '📚',
    title: 'Koleksi Lengkap',
    description: 'Ribuan buku tersedia untukmu.',
    color: '#FEF3C7',
    iconColor: '#92400E'
  },
  {
    id: '2',
    icon: '⚡',
    title: 'Akses Cepat',
    description: 'Navigasi mudah dan responsif.',
    color: '#DBEAFE',
    iconColor: '#1E40AF'
  },
  {
    id: '3',
    icon: '📖',
    title: 'Pinjam Modern',
    description: 'Kelola buku hanya dengan satu sentuhan.',
    color: '#D1FAE5',
    iconColor: '#065F46'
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
      const filteredBooks = dummyBooks.filter(book =>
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
        { text: 'Pinjam', onPress: () => Alert.alert('Berhasil', `Buku "${bookTitle}" berhasil dipinjam!`) }
      ]
    );
  };

  const renderBookItem = ({ item }: { item: Book }) => (
    <View style={styles.bookCard}>
      <Image source={{ uri: item.cover }} style={styles.bookImage} resizeMode="cover" />
      <Text style={styles.bookTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.bookAuthor}>{item.author}</Text>
      <TouchableOpacity style={styles.borrowButton} onPress={() => handleBorrow(item.title)}>
        <Text style={styles.borrowButtonText}>Pinjam</Text>
      </TouchableOpacity>
    </View>
  );

  const renderFeatureItem = ({ item }: { item: Feature }) => (
    <View style={styles.featureCard}>
      <View style={[styles.featureIconContainer, { backgroundColor: item.color }]}>
        <Text style={{ color: item.iconColor, fontSize: 28, fontWeight: 'bold' }}>
          {item.icon}
        </Text>
      </View>
      <Text style={styles.featureTitle}>{item.title}</Text>
      <Text style={styles.featureDescription}>{item.description}</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#D97706" />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>📚 STARBOOK</Text>

            <View style={styles.headerButtons}>
              <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.loginButtonText}>Masuk</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                <Text style={styles.registerButtonText}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>Selamat Datang</Text>
            <Text style={styles.heroSubtitle}>
              Temukan buku favoritmu dan jelajahi dunia literasi dengan mudah.
            </Text>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Cari buku ..."
                placeholderTextColor="#6B7280"
                value={search}
                onChangeText={setSearch}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
              <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                <Text style={{ color: '#FFF', fontSize: 18, fontWeight: 'bold' }}>🔍</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📚 Koleksi Buku Populer</Text>

            {loading ? (
              <ActivityIndicator size="large" color="#D97706" style={styles.loader} />
            ) : (
              <FlatList
                data={books}
                renderItem={renderBookItem}
                keyExtractor={item => item.id}
                numColumns={2}
                scrollEnabled={false}
                columnWrapperStyle={styles.bookList}
              />
            )}
          </View>

          <View style={[styles.section, styles.featureSection]}>
            <Text style={styles.sectionTitle}>🌟 Fitur Unggulan</Text>

            <FlatList
              data={featureItems}
              renderItem={renderFeatureItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>

        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    backgroundColor: '#D97706',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  loginButton: {
    borderWidth: 1,
    borderColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  registerButtonText: {
    color: '#D97706',
    fontSize: 14,
    fontWeight: '600',
  },

  heroSection: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 40,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#92400E',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFF',
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#374151',
  },
  searchButton: {
    backgroundColor: '#D97706',
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  section: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 16,
  },

  bookList: {
    justifyContent: 'space-between',
  },
  bookCard: {
    width: (width - 40) / 2,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  bookImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  bookAuthor: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  borrowButton: {
    backgroundColor: '#D97706',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  borrowButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },

  featureSection: {
    backgroundColor: '#FFFBEB',
  },
  featureCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },

  loader: {
    marginVertical: 20,
  },
});
