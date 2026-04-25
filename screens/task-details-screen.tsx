import { RouteProp, useRoute } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '@/navigation/root-navigator';

type TaskDetailsRouteProp = RouteProp<RootStackParamList, 'TaskDetails'>;

export default function TaskDetailsScreen() {
  const route = useRoute<TaskDetailsRouteProp>();
  const { id } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task #{id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
});

