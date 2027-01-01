import { ActivityIndicator } from "react-native";
import type { Quote } from "../api/client";
import { COLORS } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";
import { formatGrams, formatRupees } from "../lib/format";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import { DetailRow } from "./DetailRow";

type Props = {
  quote?: Quote;
  error?: string;
  onRetry: () => void;
};

export function QuoteCard({ quote, error, onRetry }: Props) {
  if (error && !quote) {
    return (
      <Card>
        <ThemedText type="text4gray">{error}</ThemedText>
        <Button title="Try again" onPress={onRetry} secondary />
      </Card>
    );
  }

  if (!quote) {
    return (
      <Card>
        <ActivityIndicator color={COLORS.primary} />
      </Card>
    );
  }

  return (
    <Card>
      <Badge label="22K" />
      <ThemedText type="text4gray">You will get</ThemedText>
      <ThemedText type="text1bold">{formatGrams(quote.gramsE4)}</ThemedText>
      <DetailRow label="You pay" value={formatRupees(quote.amountPaise)} />
      <DetailRow label="Rate per gram" value={formatRupees(quote.ratePaise)} />
    </Card>
  );
}
