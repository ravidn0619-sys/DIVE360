import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useConvexAuth } from 'convex/react';
import { Redirect, Tabs, useRootNavigationState } from 'expo-router';
import { ActivityIndicator, I18nManager, View } from 'react-native';
import { CustomTabBar } from '@/components/CustomTabBar';
import { PAYMENT_SYSTEM_ENABLED } from '@/config/appConfig';
import { useRevenueCat } from '@/contexts/RevenueCatContext';
import { IS_RTL } from '@/lib/rtl';

const TAB_ORDER = [
  'index',
  'logbook',
  'add-dive',
  'community',
  'sites',
  'settings',
];

export default function AuthenticatedLayout() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { isPremium, isLoading: isRevenueCatLoading } = useRevenueCat();
  const navigationState = useRootNavigationState();

  if (!navigationState?.key) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#4fc3f7" />
      </View>
    );
  }

  if (isLoading || isRevenueCatLoading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#4fc3f7" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  if (PAYMENT_SYSTEM_ENABLED && !isPremium) {
    return <Redirect href="/(auth)/paywall" />;
  }

  const isNativeRTLEnabled = I18nManager.isRTL === true;
  const orderedTabs = isNativeRTLEnabled
    ? TAB_ORDER
    : IS_RTL
      ? [...TAB_ORDER].reverse()
      : TAB_ORDER;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // @ts-expect-error - tabBar exists in BottomTabNavigationOptions but expo-router types omit it
        tabBar: (props: BottomTabBarProps) => <CustomTabBar {...props} />,
      }}
    >
      {orderedTabs.map((name) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={
            name === 'add-dive' || name === 'settings'
              ? { href: null }
              : undefined
          }
        />
      ))}
    </Tabs>
  );
}
