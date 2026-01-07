import { StyleSheet, Text, View } from 'react-native'

export default function contract() {
  return (
    <View>
      <Text style={styles.xx}>contract</Text>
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
    zz: {
        backgroundColor: 'blue',
        borderRadius: 4,
        padding: 5,
        textAlign: 'center',
        margin: 10,
    },
})