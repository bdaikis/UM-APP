import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import i18n from '@/i18n';
import { DisplayNameScreen } from '../DisplayNameScreen';

const mockSaveDisplayName = jest.fn();
const mockRefreshProfile = jest.fn();

jest.mock('../api', () => ({
  saveDisplayName: (...args: unknown[]) => mockSaveDisplayName(...args),
}));
jest.mock('@/auth/AuthProvider', () => ({
  useAuth: () => ({ refreshProfile: mockRefreshProfile }),
}));

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

beforeEach(() => {
  mockSaveDisplayName.mockReset().mockResolvedValue(undefined);
  mockRefreshProfile.mockReset().mockResolvedValue(undefined);
});

describe('DisplayNameScreen', () => {
  it('refuses a 1-character name without saving', async () => {
    await render(<DisplayNameScreen />);
    await fireEvent.changeText(screen.getByLabelText('Display name'), ' A ');
    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Use at least 2 characters.')).toBeOnTheScreen();
    expect(mockSaveDisplayName).not.toHaveBeenCalled();
  });

  it('saves the trimmed name and reloads the profile', async () => {
    await render(<DisplayNameScreen />);
    await fireEvent.changeText(screen.getByLabelText('Display name'), '  Ali  ');
    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(mockSaveDisplayName).toHaveBeenCalledWith('Ali'));
    await waitFor(() => expect(mockRefreshProfile).toHaveBeenCalled());
  });
});
