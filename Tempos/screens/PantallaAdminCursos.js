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

const AdminCoursesScreen = ({ courses = [], onOpenDetail, onGoBack }) => {
  const [filter, setFilter] = useState('todos');

  const filtered = courses.filter((c) => {
    if (filter === 'pendientes') return c.moderationStatus === 'pendiente';
    if (filter === 'finalizados') return c.status === 'finalizado';
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoBack}>
          <Text style={styles.back}>‹ Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Gestión de cursos</Text>

        <View style={styles.filterRow}>
          {['todos', 'pendientes', 'finalizados'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, filter === f && styles.chipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.map((course) => (
          <View key={course.id} style={styles.card}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.meta}>
              Estado: {course.status} · Moderación: {course.moderationStatus}
            </Text>
            <TouchableOpacity
              style={styles.reviewBtn}
              onPress={() => onOpenDetail && onOpenDetail(course.id)}
            >
              <Text style={styles.reviewText}>Revisar curso</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminCoursesScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 16 },
  back: { color: '#0284C7', fontWeight: '700', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#0284C7', borderColor: '#0284C7' },
  chipText: { fontSize: 11, fontWeight: '700', color: '#64748B', textTransform: 'capitalize' },
  chipTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  courseTitle: { fontSize: 14, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 11, color: '#64748B', marginVertical: 6 },
  reviewBtn: { backgroundColor: '#0284C7', borderRadius: 10, paddingVertical: 8, alignItems: 'center' },
  reviewText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
});
