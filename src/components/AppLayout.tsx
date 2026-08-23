import { NavLink, Outlet } from "react-router-dom";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { getDefaultRouteForRole, useAuth } from "@/hooks/useAuth";
import type { AppRole } from "@/integrations/supabase/types";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  to: string;
}

const navByRole: Record<AppRole, NavItem[]> = {
  super_admin: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Clients", to: "/clients" },
    { label: "Live Sphere", to: "/live-sphere" },
    { label: "AEO / SEO", to: "/aeo-seo" },
    { label: "Assignments", to: "/assignments" },
    { label: "Assignment Backlog", to: "/assignment-backlog" },
    { label: "Assignment Log", to: "/assignment-log" },
    { label: "Drummers", to: "/drummers" },
    { label: "Analytics", to: "/analytics" },
    { label: "Activity Dashboard", to: "/activity-dashboard" },
    { label: "Settings", to: "/settings" },
    { label: "LMS", to: "/lms" },
  ],
  drum_major: [
    { label: "Review", to: "/review" },
    { label: "Queue", to: "/queue" },
    { label: "Tasks", to: "/tasks" },
    { label: "Metrics", to: "/metrics" },
    { label: "Drummers", to: "/drummers" },
    { label: "Resources", to: "/resources" },
    { label: "Glossary", to: "/glossary" },
  ],
  drum_lead: [
    { label: "Assignments", to: "/assignments" },
    { label: "Tasks", to: "/tasks" },
    { label: "Queue", to: "/queue" },
    { label: "Clients", to: "/clients" },
    { label: "Drummers", to: "/drummers" },
    { label: "Metrics", to: "/metrics" },
    { label: "Resources", to: "/resources" },
  ],
  drummer: [
    { label: "Tasks", to: "/tasks" },
    { label: "Certifications", to: "/certifications" },
    { label: "Metrics", to: "/metrics" },
    { label: "Resources", to: "/resources" },
    { label: "Glossary", to: "/glossary" },
    { label: "Calendar", to: "/calendar" },
    { label: "Messages", to: "/messages" },
  ],
  client: [
    { label: "Portal", to: "/portal" },
    { label: "Calendar", to: "/calendar" },
    { label: "Messages", to: "/messages" },
    { label: "Email", to: "/email" },
    { label: "Conversations", to: "/conversations" },
  ],
};

interface AppLayoutProps {
  children?: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { role, signOut, user } = useAuth();
  const navItems = role ? navByRole[role] : [];

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="px-5 py-6">
          <NavLink to={getDefaultRouteForRole(role)} className="block">
            <span className="text-lg font-semibold tracking-tight">
              PearlSphere
            </span>
            <span className="mt-1 block text-xs text-sidebar-foreground/70">
              {role ? role.replace(/_/g, " ") : "member"}
            </span>
          </NavLink>
        </div>

        <Separator className="bg-sidebar-border" />

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "block rounded-md px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </ScrollArea>

        <div className="border-t border-sidebar-border p-4">
          <p className="truncate text-xs text-sidebar-foreground/70">
            {user?.email}
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-3 w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={() => void signOut()}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-8">{children ?? <Outlet />}</main>
    </div>
  );
}
