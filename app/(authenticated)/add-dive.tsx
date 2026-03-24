import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tw } from '@/lib/rtl';

export default function AddDivePage() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView className="flex-1">
        <View className="max-w-3xl w-full mx-auto px-8 pb-12 pt-8">
          <Text
            className={`text-gray-900 text-4xl font-bold mb-5 ${tw.textStart}`}
          >
            התחל צלילה
          </Text>
          <Pressable
            onPress={() => router.back()}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="חזרה"
            className={`${tw.flexRow} items-center gap-2 py-3`}
          >
            <ChevronRight size={20} color="#3b82f6" />
            <Text className={`text-blue-600 font-medium ${tw.textStart}`}>
              חזרה
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
