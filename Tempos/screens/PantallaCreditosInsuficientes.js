import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const InsufficientCreditsScreen = ({
  onNavigateBack,
  onNavigateCredits,
  requiredCredits = 2,
  currentCredits = 1,
}) => {
  const textoCreditos = currentCredits === 1 ? 'crédito' : 'créditos';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Image
          source={require('../assets/tempos_header_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.errorCircle}>
          <Text style={styles.crossIcon}>✕</Text>
        </View>

        <Text style={styles.errorTitle}>No tienes suficientes créditos</Text>
        <Text style={styles.errorDescription}>
          Necesitas {requiredCredits} créditos para solicitar este servicio y solo tienes{' '}
          {currentCredits} {textoCreditos}.
        </Text>

        <View style={styles.currentBalanceCard}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.balanceText}>
            Tus créditos actuales{' '}
            <Text style={styles.boldCredit}>{currentCredits} {textoCreditos}</Text>
          </Text>
        </View>

        <TouchableOpacity
          style={styles.actionButtonContainer}
          onPress={onNavigateCredits}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#0284C7', '#0EA5E9', '#EA580C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.actionGradient}
          >
            <Text style={styles.actionButtonText}>Ir a mis créditos</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backLinkButton} onPress={onNavigateBack}>
          <Text style={styles.backLinkText}>Volver</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default InsufficientCreditsScreen;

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
    marginBottom: 20,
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
  headerSpacer: {
    width: 36,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    marginTop: -40,
  },
  errorCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  crossIcon: {
    fontSize: 34,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorDescription: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 24,
    paddingHorizontal: 12,
  },
  currentBalanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginBottom: 28,
    gap: 8,
  },
  coinIcon: {
    fontSize: 16,
  },
  balanceText: {
    fontSize: 12.5,
    color: '#64748B',
  },
  boldCredit: {
    fontWeight: '700',
    color: '#0F172A',
  },
  actionButtonContainer: {
    width: '100%',
    borderRadius: 24,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 14,
  },
  actionGradient: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  backLinkButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  backLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
});