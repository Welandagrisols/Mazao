import { Link, useLocation } from "wouter";
import { LayoutDashboard, ShoppingCart, Package, Users, BarChart3 } from "lucide-react";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/sales", icon: ShoppingCart, label: "Sales" },
    { path: "/inventory", icon: Package, label: "Inventory" },
    { path: "/customers", icon: Users, label: "Customers" },
    { path: "/reports", icon: BarChart3, label: "Reports" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border h-16 z-50">
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              href={item.path}
            >
              <button 
                className="flex flex-col items-center justify-center min-h-[44px] min-w-[44px] px-2"
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <Icon 
                  className={`w-6 h-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                />
                <span className={`text-xs mt-1 ${isActive ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
