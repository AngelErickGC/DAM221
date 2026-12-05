import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import PantallaIniciarSesion from './PantallaIniciarSesion';
import PantallaRegistro from './PantallaRegistro';
import PantallaRecuperarContrasena from './PantallaRecuperarContrasena';
import PantallaInicio from './PantallaInicio';
import PantallaBuscarServicios from './PantallaBuscarServicios';
import PantallaMisCreditos from './PantallaMisCreditos';
import PantallaPerfilUsuario from './PantallaPerfilUsuario';
import PantallaEditarPerfil from './PantallaEditarPerfil';
import PantallaAgregarHabilidad from './PantallaAgregarHabilidad';
import PantallaPublicarServicio from './PantallaPublicarServicio';
import PantallaGestionCursos from './PantallaGestionCursos';
import PantallaEvaluarCurso from './PantallaEvaluarCurso';
import PantallaFinalizarCurso from './PantallaFinalizarCurso';
import PantallaSolicitudEnviada from './PantallaSolicitudEnviada';
import PantallaCreditosInsuficientes from './PantallaCreditosInsuficientes';

import PantallaAdminPanel from './PantallaAdminPanel';
import PantallaAdminUsuarios from './PantallaAdminUsuarios';
import PantallaAdminAgregarUsuario from './PantallaAdminAgregarUsuario';
import PantallaAdminDetalleUsuario from './PantallaAdminDetalleUsuario';
import PantallaAdminAdministradores from './PantallaAdminAdministradores';
import PantallaAdminCrearAdmin from './PantallaAdminCrearAdmin';
import PantallaAdminEditarPermisos from './PantallaAdminEditarPermisos';
import PantallaAdminCategoriasServicios from './PantallaAdminCategoriasServicios';
import PantallaAdminNuevaCategoria from './PantallaAdminNuevaCategoria';
import PantallaAdminNuevoServicio from './PantallaAdminNuevoServicio';
import PantallaAdminCursos from './PantallaAdminCursos';
import PantallaAdminDetalleCurso from './PantallaAdminDetalleCurso';
import PantallaAdminIntercambios from './PantallaAdminIntercambios';
import PantallaAdminCreditos from './PantallaAdminCreditos';
import PantallaAdminReportes from './PantallaAdminReportes';
import PantallaAdminEstadisticas from './PantallaAdminEstadisticas';

const MOCK_USER = {
  id: 'u-1',
  name: 'Daniela Ramírez',
  email: 'daniela@tempos.app',
  phone: '555-123-4567',
  location: 'Ciudad de México',
  bio: 'Diseñadora UX y entusiasta del aprendizaje colaborativo.',
  role: 'usuario',
  credits: 8,
  isActive: true,
  isInstructor: true,
  instructorRatingAvg: '4.9',
  instructorRatingCount: 12,
  participantRatingAvg: '5.0',
  participantRatingCount: 7,
  coursesTaughtCount: 5,
};

const MOCK_ADMIN = {
  id: 'adm-1',
  name: 'Carlos Mendoza',
  email: 'admin@tempos.app',
  role: 'admin',
  isActive: true,
  adminPermissions: ['manage_users', 'manage_courses', 'view_reports'],
};

const MOCK_COURSE = {
  id: 'c-1',
  title: 'Introducción a Figma y Prototipado',
  description: 'Aprende a diseñar interfaces móviles desde cero.',
  credits: 2,
  maxParticipants: 10,
  scheduledDate: 'Sábado 10:00 AM',
  status: 'publicado',
  moderationStatus: 'pendiente',
};

const MOCK_REQUEST = {
  id: 'r-1',
  courseId: 'c-1',
  participantName: 'Luis García',
  message: 'Me gustaría aprender prototipado para mi proyecto escolar.',
  status: 'solicitud_pendiente',
  instructorRating: 5,
  instructorComment: 'Muy participativo y puntual en la sesión.',
};

