import { useTranslation } from 'react-i18next';

import { Body, Screen } from '@/components/Form';

// Placeholder until milestone 3 (feedback).
export default function FeedbackTab() {
  const { t } = useTranslation();
  return (
    <Screen>
      <Body>{t('home.feedbackComingSoon')}</Body>
    </Screen>
  );
}
