import AsyncStorage from '@react-native-async-storage/async-storage';

export const DEFAULT_CURRENCIES = [
  {
    currencyCode: 'AUD',
    currencyName: 'Australian Dollar',
    countryCode: 'AU',
    countryName: 'Australia',
    status: 'AVAILABLE',
    availableFrom: '1984-11-28',
    availableUntil: '2025-10-24',
    icon: 'https://currencyfreaks.com/photos/flags/aud.png',
  },
  {
    currencyCode: 'INR',
    currencyName: 'Indian Rupee',
    countryCode: 'IN',
    countryName: 'India',
    status: 'AVAILABLE',
    availableFrom: '1985-10-02',
    availableUntil: '2025-10-24',
    icon: 'https://currencyfreaks.com/photos/flags/inr.png',
  },
  {
    currencyCode: 'GBP',
    currencyName: 'Pound Sterling',
    countryCode: 'GB',
    countryName: 'United Kingdom',
    status: 'AVAILABLE',
    availableFrom: '1984-11-28',
    availableUntil: '2025-10-24',
    icon: 'https://currencyfreaks.com/photos/flags/gbp.png',
  },
  {
    currencyCode: 'USD',
    currencyName: 'US Dollar',
    countryCode: 'AS',
    countryName: 'American Samoa',
    status: 'AVAILABLE',
    availableFrom: '1984-11-28',
    availableUntil: '2025-10-24',
    icon: 'https://currencyfreaks.com/photos/flags/usd.png',
  },
  {
    currencyCode: 'CAD',
    currencyName: 'Canadian Dollar',
    countryCode: 'CA',
    countryName: 'Canada',
    status: 'AVAILABLE',
    availableFrom: '1984-11-28',
    availableUntil: '2025-10-24',
    icon: 'https://currencyfreaks.com/photos/flags/cad.png',
  },
];

export const getCurrencies = async () => {
  let filterCurrenciesData = await AsyncStorage.getItem('filterCurrencies');
  let filterCurrencies = [];
  if (filterCurrenciesData && filterCurrenciesData !== '[]') {
    filterCurrencies = JSON.parse(filterCurrenciesData);
  } else {
    filterCurrencies = DEFAULT_CURRENCIES.slice();
    saveCurrencies(filterCurrencies);
  }

  let newData = filterCurrencies.slice();
  if (filterCurrencies && filterCurrencies.length > 1) {
    newData = filterCurrencies.sort((a: any, b: any) =>
      a.currencyName.localeCompare(b.currencyName),
    );
  }

  return newData;
};

export const saveCurrencies = async (currencies: any) => {
  await AsyncStorage.setItem('filterCurrencies', JSON.stringify(currencies));
};
