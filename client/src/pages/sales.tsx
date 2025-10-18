import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PageHeader } from "@/components/page-header";
import { BottomNav } from "@/components/bottom-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Minus, Trash2, ShoppingCart, Receipt } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import type { Product, Customer } from "@shared/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function Sales() {
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "Credit" | "Mpesa">("Cash");
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: products } = useQuery({
    queryKey: ["/api/products"],
    queryFn: async () => {
      const { data, error } = await supabase.from('products').select('*').order('name');
      if (error) throw error;
      return data as Product[];
    },
  });

  const { data: customers } = useQuery({
    queryKey: ["/api/customers"],
    queryFn: async () => {
      const { data, error } = await supabase.from('customers').select('*').order('name');
      if (error) throw error;
      return data as Customer[];
    },
  });

  const createSaleMutation = useMutation({
    mutationFn: async () => {
      const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      
      const { data: sale, error: saleError } = await supabase
        .from('sales')
        .insert({
          total,
          payment_method: paymentMethod,
          customer_id: selectedCustomerId,
          date: new Date().toISOString().split('T')[0],
        })
        .select()
        .single();

      if (saleError) throw saleError;

      const saleItems = cart.map(item => ({
        sale_id: sale.id,
        product_id: item.product.id,
        quantity: item.quantity,
        subtotal: item.product.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from('sale_items').insert(saleItems);
      if (itemsError) throw itemsError;

      for (const item of cart) {
        const { error: stockError } = await supabase
          .from('products')
          .update({ stock: item.product.stock - item.quantity })
          .eq('id', item.product.id);
        if (stockError) throw stockError;
      }

      return { sale, items: cart };
    },
    onSuccess: (data) => {
      setLastReceipt(data);
      setShowReceipt(true);
      setCart([]);
      setSelectedCustomerId(null);
      setPaymentMethod("Cash");
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({ title: "Sale completed successfully!" });
    },
    onError: (error: any) => {
      toast({ title: "Sale failed", description: error.message, variant: "destructive" });
    },
  });

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      if (existing.quantity < product.stock) {
        setCart(cart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        toast({ title: "Insufficient stock", variant: "destructive" });
      }
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const newQuantity = item.quantity + delta;
        if (newQuantity > 0 && newQuantity <= item.product.stock) {
          return { ...item, quantity: newQuantity };
        }
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const filteredProducts = products?.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <PageHeader title="New Sale" showSettings={false} />
      
      <main className="px-4 py-6 space-y-6">
        <div>
          <Label htmlFor="search-product">Search Products</Label>
          <Input
            id="search-product"
            type="search"
            placeholder="Search by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search-product"
            className="mt-1"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {filteredProducts?.slice(0, 8).map((product) => (
            <Card 
              key={product.id} 
              className="hover-elevate active-elevate-2 cursor-pointer"
              onClick={() => addToCart(product)}
              data-testid={`card-add-product-${product.id}`}
            >
              <CardContent className="p-3">
                <h3 className="font-medium text-sm text-foreground truncate">{product.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{product.category}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-semibold text-primary">KES {product.price}</span>
                  <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {cart.length > 0 && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Cart ({cart.length} items)</h3>
              </div>

              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between pb-3 border-b last:border-0" data-testid={`cart-item-${item.product.id}`}>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground" data-testid={`text-cart-product-name-${item.product.id}`}>{item.product.name}</p>
                      <p className="text-xs text-muted-foreground" data-testid={`text-cart-product-price-${item.product.id}`}>KES {item.product.price} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, -1)}
                        data-testid={`button-decrease-${item.product.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, 1)}
                        data-testid={`button-increase-${item.product.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => removeFromCart(item.product.id)}
                        data-testid={`button-remove-${item.product.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary" data-testid="text-cart-total">KES {totalAmount.toLocaleString()}</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="customer-select">Customer (Optional)</Label>
                    <Select value={selectedCustomerId || ""} onValueChange={setSelectedCustomerId}>
                      <SelectTrigger id="customer-select" data-testid="select-customer">
                        <SelectValue placeholder="Select customer" />
                      </SelectTrigger>
                      <SelectContent>
                        {customers?.map((customer) => (
                          <SelectItem key={customer.id} value={customer.id}>
                            {customer.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Payment Method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Cash" id="cash" data-testid="radio-cash" />
                        <Label htmlFor="cash">Cash</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Mpesa" id="mpesa" data-testid="radio-mpesa" />
                        <Label htmlFor="mpesa">M-Pesa</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Credit" id="credit" data-testid="radio-credit" />
                        <Label htmlFor="credit">Credit</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button
                    onClick={() => createSaleMutation.mutate()}
                    disabled={createSaleMutation.isPending}
                    className="w-full"
                    data-testid="button-complete-sale"
                  >
                    {createSaleMutation.isPending ? "Processing..." : "Complete Sale"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Receipt
            </DialogTitle>
          </DialogHeader>
          {lastReceipt && (
            <div className="space-y-4">
              <div className="text-center py-4 border-b">
                <h3 className="font-bold text-lg">Agrovet Manager</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date().toLocaleString()}
                </p>
              </div>
              
              <div className="space-y-2">
                {lastReceipt.items.map((item: CartItem) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span>{item.product.name} x{item.quantity}</span>
                    <span className="font-medium">KES {(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">KES {lastReceipt.sale.total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Payment: {lastReceipt.sale.payment_method}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
}
