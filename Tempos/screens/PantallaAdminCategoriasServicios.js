import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const CATEGORIES_LIST = [
  { id: '1', name: 'Idiomas', services: 12, icon: '🗣️' },
  { id: '2', name: 'Programación', services: 18, icon: '💻' },
  { id: '3', name: 'Diseño', services: 10, icon: '🎨' },
  { id: '4', name: 'Matemáticas', services: 6, icon: '📐' },
  { id: '5', name: 'Fotografía', services: 6, icon: '📷' },
  { id: '6', name: 'Música', services: 5, icon: '🎵' },
];

const SERVICES_LIST = [
  {
    id: '1',
    title: 'Conversación en inglés',
    category: 'Idioma',
    rate: '2 créditos/hora',
    active: true,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Apoyo en programación',
    category: 'Programación',
    rate: '2 créditos/hora',
    active: true,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Diseño en Canva',
    category: 'Diseño',
    rate: '2 créditos/hora',
    active: false,
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=100&auto=format&fit=crop&q=80',
  },
];

const AdminCategoriasServiciosScreen = ({
  onNavigateTab,
  onNavigateNewCategory,
  onNavigateNewService,
  onNavigateProfile,
}) => {
  const [activeTab, setActiveTab] = useState('categorias');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchService, setSearchService] = useState('');
  const [services, setServices] = useState(SERVICES_LIST);

  const toggleServiceSwitch = (id) => {
    setServices(
      services.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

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
          <Text style={styles.mainTitle}>Categorías y servicios</Text>
          <Text style={styles.subtitle}>
            Gestiona categorías y servicios del sistema
          </Text>
        </View>

        {/* 3. CONTROL SEGMENTADO */}
        <View style={styles.segmentedContainer}>
          <TouchableOpacity
            style={[styles.segmentTab, activeTab === 'categorias' && styles.segmentTabActive]}
            onPress={() => setActiveTab('categorias')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'categorias' && styles.segmentTextActive,
              ]}
            >
              Categorías
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.segmentTab, activeTab === 'servicios' && styles.segmentTabActive]}
            onPress={() => setActiveTab('servicios')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'servicios' && styles.segmentTextActive,
              ]}
            >
              Servicios
            </Text>
          </TouchableOpacity>
        </View>

        {/* 4. SECCIÓN GESTIÓN DE CATEGORÍAS */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionSubTitle}>Gestión de categorías</Text>
          <TouchableOpacity
            style={styles.actionBtnSmall}
            onPress={onNavigateNewCategory}
          >
            <Text style={styles.actionBtnText}>+ Nueva categoría</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar categoría..."
              placeholderTextColor="#94A3B8"
              value={searchCategory}
              onChangeText={setSearchCategory}
            />
          </View>
        </View>

        <View style={styles.listCard}>
          {CATEGORIES_LIST.map((cat, index) => {
            const isLast = index === CATEGORIES_LIST.length - 1;
            return (
              <View
                key={cat.id}
                style={[styles.categoryRow, isLast && styles.rowLast]}
              >
                <View style={styles.categoryIconCircle}>
                  <Text style={styles.categoryIcon}>{cat.icon}</Text>
                </View>

                <View style={styles.categoryInfoCol}>
                  <Text style={styles.categoryNameText}>{cat.name}</Text>
                  <Text style={styles.categoryCountText}>
                    {cat.services} servicios
                  </Text>
                </View>

                <View style={styles.rowActions}>
                  <TouchableOpacity style={styles.miniActionBtn}>
                    <Text style={styles.editAction}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.miniActionBtn}>
                    <Text style={styles.deleteAction}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        {/* 5. SECCIÓN SERVICIOS */}
        <View style={[styles.sectionHeaderRow, { marginTop: 16 }]}>
          <Text style={styles.sectionSubTitle}>Servicios</Text>
          <TouchableOpacity
            style={styles.actionBtnSmall}
            onPress={onNavigateNewService}
          >
            <Text style={styles.actionBtnText}>+ Nuevo servicio</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar servicio..."
              placeholderTextColor="#94A3B8"
              value={searchService}
              onChangeText={setSearchService}
            />
          </View>
        </View>

        <View style={styles.listCard}>
          {services.map((srv, index) => {
            const isLast = index === services.length - 1;
            return (
              <View
                key={srv.id}
                style={[styles.serviceRow, isLast && styles.rowLast]}
              >
                <Image source={{ uri: srv.image }} style={styles.srvThumb} />

                <View style={styles.srvInfoCol}>
                  <Text style={styles.srvTitleText}>{srv.title}</Text>
                  <Text style={styles.srvCatText}>{srv.category}</Text>
                  <Text style={styles.srvRateText}>{srv.rate}</Text>
                </View>

                <View style={styles.srvActions}>
                  <Switch
                    value={srv.active}
                    onValueChange={() => toggleServiceSwitch(srv.id)}
                    trackColor={{ false: '#CBD5E1', true: '#10B981' }}
                    thumbColor="#FFFFFF"
                  />
                  <TouchableOpacity style={styles.miniActionBtn}>
                    <Text style={styles.editAction}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.miniActionBtn}>
                    <Text style={styles.deleteAction}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* 6. BARRA INFERIOR ADMIN */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Dashboard')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onNavigateTab && onNavigateTab('Usuarios')}
        >
          <Text style={styles.tabIcon}>👥</Text>
          <Text style={styles.tabLabel}>Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Text style={[styles.tabIcon, styles.tabIconActive]}>⊞</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Cat. y servicios</Text>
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

export default AdminCategoriasServiciosScreen;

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
  segmentedContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  segmentTabActive: {
    backgroundColor: '#0284C7',
  },
  segmentText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
  },
  segmentTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionSubTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionBtnSmall: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  searchRow: {
    marginBottom: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 13,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 12.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  categoryIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryInfoCol: {
    flex: 1,
  },
  categoryNameText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  categoryCountText: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniActionBtn: {
    padding: 3,
  },
  editAction: {
    fontSize: 12,
  },
  deleteAction: {
    fontSize: 12,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  srvThumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 10,
  },
  srvInfoCol: {
    flex: 1,
  },
  srvTitleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 1,
  },
  srvCatText: {
    fontSize: 10,
    color: '#64748B',
  },
  srvRateText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
  },
  srvActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
