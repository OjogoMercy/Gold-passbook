import { View } from "react-native";
import { ThemedText } from "../constants/ThemedText";
import { formatRupees } from "../lib/format";
import { Button } from "./Button";
import { Card } from "./Card";
import { layout } from "./layout";

type Props = {
  amountPaise: string;
  submitting: boolean;
  onRetry: () => void;
};

export function PendingBooking({ amountPaise, submitting, onRetry }: Props) {
  return (
    <View style={layout.content}>
      <Card>
        <ThemedText type="text4gray">
          {submitting ? "Confirming your booking" : "Not sure it went through"}
        </ThemedText>
        <ThemedText type="text1bold">{formatRupees(amountPaise)}</ThemedText>
        <ThemedText type="text4gray">
          Retrying is safe. You will not be booked twice.
        </ThemedText>
      </Card>
      <Button title="Retry" onPress={onRetry} busy={submitting} />
    </View>
  );
}
