
//TextInputAlert
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView, Button } from 'react-native';

export default function TextInputScreen() {
  // Estados para guardar lo que el usuario va escribiendo en cada input
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [password, setPassword] = useState('');
  const [comentario, setComentario] = useState('');

  // Función para mostrar una alerta sencilla con título y mensaje
  const alertaSimple = () => {
    Alert.alert('Hola', '¡Teto word of the day!');
  };

  // Función para alerta con dos botones (array de opciones)
  const alertaDosBotones = () => {
    Alert.alert('Confirmar', '¿Desea continuar?', [
      { text: 'Cancelar' },
      { text: 'Aceptar' },
    ]);
  };

  // Muestra el nombre que se escribió, o un mensaje si está vacío
  const mostrarNombre = () => {
    Alert.alert('Tu nombre', nombre === '' ? 'No escribiste nada' : nombre);
  };

  return (
    // ScrollView para que se pueda desplazar en caso de que el teclado tape algo
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>TextInput y Alert</Text>

      <Text style={styles.subtitulo}>1. TextInput básico</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe tu nombre"
        value={nombre} // El valor del input es el estado
        onChangeText={setNombre} // Cada que escribes, se actualiza el estado
      />
      <Text> Escribiste: {nombre}</Text>

      <Text style={styles.subtitulo}>2. Teclado numérico</Text>
      <TextInput
        style={styles.input}
        placeholder="Edad"
        keyboardType="numeric" // Abre el teclado de números
        maxLength={3} // Solo permite 3 caracteres
        value={edad}
        onChangeText={setEdad}
      />

      <Text style={styles.subtitulo}>3. Contraseña: (secureTextEntry)</Text>
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry={true} // Oculta el texto con puntitos
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.subtitulo}>4. Varias Líneas</Text>
      <TextInput
        style={[styles.input, styles.grande]} // Le añado una altura extra
        placeholder="Escribe un comentario"
        multiline={true} // Permite varias líneas
        numberOfLines={4} // Sugiere 4 líneas de altura
        value={comentario}
        onChangeText={setComentario}
      />

      <Text style={styles.subtitulo}>Ejemplos de Alert</Text>

      <View style={styles.boton}>
        <Button title="Alerta simple" onPress={alertaSimple} />
      </View>
      <View style={styles.boton}>
        <Button title="Alerta con dos botones" onPress={alertaDosBotones} />
      </View>
      <View style={styles.boton}>
        <Button title="Mostrar mi nombre" onPress={mostrarNombre} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  grande: { height: 90, textAlignVertical: 'top' }, // Altura extra para el multilínea
  boton: { marginBottom: 10 },
});