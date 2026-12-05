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

const AdminCourseDetailScreen = ({ course, instructor, participants = [], onModerate, onGoBack }) => {
  const [reason, setReason] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoBack}>
          <Text style={styles.back}>‹ Volver a cursos</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Revisión de curso</Text>

        <View style={styles.card}>
          <Text style={styles.courseTitle}>{course?.title}</Text>
          <Text style={styles.meta}>{course?.description}</Text>
          <Text style={styles.meta}>Instructor: {instructor?.name} · Créditos: {course?.credits}</Text>
          <Text style={styles.meta}>Inscritos: {participants.length} / {course?.maxParticipants}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Motivo de moderación (opcional)</Text>
          <TextInput style={styles.input} value={reason} onChangeText={setReason} placeholder="Observación administrativa..." />
          <View style={styles.btnGrid}>
            <TouchableOpacity style={styles.okBtn} onPress={() => onModerate && onModerate(course.id, 'aprobado', reason)}>
              <Text style={styles.btnText}>Aprobar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.badBtn} onPress={() => onModerate && onModerate(course.id, 'rechazado', reason)}>
              <Text style={styles.btnText}>Rechazar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.warnBtn} onPress={() => onModerate && onModerate(course.id, 'suspendido', reason)}>
              <Text style={styles.btnText}>Suspender</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.offBtn} onPress={() => onModerate && onModerate(course.id, 'desactivado', reason)}>
              <Text style={styles.btnText}>Desactivar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminCourseDetailScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  courseTitle: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  label: { fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 4 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 10, fontSize: 12, marginBottom: 10 },
  btnGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  okBtn: { flexBasis: '48%', backgroundColor: '#059669', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  badBtn: { flexBasis: '48%', backgroundColor: '#E11D48', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  warnBtn: { flexBasis: '48%', backgroundColor: '#D97706', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  offBtn: { flexBasis: '48%', backgroundColor: '#334155', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
});
