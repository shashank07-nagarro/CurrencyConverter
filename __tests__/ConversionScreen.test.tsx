import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import ConversionScreen from '../src/screens/ConversionScreen';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useFocusEffect,
  useIsFocused,
  useRoute,
} from '@react-navigation/native';
import { getCurrencies } from '../src/utils/currencyData';

jest.mock('axios');
jest.mock('../src/utils/currencyData', () => ({
  getCurrencies: jest.fn(() => Promise.resolve([])),
  saveCurrencies: jest.fn(),
}));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
  useIsFocused: jest.fn(),
  useRoute: jest.fn(),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

const mockNavigation = { setParams: jest.fn() };
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ConversionScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useIsFocused as jest.Mock).mockReturnValue(true);
    (useFocusEffect as jest.Mock).mockImplementation(cb => cb());
    (useRoute as jest.Mock).mockReturnValue({ params: {} });
  });

  it('loads currency list when focused', async () => {
    (getCurrencies as jest.Mock).mockResolvedValue([
      { currencyCode: 'USD', currencyName: 'US Dollar', icon: 'usd.png' },
      { currencyCode: 'EUR', currencyName: 'Euro', icon: 'eur.png' },
    ]);

    render(<ConversionScreen navigation={mockNavigation} />);

    await waitFor(() => expect(getCurrencies).toHaveBeenCalled());
  });

  it('prefills data when navigated with params', async () => {
    (getCurrencies as jest.Mock).mockResolvedValue([]);
    mockedAxios.get.mockResolvedValueOnce({
      data: { rates: { USD: 1, EUR: 0.9 } },
    });

    (useRoute as jest.Mock).mockReturnValue({
      params: {
        prefillData: {
          amount: '50',
          baseCurrency: 'USD',
        },
      },
    });

    render(<ConversionScreen navigation={mockNavigation} />);

    await waitFor(() => {
      expect(mockNavigation.setParams).toHaveBeenCalledWith({
        prefillData: undefined,
      });
    });
  });
});
