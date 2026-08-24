import { EmptyState } from "@/components/EmptyState";

interface PageHeaderProps {
  title: string;
  description?: string;
  placeholderMessage?: string;
}

export function PageHeader({
  title,
  description,
  placeholderMessage,
}: PageHeaderProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <EmptyState
        title="Coming soon"
        description={
          placeholderMessage ??
          "This screen is on the delivery roadmap. See Docs for the current implementation status."
        }
      />
    </div>
  );
}
