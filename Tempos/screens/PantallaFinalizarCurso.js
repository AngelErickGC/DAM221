import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const FinalizeCourseScreen = ({ course, acceptedRequests = [], onConfirmFinalize, onGoBack }) => {
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [evaluations, setEvaluations] = useState(() =>
    acceptedRequests.map((r) => ({
      requestId: r.id,
      participantName: r.participantName || 'Participante',
      participationConfirmed: true,
      rating: 5,
      comment: '',
      observations: '',
    }))
  );

  const updateEval = (idx, patch) => {
    setEvaluations((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoBack}>
          <Text style={styles.backText}>‹ Volver</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Finalizar curso</Text>
        <View style={styles.courseCard}>
          <Text style={styles.courseName}>{course?.title || 'Curso Tempos'}</Text>
          <Text style={styles.courseDesc}>{course?.description}</Text>
          <Text style={styles.courseMeta}>
            Créditos por participante confirmado: {course?.credits || 1}
          </Text>
        </View>

        {evaluations.map((ev, idx) => (
          <View key={ev.requestId} style={styles.evalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.partName}>{ev.participantName}</Text>
              <TouchableOpacity
                onPress={() => updateEval(idx, { participationConfirmed: !ev.participationConfirmed })}
              >
                <Text style={ev.participationConfirmed ? styles.badgeOk : styles.badgeNo}>
                  {ev.participationConfirmed ? 'Asistió ✓' : 'No asistió'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.starRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => updateEval(idx, { rating: star })}>
                  <Text style={{ fontSize: 22, color: star <= ev.rating ? '#F59E0B' : '#CBD5E1' }}>
                    ★
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Comentario individual para el participante..."
              value={ev.comment}
              onChangeText={(txt) => updateEval(idx, { comment: txt })}
            />
            <TextInput
              style={styles.input}
              placeholder="Observaciones de desempeño..."
              value={ev.observations}
              onChangeText={(txt) => updateEval(idx, { observations: txt })}
            />
          </View>
        ))}

        <TouchableOpacity onPress={() => setConfirmVisible(true)} activeOpacity={0.85}>
          <LinearGradient colors={['#0284C7', '#0EA5E9', '#EA580C']} style={styles.submitBtn}>
            <Text style={styles.submitText}>Cerrar curso y liquidar créditos</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>¿Confirmar finalización?</Text>
            <Text style={styles.modalDesc}>
              El curso pasará a estado Finalizado (irreversible) y se liquidarán los créditos.
            </Text>
            <View style={styles.rowGap}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setConfirmVisible(false)}>
                <Text style={styles.cancelText}>Revisar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={() => {
                  setConfirmVisible(false);
                  onConfirmFinalize && onConfirmFinalize(evaluations);
                }}
              >
                <Text style={styles.submitText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default FinalizeCourseScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8,
  },
  container: { padding: 16 },
  backText: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  courseCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: '#E2E8F0' },
  courseName: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  courseDesc: { fontSize: 12, color: '#64748B', marginVertical: 4 },
  courseMeta: { fontSize: 12, fontWeight: '700', color: '#0284C7' },
  evalCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  partName: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  badgeOk: { fontSize: 11, fontWeight: '700', color: '#059669', backgroundColor: '#ECFDF5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeNo: { fontSize: 11, fontWeight: '700', color: '#E11D48', backgroundColor: '#FFF1F2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  starRow: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 10, fontSize: 12, marginBottom: 8 },
  submitBtn: { height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  submitText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,0.5)', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A', marginBottom: 6 },
  modalDesc: { fontSize: 12, color: '#475569', marginBottom: 16 },
  rowGap: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, backgroundColor: '#F1F5F9', borderRadius: 20, paddingVertical: 10, alignItems: 'center' },
  cancelText: { color: '#334155', fontWeight: '700', fontSize: 13 },
  confirmBtn: { flex: 1, backgroundColor: '#0284C7', borderRadius: 20, paddingVertical: 10, alignItems: 'center' },
});
