import { useParams } from "react-router-dom";

import { PageHeader } from "@/components/PageHeader";

export default function LiveSphereClient() {
  const { clientId } = useParams();

  return (
    <PageHeader
      title="Live Sphere"
      description={`Client view for ${clientId ?? "unknown client"}`}
    />
  );
}
