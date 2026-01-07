import { StyleSheet, Text, View } from 'react-native'

export default function about() {
  return (
    <View>
      <Text  style={styles.yy}>about</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    yy: {
        display: 'flex',
        color: 'blue',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 40
    },
})
