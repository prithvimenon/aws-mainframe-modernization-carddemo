import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/useAuth';
import type { LoginCredentials } from '@/types';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');

  const { register, handleSubmit } = useForm<LoginCredentials>({
    defaultValues: { userId: '', password: '' },
  });

  const onSubmit = (data: LoginCredentials) => {
    setErrorMessage('');
    const result = login(data);

    if (result.success) {
      navigate('/menu');
    } else {
      setErrorMessage(result.error ?? 'Login failed');
    }
  };

  return (
    <AppLayout
      transactionId="CC00"
      programName="COSGN00C"
      errorMessage={errorMessage}
      functionKeys="Enter = Sign-on | F3 = Exit"
    >
      <div className="flex flex-col items-center justify-center min-h-96 gap-8">
        <h2 className="text-white text-lg font-bold tracking-wide">
          Sign On
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-md space-y-6"
        >
          <div className="flex items-center gap-4">
            <label htmlFor="userId" className="w-28 text-right text-green-300">
              User ID:
            </label>
            <input
              id="userId"
              type="text"
              maxLength={8}
              autoFocus
              className="flex-1 bg-slate-900 border border-slate-600 text-green-400 font-mono px-3 py-1.5 focus:outline-none focus:border-green-400 uppercase"
              {...register('userId')}
            />
          </div>

          <div className="flex items-center gap-4">
            <label
              htmlFor="password"
              className="w-28 text-right text-green-300"
            >
              Password:
            </label>
            <input
              id="password"
              type="password"
              maxLength={8}
              className="flex-1 bg-slate-900 border border-slate-600 text-green-400 font-mono px-3 py-1.5 focus:outline-none focus:border-green-400 uppercase"
              {...register('password')}
            />
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-600 text-white font-mono px-8 py-2 border border-green-500 transition-colors"
            >
              Sign On
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
