export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  userType: 'A' | 'U'; // A = Admin, U = Regular User
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

export interface LoginCredentials {
  userId: string;
  password: string;
}

export interface Account {
  accountId: string;
  status: string;
  openedDate: string;
  expiryDate: string;
  reissueDate: string;
  creditLimit: number;
  cashCreditLimit: number;
  currentBalance: number;
  currentCycleCredit: number;
  currentCycleDebit: number;
  accountGroup: string;
  customerId: string;
}

export interface CreditCard {
  accountId: string;
  cardNumber: string;
  cardholderName: string;
  activeStatus: string;
  expiryMonth: string;
  expiryYear: string;
}

export interface Transaction {
  transactionId: string;
  cardNumber: string;
  typeCode: string;
  categoryCode: string;
  source: string;
  description: string;
  amount: number;
  originDate: string;
  processDate: string;
  merchantId: string;
  merchantName: string;
  merchantCity: string;
  merchantZip: string;
}
