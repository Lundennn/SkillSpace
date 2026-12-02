import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { requestPasswordReset } from '../../auth/api';
import { CenteredLayout } from '../../components/layout/CenteredLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';

export function PasswordRecoveryPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email ?? '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError('');
    const address = email.trim();
    try {
      const challenge = await requestPasswordReset(address);
      navigate('/email-confirm', {
        state: { ...challenge, email: address, purpose: 'password-recovery' },
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <CenteredLayout
      backText="Ко входу"
      backTo="/login"
      pageTitle="Восстановление пароля"
      pageSubtitle="Укажите почту аккаунта — отправим код для смены пароля."
      cardMaxWidth="576px"
    >
      <form className="auth-form" onSubmit={submit}>
        <Input
          id="recovery-email"
          label="ЭЛЕКТРОННАЯ ПОЧТА"
          type="email"
          placeholder="name@example.ru"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        {error && <p className="form-error-text" role="alert">{error}</p>}
        <Button type="submit" disabled={pending}>
          Отправить код <Icon name="arrow-right" size={16} />
        </Button>
      </form>
    </CenteredLayout>
  );
}
