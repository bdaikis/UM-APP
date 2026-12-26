import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import i18n from '@/i18n';
import { SignInScreen } from '../SignInScreen';

const mockSignInWithOtp = jest.fn();
const mockVerifyOtp = jest.fn();

jest.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithOtp: (...args: unknown[]) => mockSignInWithOtp(...args),
      verifyOtp: (...args: unknown[]) => mockVerifyOtp(...args),
    },
  },
}));

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

beforeEach(() => {
  mockSignInWithOtp.mockReset().mockResolvedValue({ data: {}, error: null });
  mockVerifyOtp.mockReset().mockResolvedValue({ data: { session: {} }, error: null });
});

async function submitEmail(email: string) {
  await fireEvent.changeText(screen.getByLabelText('UM email'), email);
  await fireEvent.press(screen.getByRole('button', { name: 'Send code' }));
}

describe('SignInScreen', () => {
  it('refuses a non-UM email without contacting the server', async () => {
    await render(<SignInScreen />);
    await submitEmail('someone@gmail.com');

    expect(await screen.findByText(/Use your UM email/)).toBeOnTheScreen();
    expect(mockSignInWithOtp).not.toHaveBeenCalled();
  });

  it('sends a code to the normalised UM email and shows the code step', async () => {
    await render(<SignInScreen />);
    await submitEmail('  Ali@Siswa.UM.edu.my ');

    await waitFor(() =>
      expect(mockSignInWithOtp).toHaveBeenCalledWith({
        email: 'ali@siswa.um.edu.my',
        options: { shouldCreateUser: true },
      }),
    );
    expect(await screen.findByText('We sent a 6-digit code to ali@siswa.um.edu.my.')).toBeOnTheScreen();
  });

  it('shows a translated error when the server refuses to send a code', async () => {
    mockSignInWithOtp.mockResolvedValue({ data: {}, error: { message: 'boom', status: 500 } });
    await render(<SignInScreen />);
    await submitEmail('ali@siswa.um.edu.my');

    expect(await screen.findByText(/Something went wrong/)).toBeOnTheScreen();
    expect(screen.queryByLabelText('6-digit code')).toBeNull();
  });

  it('verifies the code with the email', async () => {
    await render(<SignInScreen />);
    await submitEmail('lee@um.edu.my');
    await fireEvent.changeText(await screen.findByLabelText('6-digit code'), '123456');
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() =>
      expect(mockVerifyOtp).toHaveBeenCalledWith({ email: 'lee@um.edu.my', token: '123456', type: 'email' }),
    );
  });

  it('shows an error and stays on the code step when the code is wrong', async () => {
    mockVerifyOtp.mockResolvedValue({ data: {}, error: { message: 'Token has expired or is invalid', status: 403 } });
    await render(<SignInScreen />);
    await submitEmail('lee@um.edu.my');
    await fireEvent.changeText(await screen.findByLabelText('6-digit code'), '000000');
    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText(/That code is wrong or has expired/)).toBeOnTheScreen();
    expect(screen.getByLabelText('6-digit code')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Send a new code' })).toBeOnTheScreen();
  });

  it('shows the screen in Bahasa Malaysia when the language is ms', async () => {
    await i18n.changeLanguage('ms');
    await render(<SignInScreen />);
    expect(screen.getByText('Log masuk dengan e-mel UM anda')).toBeOnTheScreen();
    await i18n.changeLanguage('en');
  });
});
