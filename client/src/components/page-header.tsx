import { Settings, LogOut } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface PageHeaderProps {
  title: string;
  showSettings?: boolean;
  onLogout?: () => void;
}

export function PageHeader({ title, showSettings = true, onLogout }: PageHeaderProps) {
  return (
    <header className="bg-background border-b border-border px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-foreground">{title}</h1>
      <div className="flex items-center gap-2">
        {showSettings && (
          <Link href="/settings">
            <Button size="icon" variant="ghost" data-testid="button-settings">
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
        )}
        {onLogout && (
          <Button size="icon" variant="ghost" onClick={onLogout} data-testid="button-logout">
            <LogOut className="w-5 h-5" />
          </Button>
        )}
      </div>
    </header>
  );
}
