import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HistoryScreen({ navigation }: any) {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const stored = await AsyncStorage.getItem('conversionHistory');
      if (stored) setHistory(JSON.parse(stored));
    };
    const unsubscribe = navigation.addListener('focus', fetchHistory);
    return unsubscribe;
  }, [navigation]);

  const handleSelect = (item: any) => {
    navigation.navigate('Exchange', { prefillData: item });
  };

  const clearHistory = async () => {
    Alert.alert("Confirm", "Do you want to clear all history?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        onPress: async () => {
          await AsyncStorage.removeItem("conversionHistory");
          setHistory([]);
        },
        style: "destructive",
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversion History</Text>
      {history.length > 0 && (
        <TouchableOpacity onPress={clearHistory}>
          <Icon name="delete-sweep" size={28} color="red" />
        </TouchableOpacity>
      )}
      {history.length === 0 ? (
        <Text style={{ color: '#777', marginTop: 20 }}>
          No conversions yet.
        </Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={item => item.id + item.date}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => handleSelect(item)}
            >
              <Text style={styles.text}>
                {item.amount} {item.baseCurrency}
              </Text>
              <Text style={styles.subtext}>{item.date}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#dff9fb' },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#b8e994',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
  },
  text: { fontSize: 18, fontWeight: '600' },
  subtext: { color: '#555', fontSize: 12, marginTop: 4 },
});
