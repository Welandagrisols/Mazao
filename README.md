# Agrovet Manager - Mobile-First PWA

A comprehensive Progressive Web App for managing agricultural businesses, built with modern web technologies.

## 🎯 Features

### Core Modules
- **Authentication** - Secure login/signup with Supabase Auth
- **Dashboard** - Real-time business metrics and quick actions
- **Sales** - Point of sale with cart, multiple payment methods, and receipt generation
- **Inventory** - Product management with stock tracking and expiry alerts
- **Customers** - Contact management with enterprise type and credit tracking
- **Reports** - Visual analytics with charts and key performance indicators
- **Settings** - Business profile and account management

### Key Capabilities
- 📱 Mobile-first responsive design
- 🔄 Real-time data synchronization
- 💳 Multiple payment methods (Cash, Credit, M-Pesa)
- 📊 Sales analytics and trend visualization
- ⚠️ Low stock and expiry date alerts
- 👥 Customer relationship management
- 🧾 Digital receipt generation
- 📦 Automatic inventory deduction
- 🌐 PWA installable on mobile devices

## 🚀 Getting Started

### Prerequisites
1. A Supabase account (free tier works great!)
2. Node.js 18+ installed
3. Your Supabase project credentials

### Setup Instructions

#### 1. Clone and Install
```bash
# Install dependencies
npm install
```

#### 2. Configure Supabase
Your Supabase credentials are already configured in Replit Secrets:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

#### 3. Set Up Database
Follow the instructions in `SUPABASE_SETUP.md` to:
1. Open your Supabase SQL Editor
2. Run the SQL script from `supabase-schema.sql`
3. Verify tables are created successfully

This will create all necessary tables, indexes, and security policies.

#### 4. Run the Application
```bash
npm run dev
```

The app will be available at http://localhost:5000

#### 5. Create Your Account
1. Navigate to the auth page
2. Sign up with your email and password
3. Start managing your agrovet business!

## 📱 Installing as PWA

### On Android
1. Open the app in Chrome
2. Tap the menu (⋮)
3. Select "Add to Home Screen"
4. Tap "Add"

### On iOS
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Tap "Add"

## 🗄️ Database Schema

### Tables
- **products** - Inventory items with stock, price, expiry
- **sales** - Sales transactions with payment method
- **sale_items** - Line items for each sale
- **customers** - Customer profiles and enterprise types
- **advisories** - Agricultural advisory schedules
- **expenses** - Business expense tracking

All tables include Row Level Security (RLS) policies for data protection.

## 🎨 Design System

### Colors
- Primary: Agricultural Green (#22c55e)
- Warning: Amber (low stock alerts)
- Danger: Red (expired items)
- Info: Blue (advisories)

### Layout
- Mobile-first approach (< 500px optimized)
- Bottom navigation for main sections
- Card-based UI with consistent spacing
- Responsive grid layouts

### Components
Built with shadcn/ui for:
- Accessibility
- Consistent styling
- Mobile-friendly interactions

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **TailwindCSS** for styling
- **shadcn/ui** component library
- **Wouter** for routing
- **TanStack Query** for data management
- **React Hook Form** + Zod for forms
- **Recharts** for data visualization

### Backend
- **Supabase** (PostgreSQL + Auth + Realtime)
- Row Level Security policies
- Real-time subscriptions
- Built-in authentication

### PWA Features
- Offline support via Service Worker
- Installable on mobile devices
- App manifest for native-like experience

## 📁 Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities and Supabase client
│   │   └── App.tsx         # Main app with routing
│   └── index.html
├── shared/
│   └── schema.ts           # Shared types and validation
├── public/
│   ├── manifest.json       # PWA manifest
│   └── sw.js               # Service worker
├── supabase-schema.sql     # Database schema
└── SUPABASE_SETUP.md       # Database setup guide
```

## 🔒 Security

- Authentication via Supabase Auth
- Row Level Security on all tables
- Secure credential storage
- HTTPS required for PWA features

## 🎯 Usage Guide

### Making a Sale
1. Navigate to Sales
2. Search and add products to cart
3. Adjust quantities as needed
4. Select customer (optional)
5. Choose payment method
6. Complete sale to generate receipt

### Managing Inventory
1. Go to Inventory
2. View all products with stock status
3. Add new products with details
4. Edit existing products
5. Monitor expiry dates

### Tracking Customers
1. Open Customers section
2. Add customer with contact info
3. View purchase history
4. Track credit balances
5. Add notes for follow-ups

### Viewing Reports
1. Access Reports page
2. Select time period (Day/Week/Month)
3. View sales trends chart
4. Check key metrics cards

## 🔧 Troubleshooting

### "Error connecting to database"
- Verify Supabase credentials in Secrets
- Check database schema is deployed
- Ensure RLS policies are active

### "Products not showing"
- Run the database setup SQL
- Check Supabase table editor
- Verify authentication is working

### PWA not installing
- Ensure HTTPS is enabled
- Check manifest.json is accessible
- Verify service worker registration

## 📈 Future Enhancements

- Advisory automation for farmers
- SMS/WhatsApp notifications
- Barcode scanning
- PDF export for receipts
- Supplier management
- Multi-user support with roles
- Data export/backup

## 🤝 Support

For issues or questions:
1. Check `SUPABASE_SETUP.md` for database issues
2. Review Supabase logs in dashboard
3. Verify environment variables are set

## 📄 License

This project is built for agricultural business management. Feel free to customize for your specific needs!

---

**Built with ❤️ for the agricultural community**
