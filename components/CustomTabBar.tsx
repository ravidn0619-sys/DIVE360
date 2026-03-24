import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useRouter } from 'expo-router';
import { BookOpen, Compass, Home, Plus, Users } from 'lucide-react-native';
import { useCallback } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tw } from '@/lib/rtl';

const TAB_CONFIG: Record<string, { icon: typeof Home; label: string }> = {
  index: { icon: Home, label: 'Home' },
  logbook: { icon: BookOpen, label: 'Logbook' },
  community: { icon: Users, label: 'Community' },
  sites: { icon: Compass, label: 'Sites' },
};

const ACTIVE_COLOR = '#1e3a5f';
const INACTIVE_COLOR = '#64748b';
const FAB_TEAL = '#14b8a6';

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const visibleRoutes = state.routes.filter(
    (route) =>
      route.name in TAB_CONFIG &&
      route.name !== 'add-dive' &&
      route.name !== 'settings'
  );

  const handleAddDive = useCallback(() => {
    router.push('/(authenticated)/add-dive');
  }, [router]);

  return (
    <View
      className={`${tw.flexRow} items-center px-3 gap-2`}
      style={{ paddingBottom: Math.max(insets.bottom, 12), paddingTop: 8 }}
    >
      {/* פס טאבים בצורת כדורית – FAB אחרי הטאבים ב-DOM כדי שב-RTL יופיע בצד השמאלי */}
      <View
        className={`flex-1 ${tw.flexRow} items-center justify-between rounded-full bg-white px-2 py-2.5 shadow-lg shadow-black/12 border border-slate-100`}
      >
        {visibleRoutes[0] && (
          <TabButton
            route={visibleRoutes[0]}
            isFocused={state.routes[state.index]?.key === visibleRoutes[0].key}
            navigation={navigation}
          />
        )}
        {visibleRoutes[1] && (
          <TabButton
            route={visibleRoutes[1]}
            isFocused={state.routes[state.index]?.key === visibleRoutes[1].key}
            navigation={navigation}
          />
        )}
        {visibleRoutes[2] && (
          <TabButton
            route={visibleRoutes[2]}
            isFocused={state.routes[state.index]?.key === visibleRoutes[2].key}
            navigation={navigation}
          />
        )}
        {visibleRoutes[3] && (
          <TabButton
            route={visibleRoutes[3]}
            isFocused={state.routes[state.index]?.key === visibleRoutes[3].key}
            navigation={navigation}
          />
        )}
      </View>

      <Pressable
        onPress={handleAddDive}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="התחל צלילה"
        className="items-center justify-center"
      >
        <View
          className="w-[52px] h-[52px] rounded-full items-center justify-center border-4 border-white shadow-lg shadow-black/20"
          style={{ backgroundColor: FAB_TEAL }}
        >
          <Plus size={28} color="white" strokeWidth={2.5} />
        </View>
      </Pressable>
    </View>
  );
}

function TabButton({
  route,
  isFocused,
  navigation,
}: {
  route: { key: string; name: string };
  isFocused: boolean;
  navigation: BottomTabBarProps['navigation'];
}) {
  const config = TAB_CONFIG[route.name];
  if (!config) return null;

  const color = isFocused ? ACTIVE_COLOR : INACTIVE_COLOR;
  const Icon = config.icon;

  const onPress = () => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });
    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name);
    }
  };

  return (
    <Pressable
      onPress={onPress}
      accessible={true}
      accessibilityRole="tab"
      accessibilityLabel={config.label}
      accessibilityState={{ selected: isFocused }}
      className="flex-1 items-center justify-center py-1 min-w-[56px]"
    >
      <View
        className={`items-center justify-center rounded-full p-1.5 ${isFocused ? 'bg-sky-100' : ''}`}
      >
        <Icon size={22} color={color} />
      </View>
      <Text className="text-[10px] mt-0.5 font-semibold" style={{ color }}>
        {config.label}
      </Text>
    </Pressable>
  );
}
