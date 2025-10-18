# Agrovet Management PWA

## Project Overview
A mobile-first Progressive Web App (PWA) for managing agrovet businesses. This application helps agricultural businesses manage inventory, track sales, maintain customer relationships, and provide automated advisory services for farmers.

## Tech Stack
- **Frontend**: React 18 with TypeScript, Vite
- **UI Framework**: TailwindCSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL database, Authentication, Realtime)
- **State Management**: TanStack Query (React Query)
- **Routing**: Wouter
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts

## Features Implemented

### Authentication
- Email/password login and signup via Supabase Auth
- Protected routes with authentication guard
- Persistent sessions

### Dashboard
- Real-time metrics cards showing:
  - Today's sales total
  - Low stock items count
  - Active customers count
  - Pending follow-ups count
- Quick action buttons for common tasks
- Mobile-optimized layout with 2-column grid

### Sales Module
- Product search with real-time filtering
- Shopping cart with quantity management
- Multiple payment methods (Cash, Credit, M-Pesa)
- Customer selection for sales
- Automatic stock deduction after sale
- Digital receipt generation with modal display
- Real-time inventory sync

### Inventory Management
- Product listing with visual stock indicators
- Color-coded stock status badges (In Stock, Low Stock, Out of Stock)
- Expiry date tracking with warnings
- Add/Edit/Delete product operations
- Product fields: name, category, unit, stock, price, expiry date
- Stock level alerts

### Customer Management
- Customer profiles with avatar initials
- Contact information (phone, location)
- Enterprise type tracking (Poultry, Dairy, Crop, etc.)
- Credit balance monitoring
- Notes for field visits
- Customer listing and detail views

### Reports Dashboard
- Period selector (Day, Week, Month)
- Key metrics cards:
  - Total revenue
  - Stock value
  - Customer count
  - Average transaction value
- Sales trend chart (Last 7 days bar chart)
- Recharts integration for data visualization

### Settings
- Business information management
- Account logout functionality
- Prepared for future business profile features

### PWA Features
- Manifest.json configured for installability
- Theme color and app icons defined
- Mobile-optimized meta tags
- Ready for service worker integration

## Database Schema (Supabase)

### Tables
- **products**: id, name, category, unit, stock, price, expiry_date, created_at
- **sales**: id, date, total, payment_method, customer_id, created_at
- **sale_items**: id, sale_id, product_id, quantity, subtotal, created_at
- **customers**: id, name, phone, location, enterprise_type, balance, notes, created_at
- **advisories**: id, customer_id, product_id, schedule_date, advisory_type, status, created_at
- **expenses**: id, date, description, amount, category, created_at

## Design System
- **Primary Color**: Agricultural Green (#22c55e)
- **Mobile-First**: Optimized for screens < 500px
- **Bottom Navigation**: Fixed navigation bar with 5 main sections
- **Consistent Spacing**: Using Tailwind spacing scale (2, 3, 4, 6, 8)
- **Typography**: Inter font family
- **Components**: Using shadcn/ui for consistent, accessible UI

## User Preferences
- Mobile-first approach is critical
- Clean, minimal design with focus on data visibility
- Quick access to daily tasks
- Real-time updates for inventory and sales

## Recent Changes (October 18, 2025)
- **Critical Fixes Applied:**
  - Fixed SQL table creation order in supabase-schema.sql (customers and products created first before dependent tables)
  - Added comprehensive data-testid attributes across all pages for automated testing
  - Bottom navigation buttons now have proper test IDs
  - Enhanced test coverage on dashboard quick actions, sales cart items, and form elements
- **MVP Complete:**
  - All 6 database tables with Row Level Security policies
  - Complete authentication flow with Supabase Auth
  - Full CRUD operations for products, sales, customers
  - Real-time dashboard metrics
  - Shopping cart with multiple payment methods
  - Mobile-first responsive design with bottom navigation
  - PWA configuration with manifest and service worker
- **Quality Assurance:**
  - Architect review: PASS
  - SQL migration verified to execute without errors
  - All core user journeys functional
  - Comprehensive data-testid coverage for testing

## Environment Variables
- `VITE_SUPABASE_URL`: Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Supabase anonymous/public key

## Next Steps (Future Enhancements)
- Advisory/Extension Tracking automation
- SMS/WhatsApp notifications for reminders
- Barcode scanning for product entry
- Offline mode with service worker
- PDF export for receipts and reports
- Supplier management module
- Multi-user support with role-based permissions
- Data backup and export functionality
