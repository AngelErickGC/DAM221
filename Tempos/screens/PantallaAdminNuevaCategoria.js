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

const ICON_OPTIONS = ['🗣️', '💻', '🎨', '📷', '🎵'];
const COLOR_OPTIONS = ['#0284C7', '#0EA5E9', '#854D0E', '#DC2626', '#EA580C'];

const AdminNuevaCategoriaScreen = ({
  onNavigateBack,
  onSaveCategory,
  onNavigateProfile,
}) => {
  const [name, setName] = useState('Idiomas y Lenguaje');
  const [selectedIcon, setSelectedIcon] = useState('🗣️');
  const [selectedColor, setSelectedColor] = useState('#0284C7');
  const [description, setDescription] = useState('Intercambio de conversación y gramática');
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
          <Text style={styles.mainTitle}>Nueva Categoría</Text>
        </View>

        {/* 3. VISTA PREVIA EN TIEMPO REAL */}
        <View style={styles.previewSection}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewTag}>VISTA PREVIA EN TIEMPO REAL</Text>
            <Text style={styles.previewStatusBadge}>
              {isActive ? '● Activa' : '○ Inactiva'}
            </Text>
          </View>

          <View style={styles.previewCard}>
            <View style={[styles.previewIconBox, { backgroundColor: selectedColor }]}>
              <Text style={styles.previewIconText}>{selectedIcon}</Text>
            </View>
            <View style={styles.previewInfo}>
              <Text style={styles.previewName}>{name || 'Nombre de la categoría'}</Text>
              <Text style={styles.previewDesc} numberOfLines={1}>
                {description || 'Descripción...'}
              </Text>
            </View>
            <Text style={styles.previewChevron}>›</Text>
          </View>
        </View>

        {/* 4. FORMULARIO */}
        <View style={styles.formContainer}>
          {/* Nombre de la categoría */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Nombre de la categoría</Text>
            <View style={styles.inputBox}>
              <Text style={styles.fieldIcon}>🏷️</Text>
              <TextInput
                style={styles.textInput}
                value={name}
                onChangeText={setName}
                placeholder="Ej. Idiomas y Lenguaje"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Ícono representativo */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Ícono representativo</Text>
            <View style={styles.optionsRow}>
              {ICON_OPTIONS.map((icon) => (
                <TouchableOpacity
                  key={icon}
                  style={[
                    styles.iconOption,
                    selectedIcon === icon && styles.iconOptionSelected,
                  ]}
                  onPress={() => setSelectedIcon(icon)}
                >
                  <Text style={styles.optionEmoji}>{icon}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Color distintivo */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Color distintivo</Text>
            <View style={styles.optionsRow}>
              {COLOR_OPTIONS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: color },
                    selectedColor === color && styles.colorCircleSelected,
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>
          </View>

          {/* Descripción */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Descripción</Text>
            <View style={styles.textAreaBox}>
              <TextInput
                style={styles.textAreaInput}
                value={description}
                onChangeText={setDescription}
                placeholder="Intercambio de conversación y gramática..."
                placeholderTextColor="#94A3B8"
                multiline={true}
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Switch Activa para intercambios */}
          <View style={styles.switchRowCard}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Activa para intercambios</Text>
              <Text style={styles.switchSubtitle}>
                Visible de inmediato en el catálogo
              </Text>
            </View>
            <Switch
              value={isActive}
              onValueChange={setIsActive}
              trackColor={{ false: '#CBD5E1', true: '#0284C7' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* BOTÓN GUARDAR CATEGORÍA */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => onSaveCategory && onSaveCategory({ name, selectedIcon, selectedColor, description, isActive })}
            activeOpacity={0.85}
          >
            <Text style={styles.saveButtonText}>Guardar categoría</Text>
          </TouchableOpacity>

          {/* BOTÓN CANCELAR */}
          <TouchableOpacity style={styles.cancelButton} onPress={onNavigateBack}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminNuevaCategoriaScreen;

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
  previewSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 16,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  previewTag: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5,
  },
  previewStatusBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  previewIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  previewIconText: {
    fontSize: 18,
  },
  previewInfo: {
    flex: 1,
  },
  previewName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  previewDesc: {
    fontSize: 11,
    color: '#64748B',
  },
  previewChevron: {
    fontSize: 16,
    color: '#94A3B8',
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
  optionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  iconOption: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOptionSelected: {
    borderColor: '#0284C7',
    backgroundColor: '#F0F9FF',
    borderWidth: 1.5,
  },
  optionEmoji: {
    fontSize: 18,
  },
  colorCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  colorCircleSelected: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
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
  switchSubtitle: {
    fontSize: 10.5,
    color: '#64748B',
  },
  saveButton: {
    height: 46,
    backgroundColor: '#0284C7',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelButton: {
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
});
