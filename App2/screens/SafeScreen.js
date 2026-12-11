/*1. Zona de importaciones*/

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView
} from 'react-native';

/*2. Zona Render o main*/

export default function SafeScreen() {

  // Array de prueba para simular la lista de canciones.
  // Están repetidos los números para tener suficientes elementos
  // y comprobar que el ScrollView funciona bien.
  const canciones = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
  ];

  return (
    // SafeAreaView evita que el contenido se meta debajo del notch o la barra de estado
    <SafeAreaView style={styles.container}>

      {/* Título principal de la pantalla */}
      <Text style={styles.titulo}>
        LA MUSICA DE LOS BROS
      </Text>

      {/* Una especie de reproductor simulado con un fondo blanco */}
      <View style={styles.reproductor}>
        <Text style={styles.texto}>LISTA DE SONGS</Text>
        <Text>LAS MAS TOPS</Text>
      </View>

      <Text style={styles.subtitulo}>
        Canciones disponibles
      </Text>

      {/* ScrollView para poder desplazar la lista de canciones.
          Le pongo showsVerticalScrollIndicator para que se vea la barrita de scroll */}
      <ScrollView
        style={styles.lista}
        contentContainerStyle={styles.contenidoLista}
        showsVerticalScrollIndicator={true}
      >
        {/* Recorro el array de canciones para pintar una tarjeta por cada una.
            Uso el index como key porque los elementos del array son strings repetidos */}
        {canciones.map((item, index) => (
          <View key={index} style={styles.tarjeta}>
            <Text style={styles.textoLista}>{item}</Text>
          </View>
        ))}
      </ScrollView>

    </SafeAreaView>
  );
}

/*3. Zona de estilos y posiciones*/

const styles = StyleSheet.create({

  // Contenedor principal: ocupa toda la pantalla y tiene fondo azul
  container: {
    flex: 1,
    backgroundColor: '#3d45e9',
    padding: 20,
  },

  // Estilo del título grande
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  // La caja blanca que simula el reproductor
  reproductor: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },

  // Texto en negrita dentro del reproductor
  texto: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  // Estilo del subtítulo "Canciones disponibles"
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },

  // El ScrollView ocupa el espacio restante de la pantalla
  lista: {
    flex: 1,
  },

  // Un pequeño margen al final de la lista para que la última tarjeta no quede pegada al borde
  contenidoLista: {
    paddingBottom: 30,
  },

  // Cada tarjeta blanca de la canción
  tarjeta: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
    borderRadius: 15,
  },

  // El texto dentro de las tarjetas
  textoLista: {
    fontSize: 18,
    textAlign: 'center',
  },

});