import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  Award,
  Bell,
  CalendarCheck,
  ChevronLeft,
  Droplet,
  FileText,
  Fish,
  Menu,
  Sparkles,
  Wrench,
} from 'lucide-react-native';
import { type ReactNode, useMemo } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '@/convex/_generated/api';
import { tw } from '@/lib/rtl';

const NAVY = '#1e3a5f';

function getTimeGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'בוקר טוב';
  if (h >= 12 && h < 17) return 'צהריים טובים';
  if (h >= 17 && h < 21) return 'ערב טוב';
  return 'לילה טוב';
}

export default function HomePage() {
  const router = useRouter();
  const user = useQuery(api.users.getCurrentUser);
  const diverProfile = useQuery(api.diverProfile.getDiverProfile);

  const displayName = user?.fullName || user?.email?.split('@')[0] || 'משתמש';
  const divingLevel = (
    diverProfile?.divingLevel ?? 'Advanced OWD'
  ).toUpperCase();
  const totalDives = diverProfile?.totalDives ?? 42;
  const lastDiveDate = diverProfile?.lastDiveDate ?? '15.02.24';
  const experienceYears = diverProfile?.experienceYears ?? 5;

  const greeting = useMemo(() => getTimeGreeting(), []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* כותרת: לוגו + כפתורי פעולה */}
        <View className="bg-white px-4 pt-3 pb-4 border-b border-slate-100">
          <View className={`${tw.flexRow} items-center justify-between`}>
            <View className={`${tw.flexRow} items-center gap-2`}>
              <Pressable
                onPress={() => router.push('/(authenticated)/settings')}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="תפריט"
                className="w-11 h-11 rounded-full bg-white items-center justify-center shadow-md shadow-black/10"
              >
                <Menu size={22} color={NAVY} />
              </Pressable>
              <Pressable
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="תכונות מיוחדות"
                className="w-11 h-11 rounded-full bg-white items-center justify-center shadow-md shadow-black/10"
              >
                <Sparkles size={20} color={NAVY} />
              </Pressable>
              <Pressable
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="התראות"
                className="w-11 h-11 rounded-full bg-white items-center justify-center shadow-md shadow-black/10 relative"
              >
                <Bell size={22} color={NAVY} />
                <View className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
              </Pressable>
            </View>
            <View className={`${tw.flexRow} items-center gap-2`}>
              <Text className="text-[#1e3a5f] text-lg font-extrabold tracking-tight">
                DIVE360
              </Text>
              <View className="w-10 h-10 rounded-xl bg-[#1e3a5f] items-center justify-center">
                <Fish size={22} color="white" />
              </View>
            </View>
          </View>

          {/* פרופיל – מיושר לימין (התחלה ב-RTL) */}
          <View
            className={`${tw.flexRow} items-center gap-3 mt-5 ${tw.justifyStart}`}
          >
            <View className="flex-1">
              <Text
                className={`text-[#1e3a5f] text-xl font-bold ${tw.textStart}`}
              >
                {greeting}, {displayName}
              </Text>
              <Text
                className={`text-slate-500 text-sm font-semibold mt-0.5 ${tw.textStart}`}
              >
                {divingLevel}
              </Text>
            </View>
            <View className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-md">
              {(diverProfile?.profileImageUrl ?? user?.profileImageUrl) ? (
                <Image
                  source={{
                    uri:
                      diverProfile?.profileImageUrl ??
                      user?.profileImageUrl ??
                      '',
                  }}
                  className="w-full h-full"
                  accessibilityLabel="תמונת פרופיל"
                />
              ) : (
                <View className="w-full h-full items-center justify-center bg-blue-100">
                  <Text className="text-[#1e3a5f] text-xl font-bold">
                    {displayName.charAt(0)}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* סטטיסטיקות + נקודות pagination */}
        <View className="mt-4 px-4">
          <View className={`${tw.flexRow} gap-3`}>
            <StatCard
              icon={<Droplet size={22} color={NAVY} />}
              label="צלילות"
              value={String(totalDives)}
            />
            <StatCard
              icon={<CalendarCheck size={22} color={NAVY} />}
              label="אחרונה"
              value={lastDiveDate}
            />
            <StatCard
              icon={<Award size={22} color={NAVY} />}
              label="ותק"
              value={`${experienceYears}Y`}
            />
          </View>
          <View className={`${tw.flexRow} justify-center gap-2 mt-3`}>
            <View className="w-2 h-2 rounded-full bg-[#1e3a5f]" />
            <View className="w-2 h-2 rounded-full bg-slate-300" />
            <View className="w-2 h-2 rounded-full bg-slate-300" />
          </View>
        </View>

        {/* רשימת פעולות */}
        <View className="px-4 gap-3 mt-6">
          <Pressable
            onPress={() => {}}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="רישיונות וביטוח, 3 מסמכים פעילים"
            className={`${tw.flexRow} items-center gap-4 p-4 bg-white rounded-2xl shadow-sm shadow-black/8 border border-slate-100`}
          >
            <ChevronLeft size={20} color="#94a3b8" />
            <View className="flex-1">
              <Text
                className={`text-[#1e3a5f] font-bold text-base ${tw.textStart}`}
              >
                רישיונות וביטוח
              </Text>
              <Text className={`text-slate-500 text-sm mt-0.5 ${tw.textStart}`}>
                3 מסמכים פעילים
              </Text>
            </View>
            <View className="w-12 h-12 rounded-xl bg-slate-100 items-center justify-center">
              <FileText size={22} color="#64748b" />
            </View>
          </Pressable>
          <Pressable
            onPress={() => {}}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="ניהול ותחזוקת ציוד"
            className={`${tw.flexRow} items-center gap-4 p-4 bg-white rounded-2xl shadow-sm shadow-black/8 border border-slate-100`}
          >
            <ChevronLeft size={20} color="#94a3b8" />
            <View className="flex-1">
              <Text
                className={`text-[#1e3a5f] font-bold text-base ${tw.textStart}`}
              >
                ניהול ותחזוקת ציוד
              </Text>
              <Text className={`text-slate-500 text-sm mt-0.5 ${tw.textStart}`}>
                טיפול אחרון: לפני 3 חודשים
              </Text>
            </View>
            <View className="w-12 h-12 rounded-xl bg-slate-100 items-center justify-center">
              <Wrench size={22} color="#64748b" />
            </View>
          </Pressable>
        </View>

        {/* באנר CTA */}
        <Pressable
          onPress={() => router.push('/(authenticated)/add-dive')}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="מוכנים למעמקים, התחלת מסע צלילה"
          className="mx-4 mt-8 rounded-2xl overflow-hidden min-h-[120px]"
        >
          <LinearGradient
            colors={['#0f172a', '#1e3a5f', '#1e40af']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ paddingHorizontal: 20, paddingVertical: 24 }}
          >
            <Text className="text-white text-xl font-bold mb-2 text-center">
              מוכנים למעמקים?
            </Text>
            <Text className="text-white/95 text-base font-medium leading-6 text-center">
              לחצו על + כדי להתחיל את מסע הצלילה שלכם
            </Text>
          </LinearGradient>
        </Pressable>

        {/* דקורציה: קו גלי עדין */}
        <View className="h-8 mt-4 opacity-30 items-center justify-center">
          <View className="w-full h-px bg-sky-200 mx-8 rounded-full" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-1 bg-white rounded-2xl p-3 shadow-sm shadow-black/10 border border-slate-100 items-center">
      {icon}
      <Text
        className={`text-slate-600 text-xs font-medium mt-2 ${tw.textStart}`}
      >
        {label}
      </Text>
      <Text className="text-[#1e3a5f] text-lg font-bold mt-0.5">{value}</Text>
    </View>
  );
}
