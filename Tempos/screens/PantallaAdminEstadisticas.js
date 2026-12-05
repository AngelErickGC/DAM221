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

const MONTH_DATA = [
  { month: 'Ene', value: 45, height: 40 },
  { month: 'Feb', value: 60, height: 55 },
  { month: 'Mar', value: 72, height: 68 },
  { month: 'Abr', value: 95, height: 85 },
  { month: 'May', value: 110, height: 98 },
  { month: 'Jun', value: 130, height: 115 },
];

const TOP_SERVICES = [
  { rank: '#1', title: 'Conversación en inglés', requests: '142 peticiones atendidas', duration: '1 hr / sesión', rating: '5.0', icon: '🗣️' },
  { rank: '#2', title: 'Apoyo en programación', requests: '98 peticiones atendidas', duration: '2 hrs / sesión', rating: '4.9', icon: '💻' },
  { rank: '#3', title: 'Diseño en Canva', requests: '65 peticiones atendidas', duration: '1 hr / sesión', rating: '4.8', icon: '🎨' },
];

const AdminEstadisticasScreen = ({
  onNavigateTab,
  onNavigateGenerateReports,
  onNavigateProfile,
}) => {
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
          <View>
            <Text style={styles.headerSubtitle}>ADMINISTRACIÓN</Text>
            <Text style={styles.headerTitle}>Estadísticas</Text>
          </View>
          <TouchableOpacity style={styles.adminAvatarButton} onPress={onNavigateProfile}>
            <Text style={styles.adminAvatarIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 2. CONTROL SEGMENTADO */}
        <View style={styles.segmentedContainer}>
          <TouchableOpacity
            style={styles.segmentTab}
            onPress={onNavigateGenerateReports}
          >
            <Text style={styles.segmentText}>Generar reportes</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.segmentTab, styles.segmentTabActive]}>
            <Text style={[styles.segmentText, styles.segmentTextActive]}>
              Estadísticas
            </Text>
          </TouchableOpacity>
        </View>

        {/* 3. PERIODO Y BOTÓN FILTROS */}
        <View style={styles.filterRow}>
          <View>
            <Text style={styles.filterLabel}>Periodo analizado</Text>
            <TouchableOpacity style={styles.periodPicker}>
              <Text style={styles.periodText}>Octubre 2026 ⌄</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.filtersBtn}>
            <Text style={styles.filtersBtnIcon}>⚡</Text>
            <Text style={styles.filtersBtnText}>Filtros</Text>
          </TouchableOpacity>
        </View>

        {/* 4. 4 TARJETAS KPI (2x2) */}
        <View style={styles.kpiGrid}>
          {/* Usuarios activos */}
          <View style={styles.kpiCard}>
            <View style={styles.kpiHeader}>
              <Text style={styles.kpiIcon}>👥</Text>
              <View style={[styles.kpiBadge, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.kpiBadgeText, { color: '#15803D' }]}>+12%</Text>
              </View>
            </View>
            <Text style={styles.kpiValue}>120</Text>
            <Text style={styles.kpiLabel}>Usuarios activos</Text>
          </View>

          {/* Horas trocadas */}
          <View style={styles.kpiCard}>
            <View style={styles.kpiHeader}>
              <Text style={styles.kpiIcon}>⏱️</Text>
              <View style={[styles.kpiBadge, { backgroundColor: '#FFEDD5' }]}>
                <Text style={[styles.kpiBadgeText, { color: '#C2410C' }]}>+18%</Text>
              </View>
            </View>
            <Text style={styles.kpiValue}>340<Text style={styles.kpiUnit}>h</Text></Text>
            <Text style={styles.kpiLabel}>Horas trocadas</Text>
          </View>

          {/* Satisfacción media */}
          <View style={styles.kpiCard}>
            <View style={styles.kpiHeader}>
              <Text style={styles.kpiIcon}>⭐</Text>
              <View style={[styles.kpiBadge, { backgroundColor: '#E0F2FE' }]}>
                <Text style={[styles.kpiBadgeText, { color: '#0284C7' }]}>98%</Text>
              </View>
            </View>
            <Text style={styles.kpiValue}>4.9</Text>
            <Text style={styles.kpiLabel}>Satisfacción media</Text>
          </View>

          {/* Créditos en flujo */}
          <View style={styles.kpiCard}>
            <View style={styles.kpiHeader}>
              <Text style={styles.kpiIcon}>🪙</Text>
              <View style={[styles.kpiBadge, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.kpiBadgeText, { color: '#15803D' }]}>+15%</Text>
              </View>
            </View>
            <Text style={styles.kpiValue}>480</Text>
            <Text style={styles.kpiLabel}>Créditos en flujo</Text>
          </View>
        </View>

        {/* 5. ACTIVIDAD MENSUAL (GRÁFICA DE BARRAS) */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <Text style={styles.chartCardTitle}>Actividad mensual</Text>
            <Text style={styles.chartCardSubtitle}>Intercambios culminados con éxito</Text>
          </View>

          <View style={styles.barsContainer}>
            {MONTH_DATA.map((item) => (
              <View key={item.month} style={styles.barColumn}>
                <Text style={styles.barValueText}>{item.value}</Text>
                <View style={[styles.barBody, { height: item.height }]} />
                <Text style={styles.barMonthText}>{item.month}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 6. DEMANDA POR CATEGORÍAS (DONUT) */}
        <View style={styles.chartCard}>
          <Text style={styles.chartCardTitle}>Demanda por categorías</Text>
          <Text style={styles.chartCardSubtitle}>Distribución del total de peticiones</Text>

          <View style={styles.donutRow}>
            <View style={styles.donutCircleWrapper}>
              <View style={styles.donutRing}>
                <Text style={styles.donutCenterNumber}>100%</Text>
                <Text style={styles.donutCenterLabel}>Total</Text>
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#0284C7' }]} />
                <Text style={styles.legendText}>Idiomas (35%)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#38BDF8' }]} />
                <Text style={styles.legendText}>Programación (25%)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#EC4899' }]} />
                <Text style={styles.legendText}>Diseño (20%)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#F97316' }]} />
                <Text style={styles.legendText}>Matemáticas (10%)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#EAB308' }]} />
                <Text style={styles.legendText}>Otros (10%)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 7. SERVICIOS MÁS SOLICITADOS */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <Text style={styles.chartCardTitle}>Servicios más solicitados</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todos</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rankingList}>
            {TOP_SERVICES.map((srv) => (
              <View key={srv.rank} style={styles.rankingRow}>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankBadgeText}>{srv.rank}</Text>
                </View>
                <View style={styles.rankingInfo}>
                  <Text style={styles.rankingTitle}>{srv.title}</Text>
                  <Text style={styles.rankingMeta}>{srv.requests}</Text>
                </View>
                <View style={styles.rankingRight}>
                  <Text style={styles.rankingDuration}>{srv.duration}</Text>
                  <Text style={styles.rankingStar}>★ {srv.rating}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 8. BOTÓN DESCARGAR REPORTE MENSUAL (PDF) */}
        <TouchableOpacity style={styles.downloadPdfButton} activeOpacity={0.85}>
          <Text style={styles.downloadPdfIcon}>📥</Text>
          <Text style={styles.downloadPdfText}>Descargar reporte mensual (PDF)</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 9. BARRA INFERIOR ADMIN */}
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

        <TouchableOpacity style={styles.tabItem}>
          <Text style={[styles.tabIcon, styles.tabIconActive]}>📊</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Reportes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AdminEstadisticasScreen;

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
    marginBottom: 16,
  },
  headerSubtitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
    letterSpacing: 0.8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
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
  segmentedContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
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
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  periodPicker: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  periodText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  filtersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 4,
  },
  filtersBtnIcon: {
    fontSize: 12,
  },
  filtersBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  kpiCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
  },
  kpiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  kpiIcon: {
    fontSize: 16,
  },
  kpiBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  kpiBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  kpiValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  kpiUnit: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  kpiLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 16,
  },
  chartHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  chartCardTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  chartCardSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 12,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingTop: 10,
  },
  barColumn: {
    alignItems: 'center',
    width: 32,
  },
  barValueText: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 4,
  },
  barBody: {
    width: 14,
    backgroundColor: '#0284C7',
    borderRadius: 7,
  },
  barMonthText: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 6,
  },
  donutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  donutCircleWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 10,
    borderColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutRing: {
    alignItems: 'center',
  },
  donutCenterNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  donutCenterLabel: {
    fontSize: 9,
    color: '#64748B',
  },
  legendCol: {
    gap: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    color: '#334155',
  },
  seeAllText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
  },
  rankingList: {
    gap: 10,
  },
  rankingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  rankBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  rankBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
  },
  rankingInfo: {
    flex: 1,
  },
  rankingTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  rankingMeta: {
    fontSize: 10,
    color: '#64748B',
  },
  rankingRight: {
    alignItems: 'flex-end',
  },
  rankingDuration: {
    fontSize: 10,
    color: '#64748B',
  },
  rankingStar: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
  },
  downloadPdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    backgroundColor: '#0F172A',
    borderRadius: 16,
    gap: 8,
    marginBottom: 16,
  },
  downloadPdfIcon: {
    fontSize: 16,
  },
  downloadPdfText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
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
