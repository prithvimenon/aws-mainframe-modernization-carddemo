interface HeaderBarProps {
  transactionId: string;
  programName: string;
  title1?: string;
  title2?: string;
}

export function HeaderBar({
  transactionId,
  programName,
  title1 = 'CardDemo',
  title2 = 'Credit Card Demo Application',
}: HeaderBarProps) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit',
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="bg-slate-800 text-green-400 px-4 py-2 font-mono text-sm border-b border-slate-600">
      <div className="flex justify-between items-center">
        <span className="text-yellow-300">Tran: {transactionId}</span>
        <span className="text-white font-bold">{title1}</span>
        <span>Date: {dateStr}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-yellow-300">Prog: {programName}</span>
        <span className="text-white">{title2}</span>
        <span>Time: {timeStr}</span>
      </div>
    </div>
  );
}
