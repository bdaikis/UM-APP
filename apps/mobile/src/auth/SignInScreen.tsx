import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body, Button, ErrorText, Field, Screen, Title } from '@/components/Form';
import { supabase } from '@/lib/supabase';
import { classifyUmEmail } from './umEmail';

type Step = { name: 'email' } | { name: 'code'; email: string };
type ErrorKey = 'signIn.notUmEmail' | 'signIn.wrongCode' | 'common.somethingWentWrong';

export function SignInScreen() {
  const { t } = useTranslation();
  const [step, setStep] = useState<Step>({ name: 'email' });
  const [emailInput, setEmailInput] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<ErrorKey | null>(null);
  const [busy, setBusy] = useState(false);

  async function sendCode(email: string): Promise<boolean> {
    setBusy(true);
    setError(null);
    const { error: sendError } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    setBusy(false);
    if (sendError) {
      // 403 means the server refused the domain, which the app check should already have caught.
      setError(sendError.status === 403 ? 'signIn.notUmEmail' : 'common.somethingWentWrong');
      return false;
    }
    return true;
  }

  async function onSubmitEmail() {
    const um = classifyUmEmail(emailInput);
    if (!um) {
      setError('signIn.notUmEmail');
      return;
    }
    if (await sendCode(um.email)) {
      setCode('');
      setStep({ name: 'code', email: um.email });
    }
  }

  async function onSubmitCode(email: string) {
    setBusy(true);
    setError(null);
    const { error: verifyError } = await supabase.auth.verifyOtp({ email, token: code.trim(), type: 'email' });
    setBusy(false);
    // On success the auth listener updates the session and the root layout moves on.
    if (verifyError) setError(verifyError.status && verifyError.status < 500 ? 'signIn.wrongCode' : 'common.somethingWentWrong');
  }

  if (step.name === 'code') {
    return (
      <Screen>
        <Title>{t('signIn.codeTitle')}</Title>
        <Body>{t('signIn.codeSentTo', { email: step.email })}</Body>
        <Field
          label={t('signIn.codeLabel')}
          value={code}
          onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={6}
          autoFocus
        />
        {error && <ErrorText>{t(error)}</ErrorText>}
        <Button label={t('signIn.verify')} busy={busy} onPress={() => void onSubmitCode(step.email)} />
        <Button label={t('signIn.resend')} variant="link" onPress={() => void sendCode(step.email)} />
        <Button
          label={t('signIn.changeEmail')}
          variant="link"
          onPress={() => {
            setError(null);
            setStep({ name: 'email' });
          }}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <Title>{t('signIn.title')}</Title>
      <Body>{t('signIn.subtitle')}</Body>
      <Field
        label={t('signIn.emailLabel')}
        placeholder={t('signIn.emailPlaceholder')}
        value={emailInput}
        onChangeText={setEmailInput}
        keyboardType="email-address"
        textContentType="emailAddress"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {error && <ErrorText>{t(error)}</ErrorText>}
      <Button label={t('signIn.sendCode')} busy={busy} onPress={() => void onSubmitEmail()} />
    </Screen>
  );
}
