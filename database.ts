import { User, Product, Order, WithdrawRequest, Dispute, SupportTicket, Favorite } from '../types';

// Simulated database with localStorage persistence
class Database {
  private users: User[] = [];
  private products: Product[] = [];
  private orders: Order[] = [];
  private withdraws: WithdrawRequest[] = [];
  private disputes: Dispute[] = [];
  private tickets: SupportTicket[] = [];
  private favorites: Favorite[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    if (typeof window === 'undefined') return;
    try {
      this.users = JSON.parse(localStorage.getItem('ds_users') || '[]');
      this.products = JSON.parse(localStorage.getItem('ds_products') || '[]');
      this.orders = JSON.parse(localStorage.getItem('ds_orders') || '[]');
      this.withdraws = JSON.parse(localStorage.getItem('ds_withdraws') || '[]');
      this.disputes = JSON.parse(localStorage.getItem('ds_disputes') || '[]');
      this.tickets = JSON.parse(localStorage.getItem('ds_tickets') || '[]');
      this.favorites = JSON.parse(localStorage.getItem('ds_favorites') || '[]');
    } catch (e) {
      console.error('Failed to load from storage');
    }
  }

  private saveToStorage() {
    if (typeof window === 'undefined') return;
    localStorage.setItem('ds_users', JSON.stringify(this.users));
    localStorage.setItem('ds_products', JSON.stringify(this.products));
    localStorage.setItem('ds_orders', JSON.stringify(this.orders));
    localStorage.setItem('ds_withdraws', JSON.stringify(this.withdraws));
    localStorage.setItem('ds_disputes', JSON.stringify(this.disputes));
    localStorage.setItem('ds_tickets', JSON.stringify(this.tickets));
    localStorage.setItem('ds_favorites', JSON.stringify(this.favorites));
  }

  // Users
  createUser(user: User): User {
    this.users.push(user);
    this.saveToStorage();
    return user;
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  getUserById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates };
      this.saveToStorage();
      return this.users[index];
    }
    return undefined;
  }

  // Products
  createProduct(product: Product): Product {
    this.products.unshift(product);
    this.saveToStorage();
    return product;
  }

  getProducts(platform?: string): Product[] {
    if (platform && platform !== 'All') {
      return this.products.filter(p => p.platform === platform);
    }
    return this.products;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getProductsBySeller(sellerId: string): Product[] {
    return this.products.filter(p => p.sellerId === sellerId);
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase();
    return this.products.filter(p => 
      p.platform.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.sellerName.toLowerCase().includes(q)
    );
  }

  // Orders
  createOrder(order: Order): Order {
    this.orders.unshift(order);
    this.saveToStorage();
    return order;
  }

  getOrdersByBuyer(buyerId: string): Order[] {
    return this.orders.filter(o => o.buyerId === buyerId);
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  // Withdraws
  createWithdrawRequest(request: WithdrawRequest): WithdrawRequest {
    this.withdraws.unshift(request);
    this.saveToStorage();
    return request;
  }

  getWithdrawsByUser(userId: string): WithdrawRequest[] {
    return this.withdraws.filter(w => w.userId === userId);
  }

  // Disputes
  createDispute(dispute: Dispute): Dispute {
    this.disputes.unshift(dispute);
    this.saveToStorage();
    return dispute;
  }

  getDisputesByUser(userId: string): Dispute[] {
    return this.disputes.filter(d => d.userId === userId);
  }

  // Support
  createTicket(ticket: SupportTicket): SupportTicket {
    this.tickets.unshift(ticket);
    this.saveToStorage();
    return ticket;
  }

  getTicketsByUser(userId: string): SupportTicket[] {
    return this.tickets.filter(t => t.userId === userId);
  }

  // Favorites
  addFavorite(userId: string, productId: string): Favorite {
    const existing = this.favorites.find(f => f.userId === userId && f.productId === productId);
    if (existing) return existing;
    
    const favorite: Favorite = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      productId
    };
    this.favorites.push(favorite);
    this.saveToStorage();
    return favorite;
  }

  removeFavorite(userId: string, productId: string): void {
    this.favorites = this.favorites.filter(f => !(f.userId === userId && f.productId === productId));
    this.saveToStorage();
  }

  getFavorites(userId: string): string[] {
    return this.favorites.filter(f => f.userId === userId).map(f => f.productId);
  }

  isFavorite(userId: string, productId: string): boolean {
    return this.favorites.some(f => f.userId === userId && f.productId === productId);
  }
}

export const db = new Database();