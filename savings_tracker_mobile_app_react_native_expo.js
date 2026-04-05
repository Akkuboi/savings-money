import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [goals, setGoals] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('goals');
    if (data) setGoals(JSON.parse(data));
  };

  const saveData = async (newGoals) => {
    setGoals(newGoals);
    await AsyncStorage.setItem('goals', JSON.stringify(newGoals));
  };

  const addGoal = () => {
    if (!name || !amount) return;

    const newGoals = [...goals, {
      name,
      target: parseFloat(amount),
      saved: 0
    }];

    saveData(newGoals);
    setName('');
    setAmount('');
  };

  const addMoney = (index) => {
    const newGoals = [...goals];
    newGoals[index].saved += 10; // quick add
    saveData(newGoals);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 Savings App</Text>

      <TextInput
        style={styles.input}
        placeholder="Goal name"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Target (€)"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TouchableOpacity style={styles.button} onPress={addGoal}>
        <Text style={styles.buttonText}>Add Goal</Text>
      </TouchableOpacity>

      <FlatList
        data={goals}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => {
          const percent = Math.min((item.saved / item.target) * 100, 100);

          return (
            <View style={styles.card}>
              <Text style={styles.goal}>{item.name}</Text>
              <Text style={styles.text}>€{item.saved} / €{item.target}</Text>

              <View style={styles.progressBar}>
                <View style={[styles.progress, { width: percent + '%' }]} />
              </View>

              <TouchableOpacity style={styles.smallBtn} onPress={() => addMoney(index)}>
                <Text style={styles.buttonText}>+ Save €10</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20
  },
  title: {
    color: 'white',
    fontSize: 28,
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    backgroundColor: '#1f2937',
    color: 'white',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },
  button: {
    backgroundColor: '#6366f1',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20
  },
  buttonText: {
    color: 'white'
  },
  card: {
    backgroundColor: '#111827',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10
  },
  goal: {
    color: 'white',
    fontSize: 18
  },
  text: {
    color: '#9ca3af'
  },
  progressBar: {
    height: 8,
    backgroundColor: '#1f2937',
    borderRadius: 10,
    marginVertical: 10
  },
  progress: {
    height: 8,
    backgroundColor: '#22c55e',
    borderRadius: 10
  },
  smallBtn: {
    backgroundColor: '#22c55e',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center'
  }
});
