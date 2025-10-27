import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveCurrencies } from '../utils/currencyData';
import { useFocusEffect } from '@react-navigation/native';

export default function ManageCurrenciesScreen() {
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [searchedCurrency, setSearchCurrency] = useState('');
  const [filteredCurrencies, setFilteredCurrencies] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getAllCurrencies();

      return () => {
        setFilteredCurrencies([]);
        setCurrencies([]);
      };
    }, []),
  );

  useEffect(() => {
    const data = currencies.filter(
      (d: any) =>
        d.currencyCode.includes(searchedCurrency) ||
        (d.currencyName && d.currencyName.includes(searchedCurrency)),
    );
    setFilteredCurrencies(data);
  }, [searchedCurrency]);

  const getAllCurrencies = async () => {
    try {
      setFilteredCurrencies([]);
      setIsLoading(true);
      const response = await axios.get(
        `https://api.currencyfreaks.com/v2.0/supported-currencies`,
      );
      const data = response.data;

      const curr = Object.keys(data.supportedCurrenciesMap)
        .map(key => data.supportedCurrenciesMap[key])
        .filter(
          (d: any) =>
            d.status === 'AVAILABLE' &&
            d.countryCode &&
            d.countryCode !== 'Crypto' &&
            d.countryCode !== 'Metal',
        )
        .sort((a, b) => a.currencyCode.localeCompare(b.currencyCode));
      setCurrencies(curr);
      setFilteredCurrencies(curr);

      const filterCurrencies = await AsyncStorage.getItem('filterCurrencies');
      if (filterCurrencies) {
        saveCurrencies([]);
        const codes =
          filterCurrencies &&
          JSON.parse(filterCurrencies).map((d: any) => d.currencyCode);
        setSelected(curr.filter((d: any) => codes.includes(d.currencyCode)));
      }
      setIsLoading(false);
    } catch (err) {
      console.error('get currencies failed:', err);
    }
  };

  const toggleSelect = (cur: string) => {
    setSelected(prev => {
      const arr = prev.includes(cur)
        ? prev.filter(c => c !== cur)
        : [...prev, cur];
      if (arr.length < 5) {
        saveCurrencies(prev);
        return prev;
      }
      saveCurrencies(arr);
      return arr;
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Currencies</Text>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TextInput
          placeholder="Search Currency (e.g. GBP)"
          value={searchedCurrency}
          onChangeText={setSearchCurrency}
          style={styles.input}
        />
      </View>

      <FlatList
        data={filteredCurrencies}
        keyExtractor={(item: any) => item.currencyCode + item.currencyName}
        renderItem={({ item }: any) => (
          <TouchableOpacity
            onPress={() => toggleSelect(item)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 8,
              backgroundColor: '#b8e994',
              padding: 15,
              borderRadius: 10,
              marginVertical: 5,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 5,
              }}
            >
              <Image source={{ uri: item.icon }} style={styles.thumbnail} />
              <View>
                <Text style={styles.text}>{item.currencyCode}</Text>
                <Text style={styles.subtext}>{item.currencyName}</Text>
              </View>
            </View>
            <Icon
              name={
                selected.includes(item)
                  ? 'check-box'
                  : 'check-box-outline-blank'
              }
              size={24}
              color={
                selected.includes(item) && selected.length > 5
                  ? 'dodgerblue'
                  : 'gray'
              }
            />
          </TouchableOpacity>
        )}
      />

      {!filteredCurrencies.length && isLoading && (
        <View style={styles.container}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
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
  subtext: { color: '#555', fontSize: 12 },
  input: {
    width: '90%',
    borderColor: '#55efc4',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    backgroundColor: 'white',
  },
  thumbnail: {
    width: 40,
    height: 30,
    resizeMode: 'cover',
  },
});
