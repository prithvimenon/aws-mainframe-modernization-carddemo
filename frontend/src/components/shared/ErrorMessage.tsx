interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <div className="bg-slate-800 px-4 py-1 font-mono text-sm">
      <span className="text-red-400">{message}</span>
    </div>
  );
}
