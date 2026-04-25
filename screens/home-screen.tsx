import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '@/navigation/root-navigator';

interface Task {
  id: number;
  name: string;
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    setTasks([
      { id: 1, name: 'Task 1' },
      { id: 2, name: 'Task 2' },
    ]);
  }, []);

  const addTask = () => {
    setTasks([...tasks, { id: tasks.length + 1, name: `Task ${tasks.length + 1}` }]);
  };

  return (
    <View>
      <TextInput style={styles.input} placeholder="Add a new task" />
      <Text>Home</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => navigation.navigate('TaskDetails', { id: item.id })}
          >
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <Button color="#f194ff" title="Add Task" onPress={addTask} />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'black',
    padding: 10,
  },
  task: {
    padding: 10,
    borderWidth: 1,
    borderColor: 'black',
    marginBottom: 10,
  },
  button: {
    padding: 10,
    backgroundColor: 'blue',
    marginBottom: 10,
  },
  buttonText: {
    color: '#ffffff',
  },
});

