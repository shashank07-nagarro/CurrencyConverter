import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import {
  useFocusEffect,
  useIsFocused,
  useRoute,
} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getCurrencies } from '../utils/currencyData';

type Rates = Record<string, { amount: number; icon: string }>;

export default function ConversionScreen({ navigation }: any) {
  const [amount, setAmount] = useState('');
  const [baseCurrency, setBaseCurrency] = useState('');
  const [rates, setRates] = useState<Rates | null>(null);
  const [currencyList, setCurrencyList] = useState([]);
  const isFocused = useIsFocused();
  const route = useRoute<any>();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isFocused && route.params?.prefillData) {
      const { amount, baseCurrency } = route.params.prefillData;
      navigation.setParams({ prefillData: undefined });
      setAmount(amount);
      setBaseCurrency(baseCurrency);
      handleConvert(amount, baseCurrency);
    }
  }, [isFocused, route.params]);

  const handleFiltered = async () => {
    const filterCurrencies = await getCurrencies();
    setCurrencyList(filterCurrencies);
    return filterCurrencies;
  };

  useFocusEffect(
    useCallback(() => {
      handleFiltered();

      return () => {
        setAmount('');
        setBaseCurrency('');
        setRates(null);
      };
    }, []),
  );

  const handleConvert = async (
    amount?: string,
    baseCurrency?: string,
    addToHistory = false,
  ) => {
    if (!amount || !baseCurrency) return;

    if (!currencyList.find((d: any) => d.currencyCode === baseCurrency)) {
      return;
    }

    try {
      setRates(null);
      setIsLoading(true);
      const response = await axios.get(
        `https://api.currencyfreaks.com/v2.0/rates/latest?apikey=aea9b7cfe9974ae58d3030b872429d5f&base=USD`,
      );
      const data = response.data;
      const clist = await handleFiltered();

      const baseRate = data.rates[baseCurrency];
      const result: Record<string, { amount: number; icon: string }> = {};
      Object.keys(data.rates)
        .sort((a, b) => a.localeCompare(b))
        .forEach((key, index) => {
          const exist = clist.find((d: any) => d.currencyCode === key);
          if (exist)
            result[key] = {
              amount: (+amount / baseRate) * data.rates[key],
              icon: exist['icon'],
            };
        });
      setRates(result);

      if (addToHistory) {
        const newEntry = {
          id: Date.now().toString(),
          amount,
          baseCurrency,
          date: new Date().toLocaleString(),
        };

        const existing = await AsyncStorage.getItem('conversionHistory');
        const parsed = existing ? JSON.parse(existing) : [];
        parsed.unshift(newEntry);
        await AsyncStorage.setItem('conversionHistory', JSON.stringify(parsed));
      }
      setIsLoading(false);
    } catch (err) {
      console.error('Conversion failed:', err);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Currency Converter</Text>

      <View style={styles.dropdownContainer}>
        <Picker
          selectedValue={baseCurrency}
          onValueChange={val => setBaseCurrency(val)}
          style={styles.picker}
        >
          <Picker.Item
            label="-- Select a Currency --"
            value=""
            enabled={false}
            style={styles.placeholderStyle}
          />

          {currencyList.map((d: any) => (
            <Picker.Item
              key={d.currencyCode}
              label={`${d.currencyName} (${d.currencyCode})`}
              value={d.currencyCode}
            />
          ))}
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder={`Enter amount in ${baseCurrency}`}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TouchableOpacity
        onPress={() => handleConvert(amount, baseCurrency, true)}
        style={[
          styles.button,
          (!amount || !baseCurrency) && styles.buttonDisabled,
        ]}
        disabled={!amount || !baseCurrency}
      >
        <Icon
          name="swap-horiz"
          size={20}
          color={!amount || !baseCurrency ? '#A9A9A9' : 'white'}
        />
        <Text
          style={[
            { color: 'white', marginLeft: 8 },
            (!amount || !baseCurrency) && styles.buttonTextDisabled,
          ]}
        >
          Convert
        </Text>
      </TouchableOpacity>

      {rates && (
        <View style={styles.results}>
          {Object.entries(rates).map(([currency, value]) => (
            <View key={currency} style={styles.row}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 5,
                }}
              >
                <Image source={{ uri: value.icon }} style={styles.thumbnail} />
                <Text style={styles.currency}>{currency}</Text>
              </View>

              <Text style={styles.value}>{value.amount?.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      )}

      {!rates && isLoading && (
        <View style={styles.container}>
          {/* The ActivityIndicator Component */}
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#dff9fb',
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: '#55efc4',
    borderRadius: 10,
    width: '90%',
    backgroundColor: 'white',
    marginBottom: 15,
  },
  picker: { width: '100%' },
  input: {
    width: '90%',
    borderColor: '#55efc4',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    backgroundColor: 'white',
  },
  results: { marginTop: 20, width: '100%' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    backgroundColor: '#b8e994',
  },
  currency: { fontSize: 18, fontWeight: '600' },
  value: { fontSize: 18 },
  thumbnail: {
    width: 40,
    height: 30,
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: 'dodgerblue',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonTextDisabled: {
    color: '#A9A9A9',
  },
  placeholderStyle: {
    color: '#999',
  },
});
