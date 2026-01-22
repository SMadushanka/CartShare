import React from 'react'
import { Redirect } from 'expo-router'

export default function Index() {
  // Declarative redirect to the login screen. Using the Redirect component
  // avoids calling navigation methods before the root layout mounts.
  return <Redirect href="/screens/login" />
}
