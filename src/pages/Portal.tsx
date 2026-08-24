import { useQuery } from "@tanstack/react-query";
import { ClientReportPage } from "@/components/client-report/ClientReportPage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { getMockClientReport } from "@/components/client-report/mockData";

async function fetchPortalClientId(
  userId: string,
  userMetadata?: Record<string, unknown>,
): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) {
    return getMockClientReport().clientId;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("client_id")
    .eq("id", userId)
    .maybeSingle();

  if (profile?.client_id) return String(profile.client_id);

  const metaClientId = userMetadata?.client_id;
  return metaClientId ? String(metaClientId) : null;
}

export default function Portal() {
  const { user } = useAuth();

  const { data: clientId, isLoading } = useQuery({
    queryKey: ["portal-client-id", user?.id],
    queryFn: () => fetchPortalClientId(user!.id, user!.user_metadata),
    enabled: Boolean(user?.id),
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!clientId) {
    return (
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Client Portal</CardTitle>
          <CardDescription>
            Sign in with a client account to view your AEO report.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          No client is linked to your account. Contact your brand administrator for access.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Client Portal</h1>
        <p className="text-sm text-muted-foreground">
          Your Answer Engine Optimization performance at a glance
        </p>
      </div>
      <ClientReportPage clientId={clientId} embedded />
    </div>
  );
}
