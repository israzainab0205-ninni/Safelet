// Mock Data Service - Stores all data in memory
// This replaces Supabase for development/demo purposes

export type UserRole = 'parent' | 'child';
export type AllowanceFrequency = 'weekly' | 'monthly' | 'one_time';
export type AllowanceStatus = 'active' | 'paused';
export type GoalStatus = 'in_progress' | 'completed';
export type TransactionType = 'allowance' | 'peer_transfer' | 'goal_reward';
export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  parent_id?: string;
  balance?: string;
  giving_balance?: string;
  created_at: string;
}

export interface Allowance {
  id: string;
  parent_id: string;
  child_id: string;
  amount: number;
  frequency: AllowanceFrequency;
  status: AllowanceStatus;
  created_at: string;
}

export interface SavingsGoal {
  id: string;
  child_id: string;
  goal_name: string;
  target_amount: number;
  saved_amount: number;
  status: GoalStatus;
  created_at: string;
  category?: string;
}

export interface Transaction {
  id: string;
  from_user: string;
  to_user: string;
  amount: number;
  type: TransactionType;
  created_at: string;
}

export interface Request {
  id: string;
  parent_id: string;
  child_id: string;
  amount: number;
  type?: string;
  description?: string;
  item?: string;
  priority?: string;
  status: RequestStatus;
  created_at: string;
}

class MockDataService {
  private users: User[] = [];
  private allowances: Allowance[] = [];
  private goals: SavingsGoal[] = [];
  private transactions: Transaction[] = [];
  private requests: Request[] = [];
  private currentUserId: string | null = null;

  constructor() {
    this.initializeFakeData();
  }

  private initializeFakeData() {
    // Create fake parent user
    const parentId = 'parent-1';
    const parent: User = {
      id: parentId,
      name: 'John Parent',
      email: 'parent@example.com',
      role: 'parent',
      balance: '1500.00',
      giving_balance: '100.00',
      created_at: new Date().toISOString(),
    };

    // Create fake children
    const child1: User = {
      id: 'child-1',
      name: 'Emma Smith',
      email: 'emma@example.com',
      role: 'child',
      parent_id: parentId,
      balance: '45.50',
      giving_balance: '5.00',
      created_at: new Date().toISOString(),
    };

    const child2: User = {
      id: 'child-2',
      name: 'Lucas Smith',
      email: 'lucas@example.com',
      role: 'child',
      parent_id: parentId,
      balance: '32.00',
      created_at: new Date().toISOString(),
    };

    const child3: User = {
      id: 'child-3',
      name: 'Liam Smith',
      email: 'liam@example.com',
      role: 'child',
      parent_id: parentId,
      balance: '12.40',
      giving_balance: '2.00',
      created_at: new Date().toISOString(),
    };

    this.users = [parent, child1, child2, child3];
    this.currentUserId = parentId;

    // Create fake allowances
    this.allowances = [
      {
        id: 'allowance-1',
        parent_id: parentId,
        child_id: child1.id,
        amount: 10,
        frequency: 'weekly',
        status: 'active',
        created_at: new Date().toISOString(),
      },
      {
        id: 'allowance-2',
        parent_id: parentId,
        child_id: child2.id,
        amount: 15,
        frequency: 'weekly',
        status: 'active',
        created_at: new Date().toISOString(),
      },
    ];

    // Create fake goals
    this.goals = [
      {
        id: 'goal-1',
        child_id: child1.id,
        goal_name: 'New Bike',
        target_amount: 200,
        saved_amount: 75,
        status: 'in_progress',
        created_at: new Date().toISOString(),
      },
      {
        id: 'goal-2',
        child_id: child1.id,
        goal_name: 'Video Game',
        target_amount: 60,
        saved_amount: 30,
        status: 'in_progress',
        created_at: new Date().toISOString(),
      },
      {
        id: 'goal-3',
        child_id: child2.id,
        goal_name: 'Toy Set',
        target_amount: 50,
        saved_amount: 20,
        status: 'in_progress',
        created_at: new Date().toISOString(),
      },
    ];

    // Create fake transactions
    this.transactions = [
      {
        id: 'trans-1',
        from_user: parentId,
        to_user: child1.id,
        amount: 10,
        type: 'allowance',
        created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      },
      {
        id: 'trans-2',
        from_user: parentId,
        to_user: child2.id,
        amount: 15,
        type: 'allowance',
        created_at: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
      },
      {
        id: 'trans-3',
        from_user: child1.id,
        to_user: child1.id,
        amount: 5,
        type: 'goal_reward',
        created_at: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      },
    ];

    // Create fake pending requests
    this.requests = [
      {
        id: 'request-1',
        parent_id: parentId,
        child_id: child1.id,
        amount: 25,
        type: 'purchase',
        description: 'New book for school',
        priority: 'medium',
        status: 'pending',
        created_at: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
      },
      {
        id: 'request-2',
        parent_id: parentId,
        child_id: child2.id,
        amount: 15,
        type: 'purchase',
        description: 'Art supplies',
        priority: 'low',
        status: 'pending',
        created_at: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
      },
    ];
  }

