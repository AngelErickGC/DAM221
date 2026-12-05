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

const CourseManagementScreen = ({
  courses = [],
  requests = [],
  onDecideRequest,
  onTransitionStatus,
  onOpenFinalize,
  onOpenEvaluate,
  onGoBack,
}) => {
  const [roleTab, setRoleTab] = useState('instructor');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onGoBack}>
            <Text style={styles.backText}>‹ Volver</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gestión de cursos</Text>
          <View style={{ width: 50 }} />
        </View>

        <View style={styles.segment}>
          <TouchableOpacity
            style={[styles.segBtn, roleTab === 'instructor' && styles.segBtnActive]}
            onPress={() => setRoleTab('instructor')}
          >
            <Text style={[styles.segText, roleTab === 'instructor' && styles.segTextActive]}>
              Como Instructor
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segBtn, roleTab === 'participante' && styles.segBtnActive]}
            onPress={() => setRoleTab('participante')}
          >
            <Text style={[styles.segText, roleTab === 'participante' && styles.segTextActive]}>
              Mis Solicitudes
            </Text>
          </TouchableOpacity>
        </View>

        {roleTab === 'instructor'
          ? courses.map((course) => (
              <View key={course.id} style={styles.card}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.meta}>Estado: {course.status} · {course.credits} créditos</Text>

                {requests
                  .filter((r) => r.courseId === course.id && r.status === 'solicitud_pendiente')
                  .map((req) => (
                    <View key={req.id} style={styles.reqBox}>
                      <Text style={styles.reqText}>{req.message}</Text>
                      <View style={styles.actionRow}>
                        <TouchableOpacity
                          style={styles.acceptBtn}
                          onPress={() => onDecideRequest && onDecideRequest(req.id, 'aceptar')}
                        >
                          <Text style={styles.btnWhite}>Aceptar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.rejectBtn}
                          onPress={() => onDecideRequest && onDecideRequest(req.id, 'rechazar')}
                        >
                          <Text style={styles.btnRose}>Rechazar</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}

                {(course.status === 'programado' || course.status === 'en_progreso') && (
                  <TouchableOpacity
                    style={styles.finalizeBtn}
                    onPress={() => onOpenFinalize && onOpenFinalize(course.id)}
                  >
                    <Text style={styles.btnWhite}>Finalizar y evaluar participantes</Text>
                  </TouchableOpacity>
                )}

                {course.status === 'solicitudes_abiertas' && (
                  <TouchableOpacity
                    style={styles.statusBtn}
                    onPress={() => onTransitionStatus && onTransitionStatus(course.id, 'programado')}
                  >
                    <Text style={styles.btnBlue}>Programar curso</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))
          : requests.map((req) => (
              <View key={req.id} style={styles.card}>
                <Text style={styles.courseTitle}>Solicitud #{req.id}</Text>
                <Text style={styles.meta}>Estado: {req.status}</Text>
                {req.status === 'solicitud_aceptada' && !req.participantEvaluatedInstructor && (
                  <TouchableOpacity
                    style={styles.statusBtn}
                    onPress={() => onOpenEvaluate && onOpenEvaluate(req.courseId)}
                  >
                    <Text style={styles.btnBlue}>Evaluar curso e instructor</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CourseManagementScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8,
  },
  container: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  backText: { color: '#0284C7', fontWeight: '700', fontSize: 15 },
  headerTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  segment: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 4, marginBottom: 14 },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  segBtnActive: { backgroundColor: '#0284C7' },
  segText: { fontSize: 12, fontWeight: '700', color: '#64748B' },
  segTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  courseTitle: { fontSize: 14, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 4, marginBottom: 8 },
  reqBox: { backgroundColor: '#F8FAFC', padding: 10, borderRadius: 10, marginTop: 6 },
  reqText: { fontSize: 12, color: '#334155', marginBottom: 8 },
  actionRow: { flexDirection: 'row', gap: 8 },
  acceptBtn: { flex: 1, backgroundColor: '#059669', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  rejectBtn: { flex: 1, backgroundColor: '#FFF1F2', paddingVertical: 8, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#FECDD3' },
  finalizeBtn: { backgroundColor: '#EA580C', paddingVertical: 10, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  statusBtn: { backgroundColor: '#E0F2FE', paddingVertical: 9, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  btnWhite: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  btnRose: { color: '#E11D48', fontWeight: '700', fontSize: 12 },
  btnBlue: { color: '#0284C7', fontWeight: '700', fontSize: 12 },
});
