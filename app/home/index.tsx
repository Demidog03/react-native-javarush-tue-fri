import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Task {
    id: number;
    name: string;
}

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        setTasks([{ id: 1, name: 'Task 1' }, { id: 2, name: 'Task 2' }]);
    }, []);

    return (
        <View>
            <TextInput style={styles.input} placeholder="Add a new task" />
            <Text>Home</Text>
            <FlatList
                data={tasks}
                renderItem={({ item }) => (
                    <View style={styles.task}>
                        <Text>{item.name}</Text>
                    </View>
                )}
            />

            <Button color="#f194ff" title="Add Task" onPress={() => {
                setTasks([...tasks, { id: tasks.length + 1, name: 'Task ' + (tasks.length + 1) }]);
            }} />

            <TouchableOpacity style={styles.button} onPress={() => {
                setTasks([...tasks, { id: tasks.length + 1, name: 'Task ' + (tasks.length + 1) }]);
            }}>
                <Text style={styles.buttonText}>Add Task</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: 'black',
        padding: 10
    },
    task: {
        padding: 10,
        borderWidth: 1,
        borderColor: 'black',
        marginBottom: 10
    },
    button: {
        padding: 10,
        backgroundColor: 'blue',
        marginBottom: 10,
    },
    buttonText: {
        color: '#ffffff',
    }
});