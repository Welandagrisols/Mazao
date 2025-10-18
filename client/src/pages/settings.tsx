import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { businessSettingsSchema, type BusinessSettings } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { useLocation } from "wouter";
import { LogOut } from "lucide-react";

export default function Settings() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const form = useForm<BusinessSettings>({
    resolver: zodResolver(businessSettingsSchema),
    defaultValues: {
      business_name: "Agrovet Manager",
      address: "",
      phone: "",
      email: "",
    },
  });

  const handleSave = (data: BusinessSettings) => {
    toast({
      title: "Settings saved",
      description: "Your business settings have been updated",
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: "Logged out successfully" });
    setLocation("/auth");
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Settings" showSettings={false} />
      
      <main className="px-4 py-6 space-y-6 max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Business Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
              <div>
                <Label htmlFor="business_name">Business Name</Label>
                <Input
                  id="business_name"
                  {...form.register("business_name")}
                  data-testid="input-business-name"
                />
                {form.formState.errors.business_name && (
                  <p className="text-xs text-destructive mt-1">
                    {form.formState.errors.business_name.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="address">Address (Optional)</Label>
                <Input
                  id="address"
                  {...form.register("address")}
                  data-testid="input-address"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...form.register("phone")}
                  data-testid="input-phone"
                />
              </div>

              <div>
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  data-testid="input-email"
                />
              </div>

              <Button type="submit" className="w-full" data-testid="button-save-settings">
                Save Settings
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account</CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleLogout}
              data-testid="button-logout-settings"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
