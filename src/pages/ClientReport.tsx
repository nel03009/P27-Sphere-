import { useParams } from "react-router-dom";
import { ClientReportPage } from "@/components/client-report/ClientReportPage";

export default function ClientReport() {
  const { clientId } = useParams<{ clientId: string }>();

  return <ClientReportPage clientId={clientId} />;
}
