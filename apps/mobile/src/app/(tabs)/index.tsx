import { useTranslation } from 'react-i18next';

import { Body, Screen } from '@/components/Form';

// Placeholder until milestone 2 (the map).
export default function MapTab() {
  const { t } = useTranslation();
  return (
    <Screen>
      <Body>{t('home.mapComingSoon')}</Body>
    </Screen>
  );
}
