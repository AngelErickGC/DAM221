import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PERMISSIONS = ['manage_users', 'manage_admins', 'manage_courses', 'manage_credits', 'view_reports'];

const AdminCreateAdminScreen = ({ onCreateAdmin, onGoBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [permissions, setPermissions] = useState(['manage_users', 'manage_courses']);

  const toggle = (perm) => {
    setPermissions((prev) => (prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoBack}>
          <Text style={styles.back}>‹ Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Crear administrador</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nombre completo</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" />
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="admin@tempos.mx" autoCapitalize="none" />
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Permisos asignados</Text>
          {PERMISSIONS.map((perm) => {
            const active = permissions.includes(perm);
            return (
              <TouchableOpacity
                key={perm}
                style={[styles.permItem, active && styles.permItemActive]}
                onPress={() => toggle(perm)}
              >
                <Text style={styles.permLabel}>{perm}</Text>
                <Text style={{ fontWeight: '800', color: active ? '#0284C7' : '#CBD5E1' }}>✓</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onCreateAdmin && onCreateAdmin({ name, email, permissions })}
          activeOpacity={0.85}
        >
          <LinearGradient colors={['#0284C7', '#0EA5E9', '#EA580C']} style={styles.submitBtn}>
            <Text style={styles.submitText}>Registrar administrador</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminCreateAdminScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  label: { fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 4 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 10, fontSize: 12, marginBottom: 10 },
  section: { fontSize: 13, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  permItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 6 },
  permItemActive: { backgroundColor: '#F0F9FF', borderColor: '#0284C7' },
  permLabel: { fontSize: 12, fontWeight: '600', color: '#0F172A' },
  submitBtn: { height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
