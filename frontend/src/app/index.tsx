import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>text</Text>
      <Image source={require('../../assets/images/icon.png')} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  image: {
    width: 120,
    height: 120,
  },
});
