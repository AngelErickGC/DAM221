/**1. zona de importaciones/ */

//ModalBottomSheet
import { useState, useRef, useMemo, useCallback } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { View, Modal, Text, TextInput, Pressable, StyleSheet, StatusBar, FlatList, TextBase } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';

/*
2.zona Render o Main
*/
export default function ModalScreen() {
    const [modalVisible, setModalVisible] = useState(false); // Controla si el modal está abierto o cerrado
    const [task, setTask] = useState(''); // Guarda el texto que el usuario escribe
    const [tasks, setTasks] = useState([]); // El array donde se guardan las tareas
    const [priority, setPriority] = useState('Media'); // La prioridad actual elegida

    const bottomSheetRef = useRef(null); // Referencia para poder abrir/cerrar el BottomSheet desde código
    const nextTaskId = useRef(0); // Contador para generar IDs únicos (useRef para que no re-renderice)
    const snapPoints = useMemo(() => ['35%', '55%'], []); // Las alturas donde se "ancla" el BottomSheet

    const openBottomSheet = useCallback(() => {
        bottomSheetRef.current?.snapToIndex(0); // Abre el BottomSheet en el primer punto (35%)
    }, []);

    const saveTask = () => {
        const taskName = task.trim();
        if (taskName === '') {
            return; // Si está vacío, no hace nada
        }

        // Agrega la nueva tarea al array
        setTasks((currentTasks) => [
            ...currentTasks,
            {
                id: nextTaskId.current++, // Asigna el ID y suma 1 al contador
                name: taskName,
                priority
            }
        ]);
        setTask(''); // Limpia el input
        setModalVisible(false); // Cierra el modal
    };
    const selectPriority = (selectedPriority) => {
        setPriority(selectedPriority); // Actualiza el estado de la prioridad
        bottomSheetRef.current?.close(); // Cierra el BottomSheet
    }

    return (
        // GestureHandlerRootView debe envolver todo para que los gestos funcionen
        <GestureHandlerRootView style={styles.root}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.title}>Organiza tus tareas</Text>
                <Text style={styles.subtitle}>Crear una nueva tarea</Text>

                <Pressable style={styles.primaryButton} onPress={() => setModalVisible(true)}>
                    <Text style={styles.buttonText}>Nueva tarea</Text>
                </Pressable>

                <Pressable style={styles.secondaryButton} onPress={openBottomSheet}>
                    <Text style={styles.buttonText}>Seleccionar prioridad</Text>
                </Pressable>

                {/* Lista donde se pintan las tareas guardadas */}
                <FlatList style={styles.taskList}
                    contentContainerStyle={styles.taskListContent}
                    data={tasks}
                    keyExtractor={(item) => item.id.toString()} // Convierte el ID a string para la key
                    renderItem={({ item, index }) => (
                        <View style={styles.taskCard}>
                            <Text style={styles.cardTitle}>Tarea {index + 1}</Text>
                            <Text style={styles.taskText}>{item.name}</Text>
                            <Text style={styles.priorityText}>Prioridad: {item.priority}</Text>
                        </View>
                    )}
                />
            </View>

            {/* Modal para crear la tarea */}
            <Modal visible={modalVisible} animationType="slide"
                transparent onRequestClose={() => setModalVisible(false)}>
                <View style={styles.modalBackground}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Nueva tarea</Text>
                        <Text style={styles.description}>Ingrese el nombre de la tarea</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nombre de la tarea"
                            value={task}
                            onChangeText={setTask} // Actualiza el estado al escribir
                        />
                        <Pressable style={styles.primaryButton} onPress={saveTask}>
                            <Text style={styles.buttonText}>Guardar tarea</Text>
                        </Pressable>

                        <Pressable style={styles.cancelButton} onPress={() => { setModalVisible(false) }}>
                            <Text style={styles.cancelText}>Cancelar</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>

            {/* BottomSheet para elegir la prioridad */}
            <BottomSheet
                ref={bottomSheetRef}
                index={-1} // -1 significa que empieza cerrado
                snapPoints={snapPoints}
                enablePanDownToClose // Permite cerrarlo arrastrando hacia abajo
                backgroundStyle={styles.sheetBackground}
                handleIndicatorStyle={styles.handleIndicator}>
                <BottomSheetView style={styles.sheetContent}>
                    <Text style={styles.sheetTitle}>Seleccionar prioridad</Text>
                    <Text style={styles.description}>Elige la prioridad de la tarea</Text>
                    
                    {/* Recorre el array para crear los botones de prioridad */}
                    {['Alta', 'Media', 'Baja'].map((item) => {
                        return (
                            <Pressable
                                key={item}
                                // Si la prioridad es igual al item, aplica el estilo de seleccionado
                                style={[styles.priorityOption, priority === item && styles.selectedOption]}
                                onPress={() => selectPriority(item)}
                            >
                                <Text style={[styles.priorityText, priority === item && styles.selectedText]}>
                                    {item}
                                </Text>
                            </Pressable>
                        );
                    })
                    }

                </BottomSheetView>
            </BottomSheet>
        </GestureHandlerRootView>
    );
}
/**3. zona de estilos/ */
const styles = StyleSheet.create({
    root: { flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#F4F5FB',
        padding: 24,
        paddingTop: 70 // Margen superior para que no quede pegado al borde
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#5144D8',
        textAlign: 'center'
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 32,
    },
    primaryButton: {
        backgroundColor: '#5B4AE8',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 24
    },
    secondaryButton: {
        backgroundColor: '#292640',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 24
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold'
    },
    taskCard: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 16,
        elevation: 3, // Sombra en Android
        marginBottom: 12
    },
    tasksList: { flex: 1 },
    tasksListContent: { paddingBottom: 12 },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12
    },
    taskText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 12
    },
    priorityText: {
        fontSize: 15,
        color: '#555'
    },
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: 'rgba(0,0,0,0.45)' // Fondo oscuro semitransparente
    },
    modalCard: {
        backgroundColor: '#FFF',
        padding: 24,
        borderRadius: 20
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#5144D8',
        marginBottom: 10
    },
    description: {
        fontSize: 14,
        color: '#777',
        marginBottom: 18
    },
    input: {
        borderWidth: 1,
        borderColor: '#D8D5EA',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        marginBottom: 20
    },
    cancelButton: {
        padding: 12,
        alignItems: 'center'
    },
    cancelText: {
        color: '#5144D8',
        fontWeight: 'bold'
    },
    sheetBackground: {
        backgroundColor: '#FFF'
    },
    handleIndicator: {
        backgroundColor: '#C8C7D2',
        width: 42
    },
    sheetContent: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 12
    },
    sheetTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#292640',
        marginBottom: 8
    },
    priorityOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E3F0',
        borderRadius: 12,
        marginBottom: 10
    },
    selectedOption: {
        backgroundColor: '#EFEDFF', // Fondo lila claro para la opción activa
        borderColor: '#5B4AE8'
    },
    selectedText: {
        color: '#5144D8',
        fontWeight: 'bold'
    }
});