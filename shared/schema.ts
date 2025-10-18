import { z } from "zod";

// Products Schema
export const productSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  category: z.string(),
  unit: z.string(),
  stock: z.number(),
  price: z.number(),
  expiry_date: z.string().nullable(),
  created_at: z.string(),
});

export const insertProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  category: z.string().min(1, "Category is required"),
  unit: z.string().min(1, "Unit is required"),
  stock: z.number().min(0, "Stock must be positive"),
  price: z.number().min(0, "Price must be positive"),
  expiry_date: z.string().nullable().optional(),
});

export type Product = z.infer<typeof productSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;

// Sales Schema
export const saleSchema = z.object({
  id: z.string().uuid(),
  date: z.string(),
  total: z.number(),
  payment_method: z.enum(["Cash", "Credit", "Mpesa"]),
  customer_id: z.string().uuid().nullable(),
  created_at: z.string(),
});

export const insertSaleSchema = z.object({
  total: z.number().min(0),
  payment_method: z.enum(["Cash", "Credit", "Mpesa"]),
  customer_id: z.string().uuid().nullable().optional(),
});

export type Sale = z.infer<typeof saleSchema>;
export type InsertSale = z.infer<typeof insertSaleSchema>;

// Sale Items Schema
export const saleItemSchema = z.object({
  id: z.string().uuid(),
  sale_id: z.string().uuid(),
  product_id: z.string().uuid(),
  quantity: z.number(),
  subtotal: z.number(),
  created_at: z.string(),
});

export const insertSaleItemSchema = z.object({
  sale_id: z.string().uuid(),
  product_id: z.string().uuid(),
  quantity: z.number().min(1),
  subtotal: z.number().min(0),
});

export type SaleItem = z.infer<typeof saleItemSchema>;
export type InsertSaleItem = z.infer<typeof insertSaleItemSchema>;

// Customers Schema
export const customerSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  phone: z.string(),
  location: z.string(),
  enterprise_type: z.string(),
  balance: z.number(),
  notes: z.string().nullable(),
  created_at: z.string(),
});

export const insertCustomerSchema = z.object({
  name: z.string().min(1, "Customer name is required"),
  phone: z.string().min(1, "Phone number is required"),
  location: z.string().min(1, "Location is required"),
  enterprise_type: z.string().min(1, "Enterprise type is required"),
  balance: z.number().optional().default(0),
  notes: z.string().nullable().optional(),
});

export type Customer = z.infer<typeof customerSchema>;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;

// Advisories Schema
export const advisorySchema = z.object({
  id: z.string().uuid(),
  customer_id: z.string().uuid(),
  product_id: z.string().uuid(),
  schedule_date: z.string(),
  advisory_type: z.string(),
  status: z.enum(["upcoming", "due_soon", "overdue", "completed"]),
  created_at: z.string(),
});

export const insertAdvisorySchema = z.object({
  customer_id: z.string().uuid(),
  product_id: z.string().uuid(),
  schedule_date: z.string(),
  advisory_type: z.string(),
  status: z.enum(["upcoming", "due_soon", "overdue", "completed"]).optional().default("upcoming"),
});

export type Advisory = z.infer<typeof advisorySchema>;
export type InsertAdvisory = z.infer<typeof insertAdvisorySchema>;

// Expenses Schema
export const expenseSchema = z.object({
  id: z.string().uuid(),
  date: z.string(),
  description: z.string(),
  amount: z.number(),
  category: z.string(),
  created_at: z.string(),
});

export const insertExpenseSchema = z.object({
  description: z.string().min(1, "Description is required"),
  amount: z.number().min(0, "Amount must be positive"),
  category: z.string().min(1, "Category is required"),
});

export type Expense = z.infer<typeof expenseSchema>;
export type InsertExpense = z.infer<typeof insertExpenseSchema>;

// Auth Schema
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;

// Settings Schema
export const businessSettingsSchema = z.object({
  business_name: z.string().min(1, "Business name is required"),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  logo_url: z.string().url().optional().nullable(),
});

export type BusinessSettings = z.infer<typeof businessSettingsSchema>;
