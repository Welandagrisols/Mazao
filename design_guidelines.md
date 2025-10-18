# Agrovet Management PWA - Design Guidelines

## Design Approach
**Utility-Focused Mobile Application** - This is a productivity tool for agrovet business management requiring efficiency, clarity, and quick access to critical functions. The design prioritizes usability and data visibility over decorative elements.

## Core Design Principles
- **Mobile-First**: Optimized for screens below 500px width
- **Action-Oriented**: Quick access to daily tasks (sales, stock checks, customer follow-ups)
- **Data-Dense with Clarity**: Display rich information without overwhelming users
- **Agricultural Context**: Professional yet approachable for farm business owners

## Color Palette

### Primary Colors
- **Background**: White (`0 0% 100%`)
- **Primary/Accent**: Agricultural Green (`142 71% 45%` - #22c55e)
- **Surface**: Light Gray (`0 0% 98%`)

### Functional Colors
- **Success**: Green `142 71% 45%`
- **Warning**: Amber `38 92% 50%` (for low stock alerts)
- **Danger**: Red `0 84% 60%` (for expired items)
- **Info**: Blue `217 91% 60%` (for advisory reminders)

### Text Colors
- **Primary Text**: `0 0% 9%`
- **Secondary Text**: `0 0% 45%`
- **Muted Text**: `0 0% 64%`

## Typography

### Font System
- **Primary Font**: Inter or System UI for maximum readability
- **Fallback**: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

### Type Scale
- **Headings**: Font weights 600-700
  - Page titles: text-2xl (24px)
  - Section headers: text-lg (18px)
  - Card titles: text-base (16px)
- **Body**: Font weight 400
  - Standard text: text-sm (14px)
  - Labels: text-xs (12px)
- **Data Display**: Font weight 500-600 for numerical values

## Layout System

### Spacing Primitives
Use consistent Tailwind spacing units: **2, 3, 4, 6, 8** (0.5rem, 0.75rem, 1rem, 1.5rem, 2rem)
- **Card padding**: p-4
- **Section spacing**: space-y-4, gap-4
- **Page margins**: px-4, py-6
- **Tight spacing**: gap-2 (for form fields, list items)

### Grid & Structure
- **Mobile Container**: Full width with px-4 padding
- **Card Grid**: Single column on mobile, 2 columns on tablet (md:grid-cols-2)
- **Bottom Navigation Height**: h-16 (4rem) with safe-area-inset-bottom

### Mobile Navigation
- **Bottom Tab Bar**: Fixed at bottom with 4-5 primary tabs
  - Dashboard | Sales | Inventory | Customers | Reports
- **Icons**: 24px size, green when active, gray when inactive
- **Labels**: text-xs below icons
- **Active State**: Green color + font-semibold

## Component Library

### Dashboard Cards
- **Metric Cards**: White background, rounded-lg, shadow-sm, border
- **Structure**: Icon (top-left) + Value (large, bold) + Label (muted)
- **Grid**: 2-column grid on mobile (grid-cols-2 gap-4)
- **Height**: Consistent min-h-24

### Sales Module Components
- **Product Search**: Full-width search bar with autocomplete dropdown
- **Cart Items**: List with product name, quantity selector (-/+), price, remove button
- **Payment Method Selector**: Radio buttons or pills (Cash, Credit, Mpesa)
- **Receipt Modal**: White card overlay with business header, itemized list, totals

### Inventory Components
- **Product List**: Card-based layout with:
  - Product name + category badge
  - Stock level with color indicator (green: adequate, amber: low, red: out)
  - Price + expiry date (highlighted if near/past expiry)
  - Quick actions: Edit, Restock, Delete
- **Stock Status Badges**: Pill-shaped with appropriate colors
- **Add/Edit Form**: Modal with fields for name, category, unit, price, stock, expiry

### Customer Components
- **Customer Cards**: Avatar/initials + name + phone + location + balance
- **Balance Indicator**: Red text if credit balance exists
- **Purchase History**: Timeline-style list with date, items, amount
- **Advisory Schedule**: Calendar-style cards with colored indicators for urgency

### Forms
- **Input Fields**: Rounded borders, focus:ring-green-500, consistent height (h-10)
- **Labels**: text-sm font-medium mb-1
- **Buttons**: 
  - Primary: bg-green-500 text-white rounded-md h-10
  - Secondary: border border-gray-300 rounded-md h-10
  - Danger: bg-red-500 text-white rounded-md h-10
- **Field Spacing**: space-y-4 for stacked forms

### Modals & Overlays
- **Structure**: Centered overlay with max-w-md, rounded-xl, p-6
- **Header**: text-lg font-semibold with close button (top-right)
- **Actions**: Flex row at bottom, gap-2, justify-end

### Tables (Reports)
- **Mobile-Optimized**: Card-based on mobile, switch to table on tablet+
- **Headers**: bg-gray-50, font-semibold, sticky top
- **Rows**: Alternate subtle background, tap highlight on mobile
- **Numerical Data**: Right-aligned, font-medium

## Icons
- **Library**: Lucide React icons (via shadcn/ui)
- **Standard Size**: 20px for UI elements, 24px for navigation, 16px for inline
- **Key Icons**:
  - Home: LayoutDashboard
  - Sales: ShoppingCart
  - Inventory: Package
  - Customers: Users
  - Reports: BarChart3
  - Advisory: Calendar
  - Add: Plus
  - Edit: Pencil
  - Delete: Trash2

## Advisory System Visual Design
- **Timeline Cards**: Vertical timeline with colored dots
- **Status Colors**:
  - Upcoming: Blue
  - Due Soon: Amber
  - Overdue: Red
  - Completed: Green
- **Advisory Types**: Badge with icon (syringe for vaccination, seedling for fertilizer)

## Reports Dashboard
- **Chart Style**: Simple bar/line charts using minimal colors (green primary, gray secondary)
- **Stat Cards**: 2x2 grid showing key metrics with trend indicators (↑ green, ↓ red)
- **Period Selector**: Segmented control (Day | Week | Month)

## PWA-Specific Design
- **Splash Screen**: White background with green logo/icon centered
- **App Icon**: Rounded square with green background, white symbol (plant/livestock icon)
- **Offline Indicator**: Toast notification at top when offline, subtle gray banner

## Animations
**Minimal and Purposeful Only**:
- Page transitions: Simple fade (100-150ms)
- Loading states: Spinner or skeleton screens
- Success feedback: Brief checkmark animation (200ms)
- No decorative animations

## Images
**Minimal Image Usage** - This is a data-focused utility app:
- **No Hero Section**: Dashboard starts immediately with metric cards
- **Product Images**: Optional small thumbnails (40x40px) in inventory lists
- **Customer Avatars**: Initials-based avatars, not photos
- **Empty States**: Simple illustrations (inline SVG) for empty lists

## Accessibility
- **Touch Targets**: Minimum 44x44px for all interactive elements
- **Contrast**: WCAG AA compliant (4.5:1 for text)
- **Focus States**: Visible ring-2 ring-green-500 for keyboard navigation
- **Labels**: All form inputs with visible labels, no placeholder-only fields

## Responsive Breakpoints
- **Mobile (default)**: < 640px (primary focus)
- **Tablet**: 640px - 1024px (optional 2-column layouts)
- **Desktop**: > 1024px (maintain mobile layout, just centered with max-width)