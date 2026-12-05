import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const CATEGORIES = ['Todos', 'Idiomas', 'Programación', 'Diseño', 'Matemáticas'];

const SERVICES = [
  {
    id: '1',
    title: 'Conversación en inglés',
    author: 'María López',
    rating: 4.8,
    reviews: 24,
    credits: 2,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&auto=format&fit=crop&q=80',
    modality: 'En línea o presencial',
    duration: '1 hora',
    location: 'Querétaro, Qro.',
  },
  {
    id: '2',
    title: 'Clases de inglés básico',
    author: 'Ana Torres',
    rating: 4.5,
    reviews: 18,
    credits: 1,
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&auto=format&fit=crop&q=80',
    modality: 'En línea',
    duration: '1 hora',
    location: 'Remoto',
  },
  {
    id: '3',
    title: 'Inglés para negocios',
    author: 'Luis García',
    rating: 4.9,
    reviews: 12,
    credits: 3,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&auto=format&fit=crop&q=80',
    modality: 'Presencial',
    duration: '1 hora 30 min',
    location: 'Querétaro, Qro.',
  },
];

const SearchServicesScreen = ({
  onNavigateBack,
  onRequestService,
  onNavigateHome,
  onNavigateCredits,
  onNavigateProfile,
}) => {
  const [searchText, setSearchText] = useState('Inglés');
  const [selectedCategory, setSelectedCategory] = useState('Idiomas');
  const [selectedService, setSelectedService] = useState(SERVICES[0]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      {/* 1. CABECERA */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: '/assets/aistudio/tempos_header_logo_4330c842.png' }}
          style={styles.logo}
          resizeMode="contain"
        />

        <TouchableOpacity style={styles.avatarButton} onPress={onNavigateProfile}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
            }}
            style={styles.avatarImage}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. BARRA DE BÚSQUEDA */}
        <View style={styles.searchBarContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar habilidad o servicio..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* 3. CHIPS DE CATEGORÍAS */}
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    isSelected && styles.categoryChipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 4. LISTA DE TARJETAS DE RESULTADOS */}
        <View style={styles.resultsList}>
          {SERVICES.map((item) => {
            const isCardSelected = selectedService?.id === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.serviceRowCard,
                  isCardSelected && styles.serviceRowCardActive,
                ]}
                onPress={() => setSelectedService(item)}
                activeOpacity={0.9}
              >
                <Image source={{ uri: item.image }} style={styles.rowCardImage} />
                <View style={styles.rowCardInfo}>
                  <Text style={styles.rowCardTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.rowCardAuthor}>{item.author}</Text>
                  <View style={styles.rowCardFooter}>
                    <Text style={styles.rowCardRating}>★ {item.rating}</Text>
                    <Text style={styles.rowCardReviews}>({item.reviews})</Text>
                  </View>
                </View>

                <View style={styles.rowCardRight}>
                  <Text style={styles.heartIcon}>🤍</Text>
                  <View style={styles.rowCardCreditsBadge}>
                    <Text style={styles.rowCardCreditsText}>
                      {item.credits} crédito{item.credits > 1 ? 's' : ''}/hora
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 5. TARJETA FLOTANTE / HOJA DE DETALLE INFERIOR */}
        {selectedService && (
          <View style={styles.detailSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{selectedService.title}</Text>
              <Text style={styles.sheetHeart}>❤️</Text>
            </View>

            <View style={styles.sheetAuthorRow}>
              <Image
                source={{ uri: selectedService.image }}
                style={styles.sheetAuthorAvatar}
              />
              <Text style={styles.sheetAuthorName}>{selectedService.author}</Text>
              <Text style={styles.sheetAuthorRating}>
                ★ {selectedService.rating} ({selectedService.reviews} calificaciones)
              </Text>
            </View>

            <View style={styles.sheetMetadataCol}>
              <View style={styles.sheetMetaItem}>
                <Text style={styles.sheetMetaLabel}>Modalidad:</Text>
                <Text style={styles.sheetMetaValue}>{selectedService.modality}</Text>
              </View>
              <View style={styles.sheetMetaItem}>
                <Text style={styles.sheetMetaLabel}>Duración:</Text>
                <Text style={styles.sheetMetaValue}>{selectedService.duration}</Text>
              </View>
              <View style={styles.sheetMetaItem}>
                <Text style={styles.sheetMetaLabel}>Ubicación:</Text>
                <Text style={styles.sheetMetaValue}>{selectedService.location}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.sheetSubmitButton}
              onPress={() => onRequestService && onRequestService(selectedService)}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#0284C7', '#0EA5E9', '#EA580C']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.sheetGradient}
              >
                <Text style={styles.sheetSubmitText}>Solicitar servicio</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchServicesScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 12 : 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#0284C7',
    fontWeight: '300',
  },
  logo: {
    width: 120,
    height: 26,
  },
  avatarButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    backgroundColor: '#F8FAFC',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  categoriesScroll: {
    gap: 8,
    marginBottom: 16,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
  },
  categoryChipActive: {
    backgroundColor: '#0284C7',
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  resultsList: {
    gap: 12,
    marginBottom: 20,
  },
  serviceRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
  },
  serviceRowCardActive: {
    borderColor: '#0284C7',
    backgroundColor: '#F0F9FF',
  },
  rowCardImage: {
    width: 58,
    height: 58,
    borderRadius: 10,
    marginRight: 10,
  },
  rowCardInfo: {
    flex: 1,
  },
  rowCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  rowCardAuthor: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  rowCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowCardRating: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
  },
  rowCardReviews: {
    fontSize: 10,
    color: '#94A3B8',
  },
  rowCardRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 54,
  },
  heartIcon: {
    fontSize: 13,
  },
  rowCardCreditsBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  rowCardCreditsText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
  },
  detailSheet: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.2,
    borderColor: '#BAE6FD',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sheetTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  sheetHeart: {
    fontSize: 16,
  },
  sheetAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  sheetAuthorAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  sheetAuthorName: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },
  sheetAuthorRating: {
    fontSize: 11,
    color: '#D97706',
  },
  sheetMetadataCol: {
    gap: 4,
    marginBottom: 14,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  sheetMetaItem: {
    flexDirection: 'row',
    gap: 8,
  },
  sheetMetaLabel: {
    fontSize: 11.5,
    color: '#64748B',
    width: 75,
  },
  sheetMetaValue: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  sheetSubmitButton: {
    borderRadius: 22,
  },
  sheetGradient: {
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubmitText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
