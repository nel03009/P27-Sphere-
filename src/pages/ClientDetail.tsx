import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FileBarChart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { getMockClientReport } from "@/components/client-report/mockData";

async function fetchClient(clientId: string) {
  if (!isSupabaseConfigured || !supabase) {
    const mock = getMockClientReport(clientId);
    return { id: clientId, name: mock.clientName };
  }

  const { data, error } = await supabase
    .from("clients")
    .select("id, name")
    .eq("id", clientId)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data;
}

export default function ClientDetail() {
  const { clientId } = useParams<{ clientId: string }>();
  const resolvedId = clientId ?? "demo-client-001";

  const { data: client, isLoading } = useQuery({
    queryKey: ["client", resolvedId],
    queryFn: () => fetchClient(resolvedId),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <Button variant="ghost" size="sm" asChild>
        <Link to="/clients">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to clients
        </Link>
      </Button>

      {isLoading ? (
        <Skeleton className="h-40 w-full" />
      ) : !client ? (
        <Card>
          <CardHeader>
            <CardTitle>Client not found</CardTitle>
            <CardDescription>
              No client matches ID {resolvedId}. It may have been removed or you may not have access.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>{client.name}</CardTitle>
            <CardDescription>Client ID: {resolvedId}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to={`/clients/${resolvedId}/report`}>
                <FileBarChart className="mr-2 h-4 w-4" />
                View AEO report
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
