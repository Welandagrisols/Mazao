import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/page-header";
import { BottomNav } from "@/components/bottom-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { DollarSign, Package, TrendingUp, Users } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Skeleton } from "@/components/ui/skeleton";

type Period = "day" | "week" | "month";

export default function Reports() {
  const [period, setPeriod] = useState<Period>("day");

  const { data: salesData, isLoading: salesLoading } = useQuery({
    queryKey: ["/api/reports/sales", period],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('date, total')
        .order('date', { ascending: true });
      
      if (error) throw error;
      
      const grouped = data.reduce((acc: any, sale) => {
        const date = sale.date;
        if (!acc[date]) {
          acc[date] = 0;
        }
        acc[date] += sale.total;
        return acc;
      }, {});

      return Object.entries(grouped).map(([date, total]) => ({
        date,
        total: total as number,
      })).slice(-7);
    },
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/reports/stats"],
    queryFn: async () => {
      const [salesRes, productsRes, customersRes] = await Promise.all([
        supabase.from('sales').select('total'),
        supabase.from('products').select('stock, price'),
        supabase.from('customers').select('id'),
      ]);

      const totalRevenue = salesRes.data?.reduce((sum, sale) => sum + sale.total, 0) || 0;
      const stockValue = productsRes.data?.reduce((sum, p) => sum + (p.stock * p.price), 0) || 0;
      const totalCustomers = customersRes.data?.length || 0;

      return {
        totalRevenue,
        stockValue,
        totalCustomers,
        avgTransaction: totalRevenue / (salesRes.data?.length || 1),
      };
    },
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <PageHeader title="Reports" showSettings={false} />
      
      <main className="px-4 py-6 space-y-6">
        <Tabs value={period} onValueChange={(v) => setPeriod(v as Period)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="day" data-testid="tab-day">Day</TabsTrigger>
            <TabsTrigger value="week" data-testid="tab-week">Week</TabsTrigger>
            <TabsTrigger value="month" data-testid="tab-month">Month</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-primary" />
                <p className="text-xs text-muted-foreground">Total Revenue</p>
              </div>
              {stats ? (
                <p className="text-xl font-bold text-foreground">KES {stats.totalRevenue.toLocaleString()}</p>
              ) : (
                <Skeleton className="h-7 w-24" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-4 h-4 text-chart-2" />
                <p className="text-xs text-muted-foreground">Stock Value</p>
              </div>
              {stats ? (
                <p className="text-xl font-bold text-foreground">KES {stats.stockValue.toLocaleString()}</p>
              ) : (
                <Skeleton className="h-7 w-24" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-chart-1" />
                <p className="text-xs text-muted-foreground">Customers</p>
              </div>
              {stats ? (
                <p className="text-xl font-bold text-foreground">{stats.totalCustomers}</p>
              ) : (
                <Skeleton className="h-7 w-24" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-chart-3" />
                <p className="text-xs text-muted-foreground">Avg Transaction</p>
              </div>
              {stats ? (
                <p className="text-xl font-bold text-foreground">KES {Math.round(stats.avgTransaction).toLocaleString()}</p>
              ) : (
                <Skeleton className="h-7 w-24" />
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sales Trend (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            {salesLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : salesData && salesData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={(date) => new Date(date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                    }}
                    formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Sales']}
                  />
                  <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-muted-foreground text-sm">No sales data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
