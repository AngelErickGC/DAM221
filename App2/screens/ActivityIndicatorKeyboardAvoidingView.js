//ActivityIndicatorKeyboardAvoidingView

import { useState } from 'react';
// Keyboard lo renombro a Teclado para no liarme con el teclado del móvil
import {ActivityIndicator,Button,Keyboard as Teclado,KeyboardAvoidingView,} from 'react-native';
import {StyleSheet, Switch,Text,TextInput,View,} from 'react-native';

export default function Practica() {
  // 3 estados:
  // cargando -> para el spinner y bloquear el botón
  // enviado  -> para el "Listo"
  // activado -> el switch que activa/desactiva el KeyboardAvoidingView
  const [cargando, setCargando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [activado, setActivado] = useState(true);

  function enviar() {
    // cierro el teclado primero, si no se queda abierto
    Teclado.dismiss();
    // quito el "Listo" por si le doy otra vez
    setEnviado(false);
    setCargando(true);

    // aquí no hay servidor, así que simulo la espera con 3 segundos
    setTimeout(() => {
      setCargando(false);
      setEnviado(true);
    }, 3000);
  }

  return (
    // esto es lo que hace que el teclado no tape los inputs,
    // con el switch puedo comprobar la diferencia entre activado y desactivado
    <KeyboardAvoidingView
      behavior="padding"
      enabled={activado}
      style={estilos.contenedor}
    >
      <View style={estilos.contenido}>
        {/* fila del switch, el texto cambia según el estado */}
        <View style={estilos.fila}>
          <Text>Ajuste del teclado: {activado ? 'activado' : 'desactivado'}</Text>
          <Switch
            value={activado}
            onValueChange={setActivado}
            trackColor={{ false: '#d8d8d8', true: '#dfe4e5' }}
            thumbColor={activado ? '#73dc8d' : '#5b575a'}
          />
        </View>

        {/* los inputs. autoCapitalize="words" pone mayúscula en cada palabra,
            y en la edad keyboardType="numeric" para que salga el teclado de números */}
        <TextInput
          placeholder="Escribe tu nombre"
          autoCapitalize="words"
          style={estilos.input}
        />
        <TextInput
          placeholder="Escribe tus apellidos"
          autoCapitalize="words"
          style={estilos.input}
        />
        <TextInput
          placeholder="Escribe tu edad"
          keyboardType="numeric"
          style={estilos.input}
        />
        <TextInput
          placeholder="Escribe tu color favorito"
          style={estilos.input}
        />
        <TextInput
          placeholder="Escribe tu comida favorita"
          autoCapitalize="words"
          style={estilos.input}
        />

        {/* disabled={cargando} para que no se pueda pulsar 2 veces mientras carga */}
        <View style={estilos.contenedorBoton}>
          <Button title="Enviar" onPress={enviar} disabled={cargando} />
        </View>

        {/* esto solo se ve si cargando es true. Los <> </> son para meter
            dos componentes sin envolverlos en un View extra */}
        {cargando && (
          <>
            <ActivityIndicator
              color="#1783c6"
              size="large"
              style={estilos.indicador}
            />
            <Text style={estilos.texto}>Cargando...</Text>
          </>
        )}

        {/* el "Listo" solo cuando ya terminó y ya no está cargando */}
        {enviado && !cargando && <Text style={estilos.texto}>Listo</Text>}
      </View>
    </KeyboardAvoidingView>
  );
}

// los estilos. Mejor aquí que en línea, así se crean una vez
const estilos = StyleSheet.create({
  contenedor: {
    flex: 1, // que ocupe toda la pantalla
    backgroundColor: 'white',
  },
  contenido: {
    flex: 1,
    justifyContent: 'center', // centrado en vertical
    padding: 20,
  },
  fila: {
    flexDirection: 'row', // texto y switch uno al lado del otro
    alignItems: 'center',
    justifyContent: 'space-between', // texto a la izq, switch a la der
    marginBottom: 24,
  },
  input: {
    borderWidth: 1, // para ver el borde del input
    padding: 10,
    marginBottom: 16, // separación entre inputs
  },
  contenedorBoton: {
    marginVertical: 16,
  },
  indicador: {
    margin: 16,
  },
  texto: {
    textAlign: 'center',
  },
});