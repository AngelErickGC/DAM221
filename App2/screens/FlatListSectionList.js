/*1. Zona Importaciones*/

//FlatListSectionList
import React, { useState } from 'react';
// Importamos todo lo necesario. SafeAreaView lo uso para que no se meta 
// debajo del notch/barra de estado del móvil.
import { StyleSheet, Text, View, FlatList, SectionList, TouchableOpacity, SafeAreaView } from 'react-native';

/*2. Zona Render o main*/
export default function App() {
  // Estado para saber qué lista estamos viendo ('flat' o 'section')
  const [vistaActual, setVistaActual] = useState('flat');

  // Aquí guardo los datos fijos para la FlatList.
  // Uso un array de objetos con id, título y categoría.
  const [serviciosFlat] = useState([
    { id: '1', titulo: 'Clases de Inglés', categoria: 'Educación' },
    { id: '2', titulo: 'Reparación de PC', categoria: 'Tecnología' },
  ]);

  // Estos son para la SectionList. La estructura es distinta:
  // un array de objetos con 'title' (la cabecera) y 'data' (los items).
  const [secciones] = useState([
    { title: 'Educación', data: ['Clases de Inglés', 'Asesoría de Matemáticas'] },
    { title: 'Tecnología', data: ['Reparación de PC', 'Redes'] },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Navegación entre las dos vistas con botones para cambiar el estado */}
      <View style={styles.nav}>
        <TouchableOpacity style={styles.btn} onPress={() => setVistaActual('flat')}>
          <Text style={styles.txt}>FlatList</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => setVistaActual('section')}>
          <Text style={styles.txt}>SectionList</Text>
        </TouchableOpacity>
      </View>

      {/* Renderizado condicional: si vistaActual es 'flat' muestro una, 
          si no, muestro la otra */}
      {vistaActual === 'flat' ? (
        <View style={styles.content}>
          <Text style={styles.sub}>FlatList (Lista Simple)</Text>
          <FlatList
            data={serviciosFlat} // los datos que va a pintar
            keyExtractor={(item) => item.id} // clave única para cada item
            renderItem={({ item }) => ( // cómo se ve cada fila
              <View style={styles.card}>
                <Text>{item.titulo} ({item.categoria})</Text>
              </View>
            )}
          />
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.sub}>SectionList (Categorizada)</Text>
          <SectionList
            sections={secciones} // las secciones con sus datos
            keyExtractor={(item, index) => item + index} // combinación de texto + índice para no repetir claves
            renderItem={({ item }) => ( // cada item dentro de la sección
              <View style={styles.card}>
                <Text>{item}</Text>
              </View>
            )}
            renderSectionHeader={({ section: { title } }) => ( // la cabecera de cada sección
              <Text style={styles.header}>{title}</Text>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

// Estilos de la pantalla, todo en un StyleSheet
const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  nav: { flexDirection: 'row', justifyContent: 'center', marginBottom: 15 },
  btn: { backgroundColor: '#2563eb', padding: 8, marginHorizontal: 5, borderRadius: 4 },
  content: { flex: 1 },
  sub: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  card: { backgroundColor: '#f8fafc', padding: 10, marginVertical: 3, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 4 },
  header: { fontSize: 15, fontWeight: 'bold', backgroundColor: '#e2e8f0', padding: 6, marginTop: 8 },
  txt: { color: '#fff', fontWeight: 'bold' }
});