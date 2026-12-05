import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const USERS_LIST = [
  { id: '1', name: 'Ana Torres', email: 'ana@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { id: '2', name: 'Carlos Ruiz', email: 'carlos@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: '3', name: 'María López', email: 'maria@correo.com', status: 'Inactivo', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { id: '4', name: 'Luis García', email: 'luis@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  { id: '5', name: 'Sofía Martínez', email: 'sofia@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80' },
  { id: '6', name: 'Daniel Pérez', email: 'daniel@correo.com', status: 'Inactivo', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' },
  { id: '7', name: 'Valeria Ramos', email: 'valeria@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' },
  { id: '8', name: 'José Torres', email: 'jose@correo.com', status: 'Activo', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80' },
];

const AdminUsuariosScreen = ({
  onNavigateTab,
  onNavigateAddUser,
  onNavigateProfile,
}) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. CABECERA ADMIN */}
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Image
            source={{ uri: '/assets/aistudio/tempos_header_logo_4330c842.png' }}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <TouchableOpacity style={styles.adminAvatarButton} onPress={onNavigateProfile}>
            <Text style={styles.adminAvatarIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 2. TÍTULO */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Usuarios</Text>
          <Text style={styles.subtitle}>Gestiona los usuarios del sistema</Text>
        </View>

        {/* 3. BUSCADOR Y FILTRO */}
        <View style={styles.searchRow}>
          <View style={styles.searchInputBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar usuario..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterIcon}>⚡</Text>
          </TouchableOpacity>
        </View>

        {/* 4. BOTÓN NUEVO USUARIO */}
        <TouchableOpacity
          style={styles.addUserButton}
          onPress={onNavigateAddUser}
          activeOpacity={0.85}
        >
          <Text style={styles.addUserButtonText}>+ Nuevo usuario</Text>
        </TouchableOpacity>

        {/* 5. LISTA DE USUARIOS CON BADGES */}
        <View style={styles.usersCard}>
          {USERS_LIST.map((user, index) => {
            const isActive = user.status === 'Activo';
            const isLast = index === USERS_LIST.length - 1;
            return (
              <View
                key={user.id}
                style={[styles.userRow, isLast && styles.userRowLast]}
              >
                <Image source={{ uri: user.avatar }} style={styles.userAvatar} />

                <View style={styles.userInfoCol}>
                  <Text style={styles.userNameText}>{user.name}</Text>
                  <Text style={styles.userEmailText}>{user.email}</Text>
                </View>

                <View style={styles.userActionsCol}>
                  <View
                    style={[
                      styles.statusBadge,
                      isActive ? styles.badgeActive : styles.badgeInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        isActive ? styles.badgeTextActive : styles.badgeTextInactive,
                      ]}
                    >
                      {user.status}
                    </Text>
                  </View>

                  <TouchableOpacity style={styles.actionIconBtn}>
                    <Text style={styles.editActionText}>✏️</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.actionIconBtn}>
                    <Text style={styles.deleteActionText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        {/* 6. PAGINADOR */}
        <View style={styles.paginationRow}>
          <Text style={styles.paginationInfo}>Mostrando 1-8 de 50</Text>
          <View style={styles.pageButtonsContainer}>
            <TouchableOpacity style={styles.pageArrow}>
              <Text style={styles.arrowText}>‹</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pageBtn, page === 1 && styles.pageBtnActive]}
              onPress={() => setPage(1)}
            >
              <Text style={[styles.pageBtnText, page === 1 && styles.pageBtnTextActive]}>
                1
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pageBtn, page === 2 && styles.pageBtnActive]}
              onPress={() => setPage(2)}
            >
              <Text style={[styles.pageBtnText, page === 2 && styles.pageBtnTextActive]}>
                2
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pageBtn, page === 3 && styles.pageBtnActive]}
              onPress={() => setPage(3)}
            >
              <Text style={[styles.pageBtnText, page === 3 && styles.pageBtnTextActive]}>
                3
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.pageArrow}>
              <Text style={styles.arrowText}>›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* 7. BARRA DE NAVEGACIÓN INFERIOR ADMIN (5 PESTAÑAS) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Dashboard')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Text style={[styles.tabIcon, styles.tabIconActive]}>👥</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Servicios')}
        >
          <Text style={styles.tabIcon}>⊞</Text>
          <Text style={styles.tabLabel}>Cat. y servicios</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Intercambios')}
        >
          <Text style={styles.tabIcon}>⇄</Text>
          <Text style={styles.tabLabel}>Intercambios</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Reportes')}
        >
          <Text style={styles.tabIcon}>📊</Text>
          <Text style={styles.tabLabel}>Reportes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AdminUsuariosScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 14 : 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    marginBottom: 16,
  },
  headerSpacer: {
    width: 36,
  },
  headerLogo: {
    width: 120,
    height: 26,
  },
  adminAvatarButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminAvatarIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  titleSection: {
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#64748B',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    paddingVertical: 0,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    fontSize: 16,
    color: '#0284C7',
  },
  addUserButton: {
    backgroundColor: '#0284C7',
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  addUserButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  usersCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  userRowLast: {
    borderBottomWidth: 0,
  },
  userAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  userInfoCol: {
    flex: 1,
  },
  userNameText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  userEmailText: {
    fontSize: 10.5,
    color: '#64748B',
  },
  userActionsCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeActive: {
    backgroundColor: '#DCFCE7',
  },
  badgeInactive: {
    backgroundColor: '#FFEDD5',
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  badgeTextActive: {
    color: '#15803D',
  },
  badgeTextInactive: {
    color: '#C2410C',
  },
  actionIconBtn: {
    padding: 4,
  },
  editActionText: {
    fontSize: 12,
  },
  deleteActionText: {
    fontSize: 12,
  },
  paginationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  paginationInfo: {
    fontSize: 11,
    color: '#64748B',
  },
  pageButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pageArrow: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 14,
    color: '#0284C7',
    fontWeight: 'bold',
  },
  pageBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageBtnActive: {
    backgroundColor: '#0284C7',
  },
  pageBtnText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  pageBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  bottomNav: {
    flexDirection: 'row',
    height: 62,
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
    fontSize: 17,
    color: '#94A3B8',
    marginBottom: 3,
  },
  tabIconActive: {
    color: '#0284C7',
  },
  tabLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#0284C7',
    fontWeight: '700',
  },
});
