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

const AdminUserDetailScreen = ({ user, currentUser, onUpdateUser, onGoBack }) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.denied}><Text style={styles.title}>Acceso restringido</Text></View>
      </SafeAreaView>
    );
  }

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || '');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoBack}>
          <Text style={styles.back}>‹ Volver a usuarios</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Detalle del usuario</Text>

        <View style={styles.card}>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.meta}>{user?.email} · Rol: {user?.role}</Text>
          <Text style={styles.meta}>Créditos: {user?.credits || 0} · Cursos impartidos: {user?.coursesTaughtCount || 0}</Text>
        </View>

        <View style={styles.rowGap}>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => onUpdateUser && onUpdateUser(user.id, { isActive: !user.isActive })}
          >
            <Text style={styles.toggleText}>{user?.isActive ? 'Desactivar cuenta' : 'Activar cuenta'}</Text>
          </TouchableOpacity>
          {user?.role !== 'admin' && (
            <TouchableOpacity
              style={styles.toggleBtn}
              onPress={() => onUpdateUser && onUpdateUser(user.id, { isInstructor: !user.isInstructor })}
            >
              <Text style={styles.toggleText}>{user?.isInstructor ? 'Quitar instructor' : 'Habilitar instructor'}</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />
          <Text style={styles.label}>Teléfono</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} />
          <Text style={styles.label}>Ubicación</Text>
          <TextInput style={styles.input} value={location} onChangeText={setLocation} />
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => onUpdateUser && onUpdateUser(user.id, { name, phone, location })}
          >
            <Text style={styles.saveText}>Guardar cambios</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminUserDetailScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  denied: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  name: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 4 },
  rowGap: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggleBtn: { flex: 1, backgroundColor: '#E0F2FE', borderRadius: 12, padding: 10, alignItems: 'center' },
  toggleText: { color: '#0284C7', fontWeight: '700', fontSize: 12 },
  label: { fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 4 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 10, fontSize: 12, marginBottom: 10 },
  saveBtn: { backgroundColor: '#0284C7', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