const SCREEN_GROUPS = [
  {
    title: 'Usuario y Cursos',
    items: [
      { id: 'login', label: 'Iniciar sesión', file: 'PantallaIniciarSesion', Component: PantallaIniciarSesion },
      { id: 'register', label: 'Registro', file: 'PantallaRegistro', Component: PantallaRegistro },
      { id: 'forgot', label: 'Recuperar contraseña', file: 'PantallaRecuperarContrasena', Component: PantallaRecuperarContrasena },
      { id: 'home', label: 'Inicio', file: 'PantallaInicio', Component: PantallaInicio },
      { id: 'search', label: 'Buscar servicios', file: 'PantallaBuscarServicios', Component: PantallaBuscarServicios },
      { id: 'credits', label: 'Mis créditos', file: 'PantallaMisCreditos', Component: PantallaMisCreditos },
      { id: 'profile', label: 'Perfil de usuario', file: 'PantallaPerfilUsuario', Component: PantallaPerfilUsuario },
      { id: 'edit_profile', label: 'Editar perfil', file: 'PantallaEditarPerfil', Component: PantallaEditarPerfil },
      { id: 'add_skill', label: 'Agregar habilidad', file: 'PantallaAgregarHabilidad', Component: PantallaAgregarHabilidad },
      { id: 'publish', label: 'Publicar servicio', file: 'PantallaPublicarServicio', Component: PantallaPublicarServicio },
      { id: 'courses', label: 'Gestión de cursos', file: 'PantallaGestionCursos', Component: PantallaGestionCursos },
      { id: 'eval_course', label: 'Evaluar curso', file: 'PantallaEvaluarCurso', Component: PantallaEvaluarCurso },
      { id: 'finalize_course', label: 'Finalizar curso', file: 'PantallaFinalizarCurso', Component: PantallaFinalizarCurso },
      { id: 'request_sent', label: 'Solicitud enviada', file: 'PantallaSolicitudEnviada', Component: PantallaSolicitudEnviada },
      { id: 'no_credits', label: 'Créditos insuficientes', file: 'PantallaCreditosInsuficientes', Component: PantallaCreditosInsuficientes },
    ],
  },
  {
    title: 'Administración',
    items: [
      { id: 'admin_panel', label: 'Panel principal', file: 'PantallaAdminPanel', Component: PantallaAdminPanel },
      { id: 'admin_users', label: 'Usuarios', file: 'PantallaAdminUsuarios', Component: PantallaAdminUsuarios },
      { id: 'admin_add_user', label: 'Agregar usuario', file: 'PantallaAdminAgregarUsuario', Component: PantallaAdminAgregarUsuario },
      { id: 'admin_user_detail', label: 'Detalle de usuario', file: 'PantallaAdminDetalleUsuario', Component: PantallaAdminDetalleUsuario },
      { id: 'admin_managers', label: 'Administradores', file: 'PantallaAdminAdministradores', Component: PantallaAdminAdministradores },
      { id: 'admin_create_admin', label: 'Crear administrador', file: 'PantallaAdminCrearAdmin', Component: PantallaAdminCrearAdmin },
      { id: 'admin_perms', label: 'Editar permisos', file: 'PantallaAdminEditarPermisos', Component: PantallaAdminEditarPermisos },
      { id: 'admin_cats', label: 'Categorías y servicios', file: 'PantallaAdminCategoriasServicios', Component: PantallaAdminCategoriasServicios },
      { id: 'admin_new_cat', label: 'Nueva categoría', file: 'PantallaAdminNuevaCategoria', Component: PantallaAdminNuevaCategoria },
      { id: 'admin_new_svc', label: 'Nuevo servicio', file: 'PantallaAdminNuevoServicio', Component: PantallaAdminNuevoServicio },
      { id: 'admin_courses', label: 'Cursos (Admin)', file: 'PantallaAdminCursos', Component: PantallaAdminCursos },
      { id: 'admin_course_detail', label: 'Detalle de curso', file: 'PantallaAdminDetalleCurso', Component: PantallaAdminDetalleCurso },
      { id: 'admin_exchanges', label: 'Intercambios', file: 'PantallaAdminIntercambios', Component: PantallaAdminIntercambios },
      { id: 'admin_credits', label: 'Créditos (Admin)', file: 'PantallaAdminCreditos', Component: PantallaAdminCreditos },
      { id: 'admin_reports', label: 'Reportes', file: 'PantallaAdminReportes', Component: PantallaAdminReportes },
      { id: 'admin_stats', label: 'Estadísticas', file: 'PantallaAdminEstadisticas', Component: PantallaAdminEstadisticas },
    ],
  },
];