  // Auth methods
  getCurrentUser(): User | null {
    if (!this.currentUserId) return null;
    return this.users.find(u => u.id === this.currentUserId) || null;
  }

  setCurrentUser(userId: string | null) {
    this.currentUserId = userId;
  }

  // User methods
  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: string): User | null {
    return this.users.find(u => u.id === id) || null;
  }

  getChildrenByParentId(parentId: string): User[] {
    return this.users.filter(u => u.role === 'child' && u.parent_id === parentId);
  }

  addUser(user: Omit<User, 'id' | 'created_at'>): User {
    const newUser: User = {
      ...user,
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      created_at: new Date().toISOString(),
      balance: user.balance || '0.00',
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    this.users[index] = { ...this.users[index], ...updates };
    return this.users[index];
  }

  // Allowance methods
  getAllowances(): Allowance[] {
    return this.allowances;
  }

  getAllowancesByParentId(parentId: string): Allowance[] {
    return this.allowances.filter(a => a.parent_id === parentId);
  }

  getAllowancesByChildId(childId: string): Allowance[] {
    return this.allowances.filter(a => a.child_id === childId && a.status === 'active');
  }

  addAllowance(allowance: Omit<Allowance, 'id' | 'created_at'>): Allowance {
    const newAllowance: Allowance = {
      ...allowance,
      id: `allowance-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      created_at: new Date().toISOString(),
    };
    this.allowances.push(newAllowance);
    return newAllowance;
  }

  updateAllowance(id: string, updates: Partial<Allowance>): Allowance | null {
    const index = this.allowances.findIndex(a => a.id === id);
    if (index === -1) return null;
    this.allowances[index] = { ...this.allowances[index], ...updates };
    return this.allowances[index];
  }

  deleteAllowance(id: string): boolean {
    const index = this.allowances.findIndex(a => a.id === id);
    if (index === -1) return false;
    this.allowances.splice(index, 1);
    return true;
  }

  // Goal methods
  getGoals(): SavingsGoal[] {
    return this.goals;
  }

  getGoalsByChildId(childId: string): SavingsGoal[] {
    return this.goals.filter(g => g.child_id === childId);
  }

  addGoal(goal: Omit<SavingsGoal, 'id' | 'created_at' | 'saved_amount' | 'status'>): SavingsGoal {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      saved_amount: 0,
      status: 'in_progress',
      created_at: new Date().toISOString(),
    };
    this.goals.push(newGoal);
    return newGoal;
  }

  updateGoal(id: string, updates: Partial<SavingsGoal>): SavingsGoal | null {
    const index = this.goals.findIndex(g => g.id === id);
    if (index === -1) return null;
    this.goals[index] = { ...this.goals[index], ...updates };
    
    // Auto-complete if saved amount >= target
    if (this.goals[index].saved_amount >= this.goals[index].target_amount) {
      this.goals[index].status = 'completed';
    }
    
    return this.goals[index];
  }

  deleteGoal(id: string): boolean {
    const index = this.goals.findIndex(g => g.id === id);
    if (index === -1) return false;
    this.goals.splice(index, 1);
    return true;
  }

  // Transaction methods
  getTransactions(): Transaction[] {
    return this.transactions;
  }

  getTransactionsByUserId(userId: string): Transaction[] {
    return this.transactions.filter(
      t => t.from_user === userId || t.to_user === userId
    );
  }

  addTransaction(transaction: Omit<Transaction, 'id' | 'created_at'>): Transaction {
    const newTransaction: Transaction = {
      ...transaction,
      id: `trans-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      created_at: new Date().toISOString(),
    };
    this.transactions.push(newTransaction);
    return newTransaction;
  }

  // Request methods
  getRequests(): Request[] {
    return this.requests;
  }

  getRequestsByParentId(parentId: string, status?: RequestStatus): Request[] {
    let filtered = this.requests.filter(r => r.parent_id === parentId);
    if (status) {
      filtered = filtered.filter(r => r.status === status);
    }
    return filtered;
  }

  addRequest(request: Omit<Request, 'id' | 'created_at' | 'status'>): Request {
    const newRequest: Request = {
      ...request,
      id: `request-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending',
      created_at: new Date().toISOString(),
    };
    this.requests.push(newRequest);
    return newRequest;
  }

  updateRequest(id: string, updates: Partial<Request>): Request | null {
    const index = this.requests.findIndex(r => r.id === id);
    if (index === -1) return null;
    this.requests[index] = { ...this.requests[index], ...updates };
    return this.requests[index];
  }

  deleteRequest(id: string): boolean {
    const index = this.requests.findIndex(r => r.id === id);
    if (index === -1) return false;
    this.requests.splice(index, 1);
    return true;
  }
}

// Export singleton instance
export const mockDataService = new MockDataService();

