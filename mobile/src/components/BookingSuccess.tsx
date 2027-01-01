import { router } from "expo-router";
import { View } from "react-native";
import type { Booking } from "../api/client";
import { ThemedText } from "../constants/ThemedText";
import { formatDate, formatGrams, formatRupees } from "../lib/format";
import { Button } from "./Button";
import { Card } from "./Card";
import { DetailRow } from "./DetailRow";
import { layout } from "./layout";

export function BookingSuccess({ booking }: { booking: Booking }) {
  return (
    <View style={layout.content}>
      <Card style={layout.centered}>
        <View style={layout.circle}>
          <ThemedText type="text1bold">✓</ThemedText>
        </View>
        <ThemedText type="text2bold">Booking confirmed</ThemedText>
        <ThemedText type="text1bold">{formatGrams(booking.gramsE4)}</ThemedText>
        <ThemedText type="text4gray">added to your gold balance</ThemedText>
      </Card>
      <Card>
        <DetailRow label="Amount paid" value={formatRupees(booking.amountPaise)} />
        <DetailRow label="Rate per gram" value={formatRupees(booking.ratePaise)} />
        <DetailRow label="Date" value={formatDate(booking.createdAt)} />
      </Card>
      <Button title="View passbook" onPress={() => router.replace("/passbook")} />
      <Button title="Done" onPress={() => router.back()} secondary />
    </View>
  );
}
