import React from 'react';
import { Slot } from 'expo-router';
import { AuthProvider } from '../src/contexts';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
