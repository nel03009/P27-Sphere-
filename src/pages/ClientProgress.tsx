import { useParams } from "react-router-dom";

import { PageHeader } from "@/components/PageHeader";

export default function ClientProgress() {
  const { clientId } = useParams();

  return (
    <PageHeader
      title="Client Progress"
      description={`Progress for client ${clientId ?? "unknown"}`}
    />
  );
}
