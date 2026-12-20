
import { UserProfile, Transaction, PortfolioItem, Quest, Goal, Order } from '../types';

// Keys for persistence
const STORAGE_KEYS = {
  USER: 'mv_user',
  TRANSACTIONS: 'mv_transactions',
  PORTFOLIO: 'mv_portfolio',
  QUESTS: 'mv_quests',
  GOALS: 'mv_goals',
  ORDERS: 'mv_orders'
};

/**
 * Read a JSON value from storage. Corrupt or wrongly-shaped data returns the
 * fallback instead of throwing, so one bad key can't blank the whole app.
 */
export function readJson<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    if (value === null || typeof value !== 'object') return fallback;
    if (Array.isArray(value) !== Array.isArray(fallback ?? {})) return fallback;
    return value as T;
  } catch {
    return fallback;
  }
}

// Simulated Network Delay to make it feel like a real DB
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Database Methods ---

export const db = {
  user: {
    get: async (): Promise<UserProfile | null> => {
      await delay(200); // Simulate network fetch
      return readJson<UserProfile | null>(STORAGE_KEYS.USER, null);
    },
    update: async (data: Partial<UserProfile>): Promise<UserProfile> => {
      await delay(300); // Simulate network save
      const currentUser = readJson<Partial<UserProfile>>(STORAGE_KEYS.USER, {});
      const updatedUser = { ...currentUser, ...data } as UserProfile;
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      return updatedUser;
    },
    reset: async (defaultUser: UserProfile) => {
      await delay(500);
      Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
      return defaultUser;
    }
  },

  transactions: {
    getAll: async (): Promise<Transaction[]> => {
      await delay(100);
      return readJson<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
    },
    add: async (transaction: Transaction): Promise<Transaction[]> => {
      await delay(200);
      const current = readJson<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
      const updated = [...current, transaction];
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(updated));
      return updated;
    },
    update: async (transaction: Transaction): Promise<Transaction[]> => {
      await delay(200);
      const current = readJson<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
      const updated = current.map(t => t.id === transaction.id ? transaction : t);
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(updated));
      return updated;
    },
    delete: async (id: string): Promise<Transaction[]> => {
      await delay(200);
      const current = readJson<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
      const updated = current.filter(t => t.id !== id);
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(updated));
      return updated;
    }
  },

  portfolio: {
    get: async (): Promise<PortfolioItem[]> => {
      return readJson<PortfolioItem[]>(STORAGE_KEYS.PORTFOLIO, []);
    },
    save: async (portfolio: PortfolioItem[]): Promise<void> => {
      await delay(200);
      localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolio));
    }
  },

  quests: {
    get: async (defaults: Quest[]): Promise<Quest[]> => {
      return readJson<Quest[]>(STORAGE_KEYS.QUESTS, defaults);
    },
    save: async (quests: Quest[]): Promise<void> => {
      localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(quests));
    }
  },

  goals: {
    get: async (): Promise<Goal[]> => {
      return readJson<Goal[]>(STORAGE_KEYS.GOALS, []);
    },
    save: async (goals: Goal[]): Promise<void> => {
      await delay(200);
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    }
  },

  orders: {
    getAll: async (): Promise<Order[]> => {
      return readJson<Order[]>(STORAGE_KEYS.ORDERS, []);
    },
    add: async (order: Order): Promise<Order[]> => {
      await delay(100);
      const current = readJson<Order[]>(STORAGE_KEYS.ORDERS, []);
      const updated = [...current, order];
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      return updated;
    },
    delete: async (id: string): Promise<Order[]> => {
      await delay(100);
      const current = readJson<Order[]>(STORAGE_KEYS.ORDERS, []);
      const updated = current.filter(o => o.id !== id);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      return updated;
    }
  }
};
