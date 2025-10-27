import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import HistoryScreen from '../src/screens/HistoryScreen';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

jest.mock('react-native-vector-icons/MaterialIcons', () => 'Icon');

const mockNavigate = jest.fn();
const mockAddListener = jest.fn((event, callback) => {
  callback();
  return jest.fn();
});

const navigationMock = {
  navigate: mockNavigate,
  addListener: mockAddListener,
};

describe('HistoryScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders "No conversions yet" when no history exists', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    const { findByText } = render(
      <HistoryScreen navigation={navigationMock} />,
    );

    expect(await findByText('No conversions yet.')).toBeTruthy();
  });

  it('renders stored history items correctly', async () => {
    const fakeHistory = [
      { id: '1', amount: 100, baseCurrency: 'USD', date: '2025-10-21' },
      { id: '2', amount: 200, baseCurrency: 'INR', date: '2025-10-22' },
    ];
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify(fakeHistory),
    );

    const { findByText } = render(
      <HistoryScreen navigation={navigationMock} />,
    );

    expect(await findByText('100 USD')).toBeTruthy();
    expect(await findByText('200 INR')).toBeTruthy();
  });

  it('navigates to Exchange screen with prefill data when an item is pressed', async () => {
    const fakeHistory = [
      { id: '1', amount: 500, baseCurrency: 'EUR', date: '2025-10-20' },
    ];
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify(fakeHistory),
    );

    const { findByText } = render(
      <HistoryScreen navigation={navigationMock} />,
    );
    const item = await findByText('500 EUR');

    fireEvent.press(item);

    expect(mockNavigate).toHaveBeenCalledWith('Exchange', {
      prefillData: fakeHistory[0],
    });
  });
});
