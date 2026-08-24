interface ReportSectionEmptyProps {
  message: string;
}

export function ReportSectionEmpty({ message }: ReportSectionEmptyProps) {
  return (
    <p className="py-8 text-center text-sm text-muted-foreground">{message}</p>
  );
}
