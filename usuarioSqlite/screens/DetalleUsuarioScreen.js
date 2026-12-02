import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { borrarUsuarioService } from '../src/services/usuariosService';

export default function DetalleUsuarioScreen() {
  const { id, nombre, email, telefono } = useLocalSearchParams();
  const [modalVisible, setModalVisible] = useState(false);

  const irAActualizar = () => {
    router.push({
      pathname: "/actualiza",
      params: { id, nombre, email, telefono },
    });
  };

  const eliminar = async () => {
    await borrarUsuarioService(Number(id));
    setModalVisible(false);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Detalles del Usuario</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.valor}>{nombre}</Text>
        <View style={styles.linea} />

        <Text style={styles.label}>Email</Text>
        <Text style={styles.valor}>{email}</Text>
        <View style={styles.linea} />

        <Text style={styles.label}>Teléfono</Text>
        <Text style={styles.valor}>{telefono}</Text>
        <View style={styles.linea} />

        <View style={styles.contenedorBotones}>
          <Pressable style={styles.botonActualizar} onPress={irAActualizar}>
            <Text style={styles.textoBotonActualizar}>Actualizar</Text>
          </Pressable>

          <Pressable style={styles.botonEliminar} onPress={() => setModalVisible(true)}>
            <Text style={styles.textoBotonEliminar}>Eliminar</Text>
          </Pressable>
        </View>
      </View>

      <Modal visible={modalVisible} transparent={true} animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalFondo}>
          <View style={styles.modalContenido}>
            <Text style={styles.modalTitulo}>Confirmar eliminación</Text>
            <Text style={styles.modalTexto}>¿Seguro que quieres eliminar a {nombre}?</Text>

            <View style={styles.modalBotones}>
              <Pressable style={styles.botonCancelar} onPress={() => setModalVisible(false)}>
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </Pressable>
              <Pressable style={styles.botonConfirmar} onPress={eliminar}>
                <Text style={styles.textoConfirmar}>Sí, eliminar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 20 },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#1F2937', marginBottom: 25 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 15, padding: 25, elevation: 5,
    shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 5, shadowOffset: { width: 0, height: 3 },
  },
  label: { fontSize: 14, color: '#6B7280', marginBottom: 5 },
  valor: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  linea: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 18 },
  contenedorBotones: { marginTop: 25, alignItems: 'center', gap: 10 },
  botonActualizar: { backgroundColor: '#FACC15', paddingVertical: 10, borderRadius: 8, alignItems: 'center', width: 140 },
  textoBotonActualizar: { color: '#1F2937', fontSize: 14, fontWeight: 'bold' },
  botonEliminar: { backgroundColor: '#DC2626', paddingVertical: 10, borderRadius: 8, alignItems: 'center', width: 140 },
  textoBotonEliminar: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  modalFondo: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContenido: { width: '85%', backgroundColor: '#FFFFFF', borderRadius: 15, padding: 25, alignItems: 'center' },
  modalTitulo: { fontSize: 22, fontWeight: 'bold', color: '#DC2626', marginBottom: 15 },
  modalTexto: { fontSize: 16, color: '#4B5563', textAlign: 'center', marginBottom: 25 },
  modalBotones: { flexDirection: 'row', gap: 15 },
  botonCancelar: { backgroundColor: '#E5E7EB', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  textoCancelar: { color: '#1F2937', fontWeight: 'bold' },
  botonConfirmar: { backgroundColor: '#DC2626', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  textoConfirmar: { color: '#FFFFFF', fontWeight: 'bold' },
});