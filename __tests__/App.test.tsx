import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

jest.mock('../src/screens/ConversionScreen', () => 'ConversionScreen');
jest.mock('../src/screens/HistoryScreen', () => 'HistoryScreen');
jest.mock(
  '../src/screens/ManageCurrenciesScreen',
  () => 'ManageCurrenciesScreen',
);

describe('App Navigation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders NavigationContainer correctly', () => {
    const tree = render(<App />);
    expect(tree).toBeTruthy();
  });
});
