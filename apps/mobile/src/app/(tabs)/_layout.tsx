import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@/auth/AuthProvider';
import { Button, colors } from '@/components/Form';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { signOut } = useAuth();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerRight: () => <Button label={t('common.signOut')} variant="link" onPress={() => void signOut()} />,
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabs.map') }} />
      <Tabs.Screen name="feedback" options={{ title: t('tabs.feedback') }} />
    </Tabs>
  );
}
