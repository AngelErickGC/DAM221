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

const MOVEMENTS = [
  {
    id: '1',
    title: 'Clase de matemáticas',
    date: '10/10/2026',
    credits: '+2',
    isPositive: true,
    icon: '💻',
    iconBg: '#E0F2FE',
  },
  {
    id: '2',
    title: 'Conversación en inglés',
    date: '05/10/2026',
    credits: '-2',
    isPositive: false,
    icon: '🗣️',
    iconBg: '#FEF3C7',
  },
  {
    id: '3',
    title: 'Diseño en Canva',
    date: '01/10/2026',
    credits: '-1',
    isPositive: false,
    icon: '🎨',
    iconBg: '#E0F2FE',
  },
  {
    id: '4',
    title: 'Apoyo en programación',
    date: '24/09/2026',
    credits: '+3',
    isPositive: true,
    icon: '⚡',
    iconBg: '#FEF3C7',
  },
];

const MyCreditsScreen = ({
  onNavigateHome,
  onNavigateSearch,
  onNavigateProfile,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. CABECERA */}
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

        {/* 2. TÍTULO */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Mis créditos</Text>
        </View>

        {/* 3. TARJETA PRINCIPAL: SALDO ACTUAL */}
        <View style={styles.balanceCard}>
          <View style={styles.coinBadge}>
            <Text style={styles.coinIcon}>🪙</Text>
          </View>
          <Text style={styles.balanceTag}>SALDO ACTUAL</Text>
          <View style={styles.balanceNumberRow}>
            <Text style={styles.balanceNumber}>5</Text>
            <Text style={styles.balanceUnit}>créditos</Text>
          </View>
        </View>

        {/* 4. CAJAS DE RESUMEN (OBTENIDOS / UTILIZADOS) */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Text style={styles.greenArrow}>↑</Text>
              <Text style={styles.summaryLabel}>Créditos{'\n'}obtenidos</Text>
            </View>
            <Text style={styles.summaryValue}>12</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Text style={styles.redArrow}>↓</Text>
              <Text style={styles.summaryLabel}>Créditos{'\n'}utilizados</Text>
            </View>
            <Text style={styles.summaryValue}>7</Text>
          </View>
        </View>

        {/* 5. MOVIMIENTOS RECIENTES */}
        <View style={styles.transactionsHeaderRow}>
          <Text style={styles.transactionsTitle}>Movimientos recientes</Text>
          <TouchableOpacity>
            <Text style={styles.transactionsLink}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsList}>
          {MOVEMENTS.map((item) => (
            <View key={item.id} style={styles.transactionItem}>
              <View style={[styles.transactionIconBox, { backgroundColor: item.iconBg }]}>
                <Text style={styles.transactionIconText}>{item.icon}</Text>
              </View>

              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>{item.title}</Text>
                <Text style={styles.transactionDate}>{item.date}</Text>
              </View>

              <Text
                style={[
                  styles.transactionCredits,
                  item.isPositive ? styles.creditsPositive : styles.creditsNegative,
                ]}
              >
                {item.credits}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* 6. BARRA DE NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateHome}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateSearch}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🔍</Text>
          <Text style={styles.tabLabel}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} activeOpacity={0.8}>
          <Text style={[styles.tabIcon, styles.tabIconActive]}>🪙</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Créditos</Text>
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

export default MyCreditsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    marginBottom: 12,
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
  titleSection: {
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  balanceCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#BAE6FD',
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 14,
  },
  coinBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  coinIcon: {
    fontSize: 22,
  },
  balanceTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  balanceNumberRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  balanceNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0F172A',
  },
  balanceUnit: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  greenArrow: {
    fontSize: 14,
    fontWeight: '800',
    color: '#059669',
  },
  redArrow: {
    fontSize: 14,
    fontWeight: '800',
    color: '#EA580C',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 14,
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  transactionsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  transactionsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  transactionsLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
  },
  transactionsList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  transactionIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionIconText: {
    fontSize: 18,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 11,
    color: '#94A3B8',
  },
  transactionCredits: {
    fontSize: 15,
    fontWeight: '800',
  },
  creditsPositive: {
    color: '#059669',
  },
  creditsNegative: {
    color: '#EA580C',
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
