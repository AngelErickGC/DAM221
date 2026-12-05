import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const RequestSuccessScreen = ({ course, instructorName, onNavigateHome, onNavigateRequests }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateHome}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Image
          source={require('../assets/tempos_header_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkIcon}>⏱</Text>
        </View>

        <Text style={styles.title}>¡Solicitud enviada!</Text>
        <Text style={styles.subtitle}>
          Tu solicitud quedó pendiente de aprobación. No se descontaron créditos; el instructor decidirá tu aceptación.
        </Text>

        <View style={styles.serviceCard}>
          <View style={styles.cardInfo}>
            <Text style={styles.serviceTitle}>{course?.title || 'Curso Tempos'}</Text>
            <Text style={styles.providerName}>{instructorName || 'Instructor'}</Text>
            <Text style={styles.dateLabel}>{course?.scheduledDate || 'Por confirmar'}</Text>
            <Text style={styles.costText}>
              {course?.credits || 2} crédito(s) al ser aprobada
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.primaryShadow} onPress={onNavigateRequests} activeOpacity={0.85}>
          <LinearGradient colors={['#0284C7', '#0EA5E9', '#EA580C']} style={styles.gradientBtn}>
            <Text style={styles.primaryText}>Ver mis solicitudes</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={onNavigateHome}>
          <Text style={styles.secondaryText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default RequestSuccessScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 12 : 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 48 },
  backIcon: { fontSize: 28, color: '#0284C7', fontWeight: '300' },
  logo: { width: 115, height: 26 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 40 },
  checkCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#F59E0B', alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  checkIcon: { fontSize: 34, color: '#FFFFFF', fontWeight: '900' },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 10 },
  subtitle: { fontSize: 13.5, color: '#475569', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  serviceCard: { width: '100%', backgroundColor: '#F8FAFC', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 28 },
  cardInfo: { justifyContent: 'center' },
  serviceTitle: { fontSize: 14.5, fontWeight: '800', color: '#0F172A' },
  providerName: { fontSize: 12, color: '#64748B', marginTop: 2 },
  dateLabel: { fontSize: 11.5, color: '#94A3B8', marginTop: 2 },
  costText: { fontSize: 12, fontWeight: '700', color: '#0284C7', marginTop: 4 },
  primaryShadow: { width: '100%', borderRadius: 25, marginBottom: 14 },
  gradientBtn: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  secondaryText: { fontSize: 13.5, fontWeight: '600', color: '#64748B', paddingVertical: 8 },
});
