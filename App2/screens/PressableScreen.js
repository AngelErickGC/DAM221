import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, Switch } from 'react-native';

export default function PressableScreen() {
  // Estado para cambiar el texto según la acción del usuario
  const [mensaje, setMensaje] = useState('Presiona el botón');
  // Estado booleano para el Switch
  const [activado, setActivado] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pressable</Text>
      {/* Muestra el mensaje actual */}
      <Text>{mensaje}</Text>

      <Pressable
        // onPress: Se ejecuta al soltar el dedo después de presionar
        onPress={() => setMensaje('Botón presionado')}
        // onPressIn: Se ejecuta justo cuando el dedo toca el botón
        onPressIn={() => console.log('Inicia el apretado del botón')}
        // onPressOut: Se ejecuta cuando el dedo se levanta del botón
        onPressOut={() => console.log('Fin del apretado')}
        // onLongPress: Se ejecuta si mantienes presionado por un tiempo
        onLongPress={() => setMensaje('Pulsación prolongada')}
        // style: Recibe una función con el estado 'pressed' para cambiar el diseño
        style={({ pressed }) => [
          styles.boton,
          pressed && styles.botonPresionado, // Si está presionado, aplica este estilo
        ]}
      >
        <Text style={styles.textoBoton}>Presióname</Text>
      </Pressable>

      <View style={styles.separador} />

      <Text style={styles.titulo}>Switch</Text>
      {/* Texto que cambia según el estado del Switch */}
      <Text>Estado: {activado ? 'Activado' : 'Desactivado'}</Text>

      <Switch
        value={activado} // El valor actual del estado
        onValueChange={setActivado} // Actualiza el estado cuando cambia
        disabled={false} // Si fuera true, no se podría interactuar
        trackColor={{ false: '#ff000099', true: '#19d600' }} // Color de la barra de fondo
        thumbColor={activado ? '#2de454' : '#999999'} // Color del círculo
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  boton: {
    backgroundColor: '#319b80',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  botonPresionado: {
    backgroundColor: '#1e6655', // Color más oscuro cuando se presiona
  },
  textoBoton: {
    color: 'white',
    fontSize: 16,
  },
  separador: {
    height: 2,
    backgroundColor: '#cccccc',
    width: '90%',
    marginVertical: 35,
  },
});