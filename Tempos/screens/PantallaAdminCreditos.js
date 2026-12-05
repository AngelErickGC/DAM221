import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const AdminCreditsScreen = ({ users = [], anomalies = [], onOpenHistory, onGoBack }) => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={onGoBack}>
        <Text style={styles.back}>‹ Volver</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Gestión de créditos</Text>

      <View style={styles.auditCard}>
        <Text style={styles.auditTitle}>Inconsistencias detectadas: {anomalies.length}</Text>
        <Text style={styles.auditSub}>
          {anomalies.length === 0
            ? 'Todos los movimientos cumplen idempotencia y saldos válidos.'
            : 'Se encontraron movimientos duplicados o con saldo negativo.'}
        </Text>
      </View>

      <TouchableOpacity style={styles.historyBtn} onPress={onOpenHistory}>
        <Text style={styles.historyText}>Ver historial completo de movimientos</Text>
      </TouchableOpacity>

      {users.map((u) => (
        <View key={u.id} style={styles.userRow}>
          <Text style={styles.userName}>{u.name}</Text>
          <Text style={styles.userCredits}>{u.credits} créditos</Text>
        </View>
      ))}
    </ScrollView>
  </SafeAreaView>
);

export default AdminCreditsScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  auditCard: { backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#A7F3D0', borderRadius: 14, padding: 14, marginBottom: 12 },
  auditTitle: { fontSize: 13, fontWeight: '800', color: '#065F46' },
  auditSub: { fontSize: 11, color: '#047857', marginTop: 4 },
  historyBtn: { backgroundColor: '#0284C7', borderRadius: 12, paddingVertical: 11, alignItems: 'center', marginBottom: 12 },
  historyText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  userRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  userName: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  userCredits: { fontSize: 13, fontWeight: '800', color: '#0284C7' },
});
