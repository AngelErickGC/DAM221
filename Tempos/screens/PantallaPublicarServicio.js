import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const PublishServiceScreen = ({
  onNavigateBack,
  onPublishSuccess,
  onNavigateHome,
  onNavigateSearch,
  onNavigateCredits,
  onNavigateProfile,
}) => {
  const [title, setTitle] = useState('Clases de inglés');
  const [category, setCategory] = useState('Idiomas');
  const [description, setDescription] = useState(
    'Clases personalizadas de inglés enfocadas en conversación, gramática y preparación para exámenes.'
  );
  const [credits, setCredits] = useState('2');
  const [modality, setModality] = useState('En línea');
  const [availability, setAvailability] = useState('Lunes, Miércoles y Viernes');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      {/* 1. CABECERA */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack || onNavigateProfile}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: '/assets/aistudio/tempos_header_logo_4330c842.png' }}
          style={styles.logo}
          resizeMode="contain"
        />

        <TouchableOpacity style={styles.avatarButton} onPress={onNavigateProfile}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
            }}
            style={styles.avatarImage}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. TÍTULO */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Publicar servicio</Text>
          <Text style={styles.subtitle}>
            Comparte un servicio que puedas ofrecer.
          </Text>
        </View>

        {/* 3. FORMULARIO */}
        <View style={styles.formContainer}>
          {/* Título del servicio */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Título del servicio</Text>
            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>💼</Text>
              <TextInput
                style={styles.textInput}
                value={title}
                onChangeText={setTitle}
                placeholder="Ej. Taller de programación básica"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Categoría */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Categoría</Text>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.inputIcon}>🌐</Text>
                <Text style={styles.selectText}>{category}</Text>
              </View>
              <Text style={styles.dropdownChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Descripción */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Descripción</Text>
            <View style={styles.textAreaBox}>
              <TextInput
                style={styles.textAreaInput}
                value={description}
                onChangeText={setDescription}
                placeholder="Detalla los temas, objetivos y dinámica del servicio..."
                placeholderTextColor="#94A3B8"
                multiline={true}
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Créditos por hora */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Créditos por hora</Text>
            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>🪙</Text>
              <TextInput
                style={styles.textInput}
                value={credits}
                onChangeText={setCredits}
                keyboardType="numeric"
                placeholder="1"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Modalidad */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Modalidad</Text>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.inputIcon}>💻</Text>
                <Text style={styles.selectText}>{modality}</Text>
              </View>
              <Text style={styles.dropdownChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Disponibilidad */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Disponibilidad</Text>
            <TouchableOpacity style={styles.selectBox} activeOpacity={0.8}>
              <View style={styles.selectLeft}>
                <Text style={styles.inputIcon}>📅</Text>
                <Text style={styles.selectText}>{availability}</Text>
              </View>
              <Text style={styles.dropdownChevron}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* BOTÓN PUBLICAR SERVICIO */}
          <TouchableOpacity
            style={styles.publishButton}
            onPress={() => onPublishSuccess && onPublishSuccess()}
            activeOpacity={0.85}
          >
            <Text style={styles.publishButtonText}>Publicar servicio</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 4. BARRA DE NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateHome}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateSearch}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🔍</Text>
          <Text style={styles.tabLabel}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateCredits}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>🪙</Text>
          <Text style={styles.tabLabel}>Créditos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={onNavigateProfile}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabIcon, styles.tabIconActive]}>👤</Text>
          <Text style={[styles.tabLabel, styles.tabLabelActive]}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default PublishServiceScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 12 : 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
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
  logo: {
    width: 120,
    height: 26,
  },
  avatarButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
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
  },
  formContainer: {
    gap: 12,
  },
  fieldGroup: {
    marginBottom: 2,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  selectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectText: {
    fontSize: 13,
    color: '#0F172A',
    fontWeight: '500',
  },
  dropdownChevron: {
    fontSize: 16,
    color: '#94A3B8',
  },
  inputIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
    paddingVertical: 0,
  },
  textAreaBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    height: 80,
  },
  textAreaInput: {
    flex: 1,
    fontSize: 12.5,
    color: '#0F172A',
    lineHeight: 18,
  },
  publishButton: {
    height: 48,
    backgroundColor: '#0284C7',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  publishButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomNav: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 4,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabIcon: {
    fontSize: 18,
    color: '#94A3B8',
    marginBottom: 2,
  },
  tabIconActive: {
    color: '#0284C7',
  },
  tabLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#0284C7',
    fontWeight: '700',
  },
});
