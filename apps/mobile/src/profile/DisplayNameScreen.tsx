import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@/auth/AuthProvider';
import { Body, Button, ErrorText, Field, Screen, Title } from '@/components/Form';
import { saveDisplayName } from './api';
import { DISPLAY_NAME_MAX, validateDisplayName } from './displayName';

type ErrorKey = 'displayName.tooShort' | 'displayName.tooLong' | 'common.somethingWentWrong';

export function DisplayNameScreen() {
  const { t } = useTranslation();
  const { refreshProfile } = useAuth();
  const [name, setName] = useState('');
  const [error, setError] = useState<ErrorKey | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSave() {
    const result = validateDisplayName(name);
    if (!result.ok) {
      setError(`displayName.${result.error}`);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await saveDisplayName(result.value);
      // Once the profile has a name, the root layout shows the tabs.
      await refreshProfile();
    } catch {
      setError('common.somethingWentWrong');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Title>{t('displayName.title')}</Title>
      <Body>{t('displayName.subtitle')}</Body>
      <Field
        label={t('displayName.label')}
        value={name}
        onChangeText={setName}
        maxLength={DISPLAY_NAME_MAX + 10}
        autoComplete="nickname"
      />
      {error && <ErrorText>{t(error)}</ErrorText>}
      <Button label={t('displayName.save')} busy={busy} onPress={() => void onSave()} />
    </Screen>
  );
}
