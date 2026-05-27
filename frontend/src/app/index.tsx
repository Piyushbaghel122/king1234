import { Text, View } from 'react-native';
import { Image } from 'expo-image';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-white">
      <Text className="text-2xl font-bold text-red-500">NativeWind works</Text>
      <Image source={require('../../assets/images/icon.png')} className="h-32 w-32" />
    </View>
  );
}
