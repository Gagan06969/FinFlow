export const MOCK_TRANSACTIONS = [
  { id: 1, date: "2025-03-28", description: "Salary Deposit", amount: 8500, category: "Income", type: "credit", status: "completed" },
  { id: 2, date: "2025-03-27", description: "Rent Payment", amount: -2200, category: "Housing", type: "debit", status: "completed" },
  { id: 3, date: "2025-03-25", description: "Whole Foods Market", amount: -184.5, category: "Groceries", type: "debit", status: "completed" },
  { id: 4, date: "2025-03-24", description: "Netflix Subscription", amount: -18, category: "Entertainment", type: "debit", status: "completed" },
  { id: 5, date: "2025-03-23", description: "Freelance Project", amount: 1200, category: "Income", type: "credit", status: "completed" },
  { id: 6, date: "2025-03-22", description: "Uber Rides", amount: -47.3, category: "Transport", type: "debit", status: "completed" },
  { id: 7, date: "2025-03-20", description: "AWS Cloud Services", amount: -89, category: "Utilities", type: "debit", status: "pending" },
  { id: 8, date: "2025-03-19", description: "Gym Membership", amount: -55, category: "Health", type: "debit", status: "completed" },
  { id: 9, date: "2025-03-17", description: "Apple App Store", amount: -12.99, category: "Entertainment", type: "debit", status: "completed" },
  { id: 10, date: "2025-03-15", description: "Dividend Payment", amount: 310, category: "Income", type: "credit", status: "completed" },
  { id: 11, date: "2025-03-14", description: "Restaurant Dinner", amount: -93.4, category: "Dining", type: "debit", status: "completed" },
  { id: 12, date: "2025-03-12", description: "Electricity Bill", amount: -132, category: "Utilities", type: "debit", status: "completed" },
  { id: 13, date: "2025-03-10", description: "Online Course", amount: -199, category: "Education", type: "debit", status: "failed" },
  { id: 14, date: "2025-03-08", description: "Coffee Shops", amount: -68.5, category: "Dining", type: "debit", status: "completed" },
  { id: 15, date: "2025-03-05", description: "Investment Return", amount: 540, category: "Income", type: "credit", status: "completed" },
];

export const BALANCE_TREND = [
  { month: "Oct", balance: 18200 },
  { month: "Nov", balance: 19800 },
  { month: "Dec", balance: 17400 },
  { month: "Jan", balance: 21600 },
  { month: "Feb", balance: 23100 },
  { month: "Mar", balance: 24890 },
];

export const CATEGORIES = [
  "Income",
  "Housing",
  "Groceries",
  "Entertainment",
  "Transport",
  "Utilities",
  "Health",
  "Education",
  "Dining",
];

export const CATEGORY_COLORS = {
  Housing: "#6366f1", // indigo-500
  Groceries: "#8b5cf6", // violet-500
  Dining: "#ec4899", // pink-500
  Entertainment: "#f59e0b", // amber-500
  Transport: "#10b981", // emerald-500
  Utilities: "#3b82f6", // blue-500
  Health: "#ef4444", // red-500
  Education: "#14b8a6", // teal-500
  Income: "#10b981", // emerald-500
};
