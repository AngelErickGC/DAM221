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

const AdminAgregarUsuarioScreen = ({
  onNavigateBack,
  onCreateUser,
  onNavigateProfile,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Miembro de comunidad (Prestador)');
  const [credits, setCredits] = useState(5);
  const [isActive, setIsActive] = useState(true);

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
          <Text style={styles.mainTitle}>Agregar Usuario</Text>
        </View>

        {/* 3. SUBIR FOTOGRAFÍA */}
        <View style={styles.uploadPhotoSection}>
          <TouchableOpacity style={styles.uploadCircle} activeOpacity={0.8}>
            <Text style={styles.uploadPersonIcon}>👤</Text>
            <View style={styles.cameraPillBadge}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.uploadTitle}>Subir fotografía</Text>
          <Text style={styles.uploadSubtitle}>JPG o PNG de máx. 5MB</Text>
        </View>

        {/* 4. FORMULARIO */}
        <View style={styles.formContainer}>
          {/* Nombre completo */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Nombre completo</Text>
            <View style={styles.inputBox}>
              <Text style={styles.fieldIcon}>👤</Text>
              <TextInput
                style={styles.textInput}
                value={name}
                onChangeText={setName}
                placeholder="Ej. Camila Morales"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Correo electrónico */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Correo electrónico</Text>
            <View style={styles.inputBox}>
              <Text style={styles.fieldIcon}>✉️</Text>
              <TextInput
                style={styles.textInput}
                value={email}
                onChangeText={setEmail}
                placeholder="nombre@correo.com"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Teléfono / Celular */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Teléfono / Celular</Text>
            <View style={styles.inputBox}>
              <Text style={styles.fieldIcon}>📞</Text>
              <TextInput
                style={styles.textInput}
                value={phone}
                onChangeText={setPhone}
                placeholder="+56 9 8765 4321"
                placeholderTextColor="#94A3B8"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Rol en el sistema */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Rol en el sistema</Text>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.fieldIcon}>👥</Text>
                <Text style={styles.selectText}>{role}</Text>
              </View>
              <Text style={styles.chevronIcon}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Créditos de bienvenida */}
          <View style={styles.fieldGroup}>
            <View style={styles.creditsLabelRow}>
              <Text style={styles.fieldLabel}>Créditos de bienvenida</Text>
              <Text style={styles.creditsHint}>🪙 1 crédito = 1 hora</Text>
            </View>
            <View style={styles.creditsCounterBox}>
              <View style={styles.counterLeft}>
                <Text style={styles.counterIcon}>🪙</Text>
                <Text style={styles.counterLabel}>Horas iniciales</Text>
              </View>
              <View style={styles.counterControls}>
                <TouchableOpacity
                  style={styles.counterBtn}
                  onPress={() => setCredits(Math.max(0, credits - 1))}
                >
                  <Text style={styles.counterBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.counterValue}>{credits}</Text>
                <TouchableOpacity
                  style={styles.counterBtn}
                  onPress={() => setCredits(credits + 1)}
                >
                  <Text style={styles.counterBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Estado de cuenta Activo */}
          <View style={styles.switchRowCard}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>
                Estado de cuenta <Text style={styles.activeTag}>Activo</Text>
              </Text>
              <Text style={styles.switchSubtitle}>
                Habilitar intercambio de tiempo inmediato
              </Text>
            </View>
            <Switch
              value={isActive}
              onValueChange={setIsActive}
              trackColor={{ false: '#CBD5E1', true: '#0284C7' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* BOTÓN CREAR USUARIO */}
          <TouchableOpacity
            style={styles.submitButtonContainer}
            onPress={() => onCreateUser && onCreateUser({ name, email, phone, role, credits, isActive })}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#0284C7', '#0EA5E9', '#EA580C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitGradient}
            >
              <Text style={styles.submitButtonText}>+ Crear usuario</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* CANCELAR */}
          <TouchableOpacity style={styles.cancelBtn} onPress={onNavigateBack}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminAgregarUsuarioScreen;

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
    marginBottom: 14,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  uploadPhotoSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EFF6FF',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  uploadPersonIcon: {
    fontSize: 28,
    color: '#0284C7',
  },
  cameraPillBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cameraIcon: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  uploadTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  uploadSubtitle: {
    fontSize: 11,
    color: '#64748B',
  },
  formContainer: {
    gap: 12,
  },
  fieldGroup: {
    marginBottom: 2,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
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
  creditsLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  creditsHint: {
    fontSize: 10.5,
    color: '#64748B',
  },
  creditsCounterBox: {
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
  counterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  counterIcon: {
    fontSize: 14,
  },
  counterLabel: {
    fontSize: 12.5,
    color: '#64748B',
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  counterBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
  },
  counterValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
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
  switchTextCol: {
    flex: 1,
  },
  switchTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  activeTag: {
    color: '#0284C7',
    fontWeight: '700',
  },
  switchSubtitle: {
    fontSize: 10.5,
    color: '#64748B',
  },
  submitButtonContainer: {
    borderRadius: 14,
    marginTop: 10,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  submitGradient: {
    height: 46,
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
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
});
