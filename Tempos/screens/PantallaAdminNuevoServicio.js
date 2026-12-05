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
import { LinearGradient } from 'expo-linear-gradient';

const AdminNuevoServicioScreen = ({
  onNavigateBack,
  onPublishService,
  onNavigateProfile,
}) => {
  const [name, setName] = useState('ej. Taller de conversación en Inglés');
  const [category, setCategory] = useState('Idiomas & Traducción');
  const [provider, setProvider] = useState('Equipo Tempos Oficial (Institucional)');
  const [description, setDescription] = useState(
    'Describe el contenido, objetivos pedagógicos y prerrequisitos requeridos para los participantes...'
  );
  const [cost, setCost] = useState('1');
  const [capacity, setCapacity] = useState('5');
  const [modality, setModality] = useState('en-linea');
  const [publishImmediately, setPublishImmediately] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      {/* 1. CABECERA ADMIN */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: '/assets/aistudio/tempos_header_logo_4330c842.png' }}
          style={styles.headerLogo}
          resizeMode="contain"
        />

        <TouchableOpacity style={styles.adminAvatarButton} onPress={onNavigateProfile}>
          <Text style={styles.adminAvatarIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. TÍTULO */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Nuevo servicio</Text>
          <Text style={styles.subtitle}>
            Da de alta un servicio oficial o institucional en el catálogo de intercambio de tiempo.
          </Text>
        </View>

        {/* 3. FORMULARIO */}
        <View style={styles.formContainer}>
          {/* Nombre del servicio */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldLabel}>Nombre del servicio</Text>
              <Text style={styles.fieldTagRequired}>Obligatorio</Text>
            </View>
            <View style={styles.inputBox}>
              <Text style={styles.fieldIcon}>💼</Text>
              <TextInput
                style={styles.textInput}
                value={name}
                onChangeText={setName}
                placeholder="ej. Taller de conversación en Inglés"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Categoría temática */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldLabel}>Categoría temática</Text>
              <Text style={styles.fieldTagMuted}>Catálogo</Text>
            </View>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.fieldIcon}>🌐</Text>
                <Text style={styles.selectText}>{category}</Text>
              </View>
              <Text style={styles.chevronIcon}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Prestador asignado */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldLabel}>Prestador asignado</Text>
              <Text style={styles.fieldTagMuted}>Mentor / Usuario</Text>
            </View>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.fieldIcon}>👥</Text>
                <Text style={styles.selectText} numberOfLines={1}>{provider}</Text>
              </View>
              <Text style={styles.chevronIcon}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Descripción detallada */}
          <View style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldLabel}>Descripción detallada</Text>
              <Text style={styles.fieldTagMuted}>Max 300 letras</Text>
            </View>
            <View style={styles.textAreaBox}>
              <TextInput
                style={styles.textAreaInput}
                value={description}
                onChangeText={setDescription}
                multiline={true}
                numberOfLines={3}
                textAlignVertical="top"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Costo y Cupos máximos (2 columnas) */}
          <View style={styles.twoColsRow}>
            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Costo (horas)</Text>
              <View style={styles.inputMiniBox}>
                <Text style={styles.miniIcon}>⏱️</Text>
                <TextInput
                  style={styles.miniTextInput}
                  value={cost}
                  onChangeText={setCost}
                  keyboardType="numeric"
                />
                <Text style={styles.miniUnit}>créd./h</Text>
              </View>
            </View>

            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Cupos máx.</Text>
              <View style={styles.inputMiniBox}>
                <Text style={styles.miniIcon}>👥</Text>
                <TextInput
                  style={styles.miniTextInput}
                  value={capacity}
                  onChangeText={setCapacity}
                  keyboardType="numeric"
                />
                <Text style={styles.miniUnit}>plazas</Text>
              </View>
            </View>
          </View>

          {/* Modalidad de impartición (3 pestañas) */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Modalidad de impartición</Text>
            <View style={styles.modalityRow}>
              <TouchableOpacity
                style={[styles.modalityBtn, modality === 'en-linea' && styles.modalityBtnActive]}
                onPress={() => setModality('en-linea')}
              >
                <Text style={[styles.modalityIcon, modality === 'en-linea' && styles.modalityTextActive]}>💻</Text>
                <Text style={[styles.modalityText, modality === 'en-linea' && styles.modalityTextActive]}>En línea</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalityBtn, modality === 'presencial' && styles.modalityBtnActive]}
                onPress={() => setModality('presencial')}
              >
                <Text style={[styles.modalityIcon, modality === 'presencial' && styles.modalityTextActive]}>📍</Text>
                <Text style={[styles.modalityText, modality === 'presencial' && styles.modalityTextActive]}>Presencial</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalityBtn, modality === 'hibrida' && styles.modalityBtnActive]}
                onPress={() => setModality('hibrida')}
              >
                <Text style={[styles.modalityIcon, modality === 'hibrida' && styles.modalityTextActive]}>⇄</Text>
                <Text style={[styles.modalityText, modality === 'hibrida' && styles.modalityTextActive]}>Híbrida</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Switch Publicar de inmediato */}
          <View style={styles.switchRowCard}>
            <View style={styles.switchLeft}>
              <Text style={styles.switchIcon}>👁️</Text>
              <View>
                <Text style={styles.switchTitle}>Publicar de inmediato</Text>
                <Text style={styles.switchSubtitle}>Visible al instante en el feed</Text>
              </View>
            </View>
            <Switch
              value={publishImmediately}
              onValueChange={setPublishImmediately}
              trackColor={{ false: '#CBD5E1', true: '#0284C7' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* NOTA INFORMATIVA AZUL CON ESCUDO */}
          <View style={styles.infoBanner}>
            <Text style={styles.bannerShieldIcon}>🛡️</Text>
            <Text style={styles.bannerText}>
              Los servicios institucionales reciben la insignia de verificación azul y garantizan respaldo de créditos bajo la red solidaria Tempos.
            </Text>
          </View>

          {/* BOTÓN PUBLICAR SERVICIO */}
          <TouchableOpacity
            style={styles.submitButtonContainer}
            onPress={() => onPublishService && onPublishService({ name, category, provider, description, cost, capacity, modality, publishImmediately })}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#0284C7', '#0EA5E9', '#EA580C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitGradient}
            >
              <Text style={styles.submitButtonText}>⊕ Publicar servicio</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* CANCELAR Y DESCARTAR */}
          <TouchableOpacity style={styles.cancelBtn} onPress={onNavigateBack}>
            <Text style={styles.cancelText}>Cancelar y descartar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminNuevoServicioScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 14 : 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#0284C7',
    fontWeight: '300',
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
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
    lineHeight: 18,
  },
  formContainer: {
    gap: 12,
  },
  fieldGroup: {
    marginBottom: 2,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  fieldTagRequired: {
    fontSize: 10.5,
    color: '#64748B',
  },
  fieldTagMuted: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  fieldIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    paddingVertical: 0,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  selectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  selectText: {
    fontSize: 12.5,
    color: '#0F172A',
    fontWeight: '500',
  },
  chevronIcon: {
    fontSize: 15,
    color: '#94A3B8',
  },
  textAreaBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    height: 72,
  },
  textAreaInput: {
    flex: 1,
    fontSize: 12.5,
    color: '#0F172A',
    lineHeight: 18,
  },
  twoColsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colHalf: {
    flex: 1,
    gap: 6,
  },
  inputMiniBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
  },
  miniIcon: {
    fontSize: 13,
    marginRight: 6,
  },
  miniTextInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    fontWeight: '700',
    paddingVertical: 0,
  },
  miniUnit: {
    fontSize: 10.5,
    color: '#64748B',
  },
  modalityRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
  modalityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: 42,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalityBtnActive: {
    backgroundColor: '#0284C7',
    borderColor: '#0284C7',
  },
  modalityIcon: {
    fontSize: 13,
    color: '#64748B',
  },
  modalityText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#64748B',
  },
  modalityTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  switchRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginVertical: 4,
  },
  switchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchIcon: {
    fontSize: 16,
  },
  switchTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  switchSubtitle: {
    fontSize: 10.5,
    color: '#64748B',
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    padding: 12,
    gap: 10,
    alignItems: 'flex-start',
    marginVertical: 6,
  },
  bannerShieldIcon: {
    fontSize: 16,
  },
  bannerText: {
    flex: 1,
    fontSize: 11,
    color: '#0369A1',
    lineHeight: 16,
  },
  submitButtonContainer: {
    borderRadius: 14,
    marginTop: 6,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  submitGradient: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelBtn: {
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0284C7',
  },
});
