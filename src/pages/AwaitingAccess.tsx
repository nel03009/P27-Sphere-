import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

export default function AwaitingAccess() {
  const { signOut, user } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Awaiting access</CardTitle>
          <CardDescription>
            Your account is signed in, but no PearlSphere role has been assigned
            yet.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {user?.email ? (
            <p className="text-sm text-muted-foreground">
              Signed in as <span className="font-medium">{user.email}</span>
            </p>
          ) : null}
          <p className="text-sm text-muted-foreground">
            Contact your administrator to request access, then refresh this
            page.
          </p>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link to="/login">Back to login</Link>
            </Button>
            <Button onClick={() => void signOut()}>Sign out</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
