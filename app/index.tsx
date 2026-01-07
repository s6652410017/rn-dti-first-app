import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>hello mafuk tod</Text>
      <Text style={styles.yy}>hello</Text>
      <Link href={'/about'} style={styles.xx}>about</Link>
      <Link href={'/contract'}style={styles.yy}>contract</Link>
    </View>
  )
}

const styles = StyleSheet.create({
    xx: {
        display: 'flex',
        color: 'red',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 20
    },
    yy: {
        display: 'flex',
        color: 'blue',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 40
    },
})