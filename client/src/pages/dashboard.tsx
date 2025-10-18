import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/page-header";
import { BottomNav } from "@/components/bottom-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, Users, Calendar } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      
      const [salesRes, productsRes, customersRes, advisoriesRes] = await Promise.all([
        supabase.from('sales').select('total').eq('date', today),
        supabase.from('products').select('stock'),
        supabase.from('customers').select('id'),
        supabase.from('advisories').select('*').eq('status', 'due_soon'),
      ]);

      const todaySales = salesRes.data?.reduce((sum, sale) => sum + sale.total, 0) || 0;
      const lowStock = productsRes.data?.filter(p => p.stock < 10).length || 0;
      const totalCustomers = customersRes.data?.length || 0;
      const pendingAdvisories = advisoriesRes.data?.length || 0;

      return {
        todaySales,
        lowStock,
        totalCustomers,
        pendingAdvisories,
      };
    },
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setLocation("/auth");
  };

  const metricCards = [
    {
      title: "Today's Sales",
      value: stats ? `KES ${stats.todaySales.toLocaleString()}` : "---",
      icon: DollarSign,
      color: "text-primary",
      testId: "metric-sales"
    },
    {
      title: "Low Stock Items",
      value: stats ? stats.lowStock : "---",
      icon: Package,
      color: "text-chart-3",
      testId: "metric-stock"
    },
    {
      title: "Active Customers",
      value: stats ? stats.totalCustomers : "---",
      icon: Users,
      color: "text-chart-2",
      testId: "metric-customers"
    },
    {
      title: "Pending Follow-ups",
      value: stats ? stats.pendingAdvisories : "---",
      icon: Calendar,
      color: "text-chart-3",
      testId: "metric-followups"
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <PageHeader title="Dashboard" onLogout={handleLogout} />
      
      <main className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {metricCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title} data-testid={card.testId}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <Icon className={`w-5 h-5 ${card.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <Skeleton className="h-8 w-20 mb-1" />
                  ) : (
                    <div className="text-2xl font-bold text-foreground">{card.value}</div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{card.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h2>
          <div className="space-y-3">
            <Card className="hover-elevate active-elevate-2 cursor-pointer" onClick={() => setLocation("/sales")} data-testid="card-quick-action-sales">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-md">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">New Sale</p>
                    <p className="text-xs text-muted-foreground">Record a transaction</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate active-elevate-2 cursor-pointer" onClick={() => setLocation("/inventory")} data-testid="card-quick-action-inventory">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-chart-2/10 p-2 rounded-md">
                    <Package className="w-5 h-5 text-chart-2" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Manage Inventory</p>
                    <p className="text-xs text-muted-foreground">Add or update products</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate active-elevate-2 cursor-pointer" onClick={() => setLocation("/customers")} data-testid="card-quick-action-customers">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-chart-3/10 p-2 rounded-md">
                    <Users className="w-5 h-5 text-chart-3" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">View Customers</p>
                    <p className="text-xs text-muted-foreground">Manage customer data</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
