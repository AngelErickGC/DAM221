import React, { useState } from 'react';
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

const ALL_PERMISSIONS = ['manage_users', 'manage_admins', 'manage_courses', 'manage_credits', 'view_reports'];

const AdminEditPermissionsScreen = ({ admin, onSavePermissions, onGoBack }) => {
  const [permissions, setPermissions] = useState(admin?.adminPermissions || []);
  const [isActive, setIsActive] = useState(admin?.isActive ?? true);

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
        <Text style={styles.title}>Editar permisos administrativos</Text>
        <Text style={styles.sub}>{admin?.name} ({admin?.email})</Text>

        <TouchableOpacity style={styles.statusBtn} onPress={() => setIsActive(!isActive)}>
          <Text style={styles.statusText}>Estado: {isActive ? 'Activo' : 'Desactivado'}</Text>
        </TouchableOpacity>

        {ALL_PERMISSIONS.map((perm) => {
          const active = permissions.includes(perm);
          return (
            <TouchableOpacity
              key={perm}
              style={[styles.permRow, active && styles.permRowActive]}
              onPress={() => toggle(perm)}
            >
              <Text style={styles.permName}>{perm}</Text>
              <Text style={{ fontWeight: '800', color: active ? '#0284C7' : '#CBD5E1' }}>✓</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => onSavePermissions && onSavePermissions(admin.id, permissions, isActive)}
        >
          <Text style={styles.saveText}>Guardar permisos</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminEditPermissionsScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 19, fontWeight: '800', color: '#0F172A' },
  sub: { fontSize: 12, color: '#64748B', marginBottom: 12 },
  statusBtn: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12, marginBottom: 12, alignItems: 'center' },
  statusText: { fontSize: 12, fontWeight: '700', color: '#0F172A' },
  permRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 8 },
  permRowActive: { backgroundColor: '#F0F9FF', borderColor: '#0284C7' },
  permName: { fontSize: 12, fontWeight: '700', color: '#0F172A' },
  saveBtn: { backgroundColor: '#0284C7', borderRadius: 22, paddingVertical: 13, alignItems: 'center', marginTop: 10 },
  saveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
