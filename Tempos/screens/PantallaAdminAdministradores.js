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

const AdminManagersScreen = ({ admins = [], logs = [], onCreateAdmin, onEditPermissions, onGoBack }) => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={onGoBack}>
        <Text style={styles.back}>‹ Volver</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Gestión de administradores</Text>

      <TouchableOpacity style={styles.createBtn} onPress={onCreateAdmin}>
        <Text style={styles.createText}>+ Crear nuevo administrador</Text>
      </TouchableOpacity>

      {admins.map((adm) => (
        <View key={adm.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.name}>{adm.name}</Text>
              <Text style={styles.meta}>{adm.email}</Text>
            </View>
            <TouchableOpacity style={styles.permBtn} onPress={() => onEditPermissions && onEditPermissions(adm.id)}>
              <Text style={styles.permText}>Permisos</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.permsList}>Permisos: {(adm.adminPermissions || []).join(', ')}</Text>
        </View>
      ))}

      <Text style={styles.section}>Actividad administrativa</Text>
      {logs.slice(0, 5).map((log) => (
        <View key={log.id} style={styles.logCard}>
          <Text style={styles.logTitle}>{log.action} · {log.adminName}</Text>
          <Text style={styles.logDesc}>{log.details}</Text>
        </View>
      ))}
    </ScrollView>
  </SafeAreaView>
);

export default AdminManagersScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  createBtn: { backgroundColor: '#0284C7', borderRadius: 14, paddingVertical: 12, alignItems: 'center', marginBottom: 14 },
  createText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 14, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 11, color: '#64748B' },
  permBtn: { backgroundColor: '#E0F2FE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  permText: { color: '#0284C7', fontWeight: '700', fontSize: 11 },
  permsList: { fontSize: 11, color: '#334155', marginTop: 8 },
  section: { fontSize: 14, fontWeight: '800', color: '#0F172A', marginTop: 10, marginBottom: 8 },
  logCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginBottom: 6, borderWidth: 1, borderColor: '#E2E8F0' },
  logTitle: { fontSize: 11, fontWeight: '700', color: '#0F172A' },
  logDesc: { fontSize: 11, color: '#64748B', marginTop: 2 },
});
