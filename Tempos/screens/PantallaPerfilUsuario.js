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

const UserProfileScreen = ({
  user,
  reviews = [],
  onNavigateEditProfile,
  onNavigateAddSkill,
  onNavigatePublishService,
  onNavigateCourseManagement,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Mi perfil y reputación</Text>

        <View style={styles.card}>
          <Text style={styles.name}>{user?.name || 'Daniela Ramírez'}</Text>
          <Text style={styles.meta}>{user?.email || 'daniela@correo.com'}</Text>
          <Text style={styles.bio}>{user?.bio || 'Miembro de Tempos.'}</Text>
          <TouchableOpacity style={styles.linkBtn} onPress={onNavigateEditProfile}>
            <Text style={styles.linkText}>Editar perfil</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.repCard}>
          <Text style={styles.sectionTitle}>Reputación</Text>
          <View style={styles.repRow}>
            <View style={styles.repBox}>
              <Text style={styles.repVal}>★ {user?.instructorRatingAvg || 'N/A'}</Text>
              <Text style={styles.repLbl}>Instructor ({user?.instructorRatingCount || 0})</Text>
            </View>
            <View style={styles.repBox}>
              <Text style={styles.repVal}>★ {user?.participantRatingAvg || 'N/A'}</Text>
              <Text style={styles.repLbl}>Participante ({user?.participantRatingCount || 0})</Text>
            </View>
            <View style={styles.repBox}>
              <Text style={styles.repVal}>{user?.coursesTaughtCount || 0}</Text>
              <Text style={styles.repLbl}>Impartidos</Text>
            </View>
          </View>
          {reviews.map((rv) => (
            <Text key={rv.id} style={styles.revItem}>★ {rv.rating}/5 — "{rv.comment}"</Text>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.btnPrimary} onPress={onNavigateCourseManagement}>
            <Text style={styles.btnWhite}>Gestionar mis cursos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOrange} onPress={onNavigatePublishService}>
            <Text style={styles.btnWhite}>+ Publicar curso</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.skillBtn} onPress={onNavigateAddSkill}>
          <Text style={styles.linkText}>+ Agregar habilidad</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserProfileScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 10 : 8 },
  container: { padding: 18 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 12 },
  name: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  bio: { fontSize: 12, color: '#334155', marginTop: 8 },
  linkBtn: { marginTop: 10 },
  linkText: { color: '#0284C7', fontWeight: '700', fontSize: 12 },
  repCard: { backgroundColor: '#F0F9FF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#BAE6FD', marginBottom: 14 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  repRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  repBox: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, alignItems: 'center' },
  repVal: { fontSize: 15, fontWeight: '800', color: '#0284C7' },
  repLbl: { fontSize: 10, color: '#64748B', marginTop: 2 },
  revItem: { fontSize: 11, color: '#334155', marginTop: 4 },
  actionRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  btnPrimary: { flex: 1, backgroundColor: '#0284C7', borderRadius: 12, paddingVertical: 11, alignItems: 'center' },
  btnOrange: { flex: 1, backgroundColor: '#EA580C', borderRadius: 12, paddingVertical: 11, alignItems: 'center' },
  btnWhite: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  skillBtn: { alignItems: 'center', paddingVertical: 8 },
});
