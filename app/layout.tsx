import { Stack } from 'expo-router'

import React from 'react'
export default function Rootlayout() {
  return (
    <Stack>
      <Stack.Screen name='index' options={{ title: 'index'}} />
      <Stack.Screen name='about' options={{ title: 'about'}} />
      <Stack.Screen name='contract' options={{ title: 'contract'}} />
    </Stack>
  )
}
