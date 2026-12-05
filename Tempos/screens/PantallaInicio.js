import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const HomeScreen = ({
  onNavigateSearch,
  onNavigateCredits,
  onNavigateProfile,
  onNavigateAddSkill,
  onOpenService,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. CABECERA: MENÚ HAMBURGUESA, LOGO TEMPOS Y AVATAR */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.hamburgerIcon}>☰</Text>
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

        {/* 2. SALUDO PERSONALIZADO */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingTitle}>¡Hola, Daniela!</Text>
          <Text style={styles.greetingSubtitle}>Qué bueno verte de nuevo</Text>
        </View>

        {/* 3. TARJETA DESTACADA DE SALDO DE CRÉDITOS */}
        <TouchableOpacity
          style={styles.creditsCard}
          onPress={onNavigateCredits}
          activeOpacity={0.9}
        >
          <View style={styles.creditsCardLeft}>
            <View style={styles.coinCircle}>
              <Text style={styles.coinIcon}>🪙</Text>
            </View>
            <View>
              <Text style={styles.creditsCardTag}>MIS CRÉDITOS</Text>
              <View style={styles.creditsCountRow}>
                <Text style={styles.creditsNumber}>5</Text>
                <Text style={styles.creditsLabel}>créditos disponibles</Text>
              </View>
            </View>
          </View>

          <View style={styles.creditsArrowButton}>
            <Text style={styles.creditsArrowIcon}>›</Text>
          </View>
        </TouchableOpacity>

        {/* 4. BOTONES DE ACCESO RÁPIDO (4 ICONOS CIRCULARES) */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onNavigateSearch}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionCircle, styles.circleBlue]}>
              <Text style={styles.quickActionIcon}>🔍</Text>
            </View>
            <Text style={styles.quickActionLabel}>Buscar servicio</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onNavigateAddSkill}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionCircle, styles.circleSky]}>
              <Text style={styles.quickActionIcon}>💼</Text>
            </View>
            <Text style={styles.quickActionLabel}>Mis servicios</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onNavigateCredits}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionCircle, styles.circleTeal]}>
              <Text style={styles.quickActionIcon}>⏱️</Text>
            </View>
            <Text style={styles.quickActionLabel}>Historial</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionItem}
            onPress={onNavigateProfile}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionCircle, styles.circleRed]}>
              <Text style={styles.quickActionIcon}>❤️</Text>
            </View>
            <Text style={styles.quickActionLabel}>Favoritos</Text>
          </TouchableOpacity>
        </View>

        {/* 5. SECCIÓN SERVICIOS RECOMENDADOS */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Servicios recomendados</Text>
          <TouchableOpacity onPress={onNavigateSearch}>
            <Text style={styles.sectionLink}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {/* CARRUSEL HORIZONTAL DE TARJETAS */}
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalCardsScroll}
        >
          {/* Tarjeta 1: Conversación en inglés */}
          <TouchableOpacity
            style={styles.serviceCard}
            onPress={() => onOpenService && onOpenService('conversacion-ingles')}
            activeOpacity={0.9}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&auto=format&fit=crop&q=80',
              }}
              style={styles.serviceImage}
            />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle} numberOfLines={1}>
                Conversación en inglés
              </Text>
              <Text style={styles.serviceAuthor}>María López</Text>
              <View style={styles.serviceFooter}>
                <View style={styles.ratingBox}>
                  <Text style={styles.starIcon}>★</Text>
                  <Text style={styles.ratingNumber}>4.8</Text>
                </View>
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>2 créditos/hora</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>

          {/* Tarjeta 2: Clases de matemáticas */}
          <TouchableOpacity
            style={styles.serviceCard}
            onPress={() => onOpenService && onOpenService('matematicas')}
            activeOpacity={0.9}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&auto=format&fit=crop&q=80',
              }}
              style={styles.serviceImage}
            />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle} numberOfLines={1}>
                Clases de matemáticas
              </Text>
              <Text style={styles.serviceAuthor}>Carlos Ruiz</Text>
              <View style={styles.serviceFooter}>
                <View style={styles.ratingBox}>
                  <Text style={styles.starIcon}>★</Text>
                  <Text style={styles.ratingNumber}>4.6</Text>
                </View>
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>1 crédito/h</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </ScrollView>

      {/* 6. BARRA DE NAVEGACIÓN INFERIOR (4 PESTAÑAS) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.8}>
          <Text style={[styles.tabIcon, styles.tabIconActive]}>🏠</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateSearch}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🔍</Text>
          <Text style={styles.tabLabel}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateCredits}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🪙</Text>
          <Text style={styles.tabLabel}>Créditos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateProfile}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    // PROTECCIÓN ANDROID: Evita que notch o barra de estado tapen el header
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 12 : 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    marginBottom: 14,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hamburgerIcon: {
    fontSize: 22,
    color: '#0F172A',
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
  greetingSection: {
    marginBottom: 16,
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  greetingSubtitle: {
    fontSize: 13,
    color: '#64748B',
  },
  creditsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.2,
    borderColor: '#BAE6FD',
    marginBottom: 20,
  },
  creditsCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  coinCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinIcon: {
    fontSize: 22,
  },
  creditsCardTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
    letterSpacing: 0.5,
  },
  creditsCountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  creditsNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  creditsLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  creditsArrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  creditsArrowIcon: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: -2,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  quickActionItem: {
    alignItems: 'center',
    width: 72,
  },
  quickActionCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  circleBlue: {
    backgroundColor: '#E0F2FE',
  },
  circleSky: {
    backgroundColor: '#E0F2FE',
  },
  circleTeal: {
    backgroundColor: '#E0F2FE',
  },
  circleRed: {
    backgroundColor: '#FEE2E2',
  },
  quickActionIcon: {
    fontSize: 20,
  },
  quickActionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
    lineHeight: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
  },
  horizontalCardsScroll: {
    gap: 14,
    paddingRight: 20,
  },
  serviceCard: {
    width: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  serviceImage: {
    width: '100%',
    height: 110,
    backgroundColor: '#E2E8F0',
  },
  serviceInfo: {
    padding: 10,
  },
  serviceTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  serviceAuthor: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 8,
  },
  serviceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starIcon: {
    fontSize: 12,
    color: '#F59E0B',
  },
  ratingNumber: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
  },
  pricePill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  priceText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
  },
  bottomNav: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 4,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabIcon: {
    fontSize: 18,
    color: '#94A3B8',
    marginBottom: 2,
  },
  tabIconActive: {
    color: '#0284C7',
  },
  tabLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#0284C7',
    fontWeight: '700',
  },
});
