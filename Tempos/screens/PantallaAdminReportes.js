import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AdminReportesScreen = ({
  onNavigateTab,
  onNavigateStatistics,
  onNavigateProfile,
}) => {
  const [reportType, setReportType] = useState('Resumen de intercambios');
  const [period, setPeriod] = useState('Octubre 2026');
  const [format, setFormat] = useState('PDF');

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
          <Text style={styles.mainTitle}>Reportes y gráficas</Text>
          <Text style={styles.subtitle}>
            Genera reportes y visualiza estadísticas
          </Text>
        </View>

        {/* 3. CONTROL SEGMENTADO */}
        <View style={styles.segmentedContainer}>
          <TouchableOpacity style={[styles.segmentTab, styles.segmentTabActive]}>
            <Text style={[styles.segmentText, styles.segmentTextActive]}>
              Generar reportes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.segmentTab}
            onPress={onNavigateStatistics}
          >
            <Text style={styles.segmentText}>Estadísticas</Text>
          </TouchableOpacity>
        </View>

        {/* 4. SECCIÓN: GENERAR REPORTE */}
        <View style={styles.cardBox}>
          <Text style={styles.cardSectionTitle}>Generar reporte</Text>

          {/* Tipo de reporte */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Tipo de reporte</Text>
            <TouchableOpacity style={styles.selectField} activeOpacity={0.8}>
              <Text style={styles.selectValueText}>{reportType}</Text>
              <Text style={styles.selectChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Periodo */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Periodo</Text>
            <TouchableOpacity style={styles.selectField} activeOpacity={0.8}>
              <Text style={styles.selectValueText}>{period}</Text>
              <Text style={styles.selectChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Formato */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Formato</Text>
            <TouchableOpacity style={styles.selectField} activeOpacity={0.8}>
              <Text style={styles.selectValueText}>{format}</Text>
              <Text style={styles.selectChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* BOTÓN GENERAR REPORTE */}
          <TouchableOpacity style={styles.generateButton} activeOpacity={0.85}>
            <LinearGradient
              colors={['#0284C7', '#0EA5E9', '#EA580C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientBtn}
            >
              <Text style={styles.generateButtonText}>Generar reporte</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* 5. SECCIÓN: ESTADÍSTICAS DEL SISTEMA */}
        <View style={styles.statsHeaderRow}>
          <Text style={styles.statsTitle}>Estadísticas del sistema</Text>
          <Text style={styles.statsPeriod}>Periodo: Octubre 2026 ⌄</Text>
        </View>

        {/* 4 TARJETAS MÉTRICAS (2x2) */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <View style={styles.metricTop}>
              <Text style={styles.metricLabel}>Usuarios{'\n'}registrados</Text>
              <View style={[styles.metricIconCircle, { backgroundColor: '#E0F2FE' }]}>
                <Text style={styles.metricIcon}>👥</Text>
              </View>
            </View>
            <Text style={styles.metricValue}>120</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={styles.metricTop}>
              <Text style={styles.metricLabel}>Servicios{'\n'}publicados</Text>
              <View style={[styles.metricIconCircle, { backgroundColor: '#FFEDD5' }]}>
                <Text style={styles.metricIcon}>💼</Text>
              </View>
            </View>
            <Text style={styles.metricValue}>85</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={styles.metricTop}>
              <Text style={styles.metricLabel}>Intercambios{'\n'}realizados</Text>
              <View style={[styles.metricIconCircle, { backgroundColor: '#E0F2FE' }]}>
                <Text style={styles.metricIcon}>⇄</Text>
              </View>
            </View>
            <Text style={styles.metricValue}>240</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={styles.metricTop}>
              <Text style={styles.metricLabel}>Créditos{'\n'}generados</Text>
              <View style={[styles.metricIconCircle, { backgroundColor: '#DCFCE7' }]}>
                <Text style={styles.metricIcon}>🪙</Text>
              </View>
            </View>
            <Text style={styles.metricValue}>480</Text>
          </View>
        </View>

        {/* 6. GRÁFICA DE TENDENCIAS INTERCAMBIOS POR MES */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Intercambios por mes</Text>
          <View style={styles.chartContainer}>
            <View style={styles.chartYAxis}>
              <Text style={styles.axisLabel}>30</Text>
              <Text style={styles.axisLabel}>20</Text>
              <Text style={styles.axisLabel}>10</Text>
              <Text style={styles.axisLabel}>0</Text>
            </View>

            <View style={styles.lineArea}>
              <View style={styles.guideLine} />
              <View style={[styles.guideLine, { top: '33%' }]} />
              <View style={[styles.guideLine, { top: '66%' }]} />
              <View style={[styles.guideLine, { top: '100%' }]} />

              <View style={styles.trendRow}>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 20 }]} />
                  <Text style={styles.monthLabel}>Ene</Text>
                </View>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 35 }]} />
                  <Text style={styles.monthLabel}>Feb</Text>
                </View>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 55 }]} />
                  <Text style={styles.monthLabel}>Mar</Text>
                </View>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 45 }]} />
                  <Text style={styles.monthLabel}>Abr</Text>
                </View>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 50 }]} />
                  <Text style={styles.monthLabel}>May</Text>
                </View>
                <View style={styles.trendCol}>
                  <View style={[styles.dot, { bottom: 75 }]} />
                  <Text style={styles.monthLabel}>Jun</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 7. BARRA INFERIOR ADMIN */}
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

export default AdminReportesScreen;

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
  cardBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  cardSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  selectField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 42,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  selectValueText: {
    fontSize: 12.5,
    color: '#0F172A',
    fontWeight: '500',
  },
  selectChevron: {
    fontSize: 15,
    color: '#94A3B8',
  },
  generateButton: {
    borderRadius: 20,
    marginTop: 6,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  gradientBtn: {
    height: 44,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  statsPeriod: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  metricCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
  },
  metricTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 14,
  },
  metricIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricIcon: {
    fontSize: 13,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chartTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 14,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 120,
  },
  chartYAxis: {
    width: 24,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  axisLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  lineArea: {
    flex: 1,
    position: 'relative',
    paddingBottom: 20,
  },
  guideLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: '100%',
    alignItems: 'flex-end',
  },
  trendCol: {
    alignItems: 'center',
    position: 'relative',
    height: '100%',
    justifyContent: 'flex-end',
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0284C7',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  monthLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 4,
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
