import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/useAuth';

interface MenuItem {
  label: string;
  path: string;
}

const USER_MENU_ITEMS: MenuItem[] = [
  { label: 'Account View', path: '/account/view' },
  { label: 'Account Update', path: '/account/update' },
  { label: 'Credit Card List', path: '/card/list' },
  { label: 'Credit Card View', path: '/card/view' },
  { label: 'Credit Card Update', path: '/card/update' },
  { label: 'Transaction List', path: '/transaction/list' },
  { label: 'Transaction View', path: '/transaction/view' },
  { label: 'Transaction Add', path: '/transaction/add' },
  { label: 'Transaction Reports', path: '/reports' },
  { label: 'Bill Payment', path: '/bill-payment' },
];

const ADMIN_MENU_ITEMS: MenuItem[] = [
  ...USER_MENU_ITEMS,
  { label: 'User Management', path: '/admin/users' },
];

export function MainMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.userType === 'A';
  const menuItems = isAdmin ? ADMIN_MENU_ITEMS : USER_MENU_ITEMS;
  const transactionId = isAdmin ? 'CA00' : 'CM00';
  const programName = isAdmin ? 'COADM01C' : 'COMEN01C';
  const title = isAdmin ? 'Admin Menu' : 'Main Menu';

  const handleSelect = (item: MenuItem) => {
    navigate(item.path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppLayout
      transactionId={transactionId}
      programName={programName}
      functionKeys="Enter = Select | F3 = Exit (Sign Off)"
    >
      <div className="flex flex-col items-center gap-6 py-4">
        <h2 className="text-white text-lg font-bold tracking-wide">{title}</h2>

        <div className="w-full max-w-lg">
          {menuItems.map((item, index) => (
            <button
              key={item.path}
              onClick={() => handleSelect(item)}
              className="w-full text-left px-4 py-2 hover:bg-slate-700 transition-colors flex items-center gap-4 border-b border-slate-700"
            >
              <span className="text-yellow-300 w-8 text-right">
                {String(index + 1).padStart(2, '0')}.
              </span>
              <span className="text-green-400">{item.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="mt-4 bg-red-800 hover:bg-red-700 text-white font-mono px-6 py-2 border border-red-600 transition-colors"
        >
          Sign Off (F3)
        </button>
      </div>
    </AppLayout>
  );
}
