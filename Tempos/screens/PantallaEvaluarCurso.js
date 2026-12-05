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
import { LinearGradient } from 'expo-linear-gradient';

const EvaluateCourseScreen = ({ course, request, onSubmitEvaluation, onSkip }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Evaluación del curso</Text>

        <View style={styles.statusBanner}>
          <Text style={styles.statusTitle}>Curso finalizado</Text>
          <Text style={styles.courseName}>{course?.title || 'Curso completado'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tu calificación del instructor</Text>
          <Text style={styles.ratingBig}>★ {request?.instructorRating || 5}/5 estrellas</Text>
          <Text style={styles.commentBox}>
            "{request?.instructorComment || 'Excelente participación durante las sesiones.'}"
          </Text>
          {!!request?.instructorObservations && (
            <Text style={styles.obsText}>Observaciones: {request.instructorObservations}</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Califica al instructor (Opcional)</Text>
          <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <Text style={{ fontSize: 28, color: star <= rating ? '#F59E0B' : '#CBD5E1' }}>
                  ★
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="Comparte tu experiencia con el instructor..."
            value={comment}
            onChangeText={setComment}
          />
          <TouchableOpacity
            onPress={() => onSubmitEvaluation && onSubmitEvaluation(rating, comment)}
            activeOpacity={0.85}
          >
            <LinearGradient colors={['#0284C7', '#0EA5E9', '#EA580C']} style={styles.submitBtn}>
              <Text style={styles.submitText}>Enviar evaluación</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipBtn} onPress={onSkip}>
            <Text style={styles.skipText}>Recordar más tarde</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EvaluateCourseScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8,
  },
  container: { padding: 18 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  statusBanner: { backgroundColor: '#ECFDF5', borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: '#A7F3D0' },
  statusTitle: { fontSize: 12, fontWeight: '800', color: '#047857' },
  courseName: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginTop: 2 },
  card: { backgroundColor: '#F8FAFC', borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: '#E2E8F0' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 8 },
  ratingBig: { fontSize: 16, fontWeight: '800', color: '#D97706', marginBottom: 6 },
  commentBox: { fontSize: 12, color: '#334155', fontStyle: 'italic', marginBottom: 4 },
  obsText: { fontSize: 11, color: '#64748B' },
  starRow: { flexDirection: 'row', gap: 10, justifyContent: 'center', marginVertical: 10 },
  textArea: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', padding: 10, fontSize: 12, minHeight: 72, textAlignVertical: 'top', marginBottom: 12 },
  submitBtn: { height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  skipBtn: { alignItems: 'center', marginTop: 10 },
  skipText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
});
