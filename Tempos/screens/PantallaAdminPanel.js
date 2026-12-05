import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform, StatusBar, Image } from 'react-native';

const AdminPanelScreen = ({ onNavigateBack, onNavigateUsuarios, onNavigateAdmins, onNavigateCategorias, onNavigateServicios }) => {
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

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Panel de Administración</Text>
        <Text style={styles.subtitle}>Gestiona la plataforma de Tempos</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.card} onPress={onNavigateUsuarios} activeOpacity={0.8}>
            <Text style={styles.cardIcon}>👥</Text>
            <Text style={styles.cardTitle}>Usuarios</Text>
            <Text style={styles.cardDesc}>Ver, editar y eliminar usuarios</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={onNavigateAdmins} activeOpacity={0.8}>
            <Text style={styles.cardIcon}>🛡️</Text>
            <Text style={styles.cardTitle}>Administradores</Text>
            <Text style={styles.cardDesc}>Gestionar accesos de admin</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={onNavigateCategorias} activeOpacity={0.8}>
            <Text style={styles.cardIcon}>📑</Text>
            <Text style={styles.cardTitle}>Categorías</Text>
            <Text style={styles.cardDesc}>Crear y editar categorías</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={onNavigateServicios} activeOpacity={0.8}>
            <Text style={styles.cardIcon}>💼</Text>
            <Text style={styles.cardTitle}>Servicios</Text>
            <Text style={styles.cardDesc}>Revisar servicios publicados</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminPanelScreen;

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
    marginBottom: 10,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    width: '47%',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    textAlign: 'center',
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
  },
});