export default function MenuScreen() {
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selectedId) {
        setSelectedId(null);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [selectedId]);

  const goBack = () => setSelectedId(null);

  if (selectedId) {
    const allItems = SCREEN_GROUPS.flatMap((g) => g.items);
    const active = allItems.find((item) => item.id === selectedId);
    const ActiveScreen = active?.Component;

    if (!ActiveScreen) {
      return null;
    }

    const previewProps = {
      onGoBack: goBack,
      onNavigateBack: goBack,
      onSkip: goBack,
      onNavigateHome: goBack,
      user: MOCK_USER,
      currentUser: MOCK_ADMIN,
      admin: MOCK_ADMIN,
      admins: [MOCK_ADMIN],
      users: [MOCK_USER],
      logs: [{ id: 'l-1', action: 'Aprobó curso', adminName: 'Carlos Mendoza', details: MOCK_COURSE.title }],
      anomalies: [],
      course: MOCK_COURSE,
      courses: [MOCK_COURSE],
      instructor: MOCK_USER,
      instructorName: MOCK_USER.name,
      participants: [MOCK_USER],
      request: MOCK_REQUEST,
      requests: [MOCK_REQUEST],
      acceptedRequests: [MOCK_REQUEST],
      reviews: [{ id: 'rv-1', rating: 5, comment: 'Excelente explicación y paciencia.' }],
    };

    return (
      <View style={styles.screenWrapper}>
        <ActiveScreen {...previewProps} />
        <TouchableOpacity style={styles.floatingBackBtn} onPress={goBack} activeOpacity={0.85}>
          <Text style={styles.floatingBackText}>← Menú</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const normalized = query.trim().toLowerCase();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <View style={styles.header}>
        <Text style={styles.title}>Tempos — Pantallas</Text>
        <Text style={styles.subtitle}>Toca cualquier pantalla para visualizarla</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o archivo..."
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {SCREEN_GROUPS.map((group) => {
          const filtered = group.items.filter(
            (item) =>
              !normalized ||
              item.label.toLowerCase().includes(normalized) ||
              item.file.toLowerCase().includes(normalized)
          );

          if (filtered.length === 0) {
            return null;
          }

          return (
            <View key={group.title} style={styles.group}>
              <Text style={styles.groupTitle}>
                {group.title} ({filtered.length})
              </Text>
              {filtered.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.itemCard}
                  onPress={() => setSelectedId(item.id)}
                  activeOpacity={0.75}
                >
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemLabel}>{item.label}</Text>
                    <Text style={styles.itemFile}>{item.file}.js</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 8 : 8,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  group: {
    marginBottom: 20,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0284C7',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  itemInfo: {
    flex: 1,
    paddingRight: 8,
  },
  itemLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  itemFile: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    color: '#94A3B8',
    fontWeight: '600',
  },
  screenWrapper: {
    flex: 1,
  },
  floatingBackBtn: {
    position: 'absolute',
    right: 16,
    bottom: 92,
    backgroundColor: 'rgba(15, 23, 42, 0.88)',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 999,
  },
  floatingBackText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
