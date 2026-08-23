import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClientReportPage } from "@/components/client-report/ClientReportPage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { getMockClientReport } from "@/components/client-report/mockData";

async function fetchPortalClientId(): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) {
    return getMockClientReport().clientId;
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("client_id")
    .eq("id", session.user.id)
    .maybeSingle();

  if (profile?.client_id) return String(profile.client_id);

  const metaClientId = session.user.user_metadata?.client_id;
  return metaClientId ? String(metaClientId) : null;
}

export default function Portal() {
  const [authChecked, setAuthChecked] = useState(false);

  const { data: clientId, isLoading } = useQuery({
    queryKey: ["portal-client-id"],
    queryFn: fetchPortalClientId,
  });

  useEffect(() => {
    if (!isLoading) setAuthChecked(true);
  }, [isLoading]);

  if (!authChecked || isLoading) {
    return (
      <div className="mx-auto max-w-7xl space-y-4 p-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!clientId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Client Portal</CardTitle>
            <CardDescription>
              Sign in with a client account to view your AEO report, or configure Supabase to
              connect your profile.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            No client is linked to your account. Contact your brand administrator for access.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-6 py-4">
        <h1 className="text-xl font-semibold">Client Portal</h1>
        <p className="text-sm text-muted-foreground">
          Your Answer Engine Optimization performance at a glance
        </p>
      </header>
      <ClientReportPage clientId={clientId} embedded />
    </div>
  );
}
