import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { getDefaultRouteForRole, useAuth } from "@/hooks/useAuth";

export default function NotFound() {
  const { user, role } = useAuth();
  const homePath = user ? getDefaultRouteForRole(role) : "/login";
  const homeLabel = user ? "Go to home" : "Go to login";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <h1 className="text-4xl font-semibold">404</h1>
      <p className="max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist in PearlSphere.
      </p>
      <Button asChild>
        <Link to={homePath}>{homeLabel}</Link>
      </Button>
    </div>
  );
}
