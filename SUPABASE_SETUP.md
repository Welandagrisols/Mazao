# Supabase Database Setup Instructions

## Prerequisites
You should have already provided your Supabase credentials:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

## Step 1: Access Supabase SQL Editor
1. Go to your Supabase project dashboard at https://supabase.com
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query" to create a new SQL query

## Step 2: Run the Database Schema
1. Open the file `supabase-schema.sql` in this project
2. Copy the entire contents of the file
3. Paste it into the Supabase SQL Editor
4. Click the "Run" button (or press Ctrl/Cmd + Enter)

## What This Creates
The SQL script will create:

### Tables
- **products** - Store inventory items with stock levels and pricing
- **sales** - Record all sales transactions
- **sale_items** - Individual items within each sale
- **customers** - Customer contact and enterprise information
- **advisories** - Automated agricultural advisory schedules
- **expenses** - Business expense tracking

### Security
- Row Level Security (RLS) enabled on all tables
- Policies that allow authenticated users full access to their data
- Foreign key constraints to maintain data integrity

### Sample Data
- 6 sample products (feeds, seeds, fertilizers, vaccines)
- 4 sample customers from different agricultural enterprises
- You can remove this sample data from the SQL file if you prefer to start fresh

## Step 3: Verify Setup
1. Go to "Table Editor" in Supabase
2. You should see all 6 tables listed
3. Check that the sample data appears in the products and customers tables

## Step 4: Start Using the App
Once the database is set up:
1. Return to your Replit app
2. Sign up for a new account or log in
3. Start adding your own products, customers, and making sales!

## Troubleshooting

### Error: "relation already exists"
If you see this error, it means the tables were already created. You can either:
- Drop the existing tables first (⚠️ This will delete all data!)
- Skip this step if tables are already set up correctly

### Error: "permission denied"
Make sure you're running the SQL as the database owner. You should be automatically authenticated when using the Supabase SQL Editor.

### Sample data not appearing
If sample data doesn't insert, it's likely because of the `ON CONFLICT DO NOTHING` clause. This is normal and can be ignored.

## Need Help?
- Check the Supabase documentation: https://supabase.com/docs
- Review your project's database logs in the Supabase dashboard
- Make sure your RLS policies are correctly set up
