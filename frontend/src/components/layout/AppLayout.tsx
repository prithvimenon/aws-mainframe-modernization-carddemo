import type { ReactNode } from 'react';
import { HeaderBar } from './HeaderBar';
import { ErrorMessage } from '../shared/ErrorMessage';

interface AppLayoutProps {
  transactionId: string;
  programName: string;
  title1?: string;
  title2?: string;
  errorMessage?: string;
  functionKeys?: string;
  children: ReactNode;
}

export function AppLayout({
  transactionId,
  programName,
  title1,
  title2,
  errorMessage = '',
  functionKeys = '',
  children,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <HeaderBar
        transactionId={transactionId}
        programName={programName}
        title1={title1}
        title2={title2}
      />

      <main className="flex-1 bg-slate-800 text-green-400 font-mono text-sm px-4 py-3">
        {children}
      </main>

      <ErrorMessage message={errorMessage} />

      {functionKeys && (
        <div className="bg-slate-800 text-cyan-300 px-4 py-1 font-mono text-xs border-t border-slate-600">
          {functionKeys}
        </div>
      )}
    </div>
  );
}
