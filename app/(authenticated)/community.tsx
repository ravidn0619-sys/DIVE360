import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tw } from '@/lib/rtl';

export default function CommunityPage() {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView className="flex-1">
        <View className="max-w-3xl w-full mx-auto px-8 pb-12 pt-8">
          <Text
            className={`text-gray-900 text-4xl font-bold mb-5 ${tw.textStart}`}
          >
            קהילה
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
