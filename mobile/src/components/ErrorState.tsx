import { EmptyState } from "./EmptyState";

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <EmptyState
      icon="cloud-offline-outline"
      title="Something went wrong"
      message={message}
      actionTitle="Try again"
      onAction={onRetry}
    />
  );
}
