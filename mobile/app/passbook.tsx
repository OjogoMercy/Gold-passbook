import { router } from "expo-router";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { getBookings, type Booking } from "../src/api/client";
import { useResource } from "../src/api/useResource";
import { Card } from "../src/components/Card";
import { EmptyState } from "../src/components/EmptyState";
import { ErrorState } from "../src/components/ErrorState";
import { GOLD, layout } from "../src/components/layout";
import { Loading } from "../src/components/Loading";
import { Notice } from "../src/components/Notice";
import { ThemedText } from "../src/constants/ThemedText";
import { formatDate, formatGrams, formatRupees } from "../src/lib/format";

function BookingRow({ booking }: { booking: Booking }) {
  return (
    <Card style={styles.row}>
      <View style={layout.row}>
        <ThemedText type="text3bold">
          {formatRupees(booking.amountPaise)}
        </ThemedText>
        <ThemedText type="text3bold">
          + {formatGrams(booking.gramsE4)}
        </ThemedText>
      </View>
      <ThemedText type="text4gray">{formatDate(booking.createdAt)}</ThemedText>
      <ThemedText type="text4gray">
        22K at {formatRupees(booking.ratePaise)} per gram
      </ThemedText>
    </Card>
  );
}

export default function PassbookScreen() {
  const { data, error, refreshing, retry, refresh } = useResource(getBookings);

  if (!data) {
    return error ? (
      <ErrorState message={error} onRetry={retry} />
    ) : (
      <Loading />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(booking) => booking.id}
      renderItem={({ item }) => <BookingRow booking={item} />}
      contentContainerStyle={[layout.content, { flexGrow: 1 }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
      ListHeaderComponent={
        error ? (
          <Notice message={`${error} Showing the last loaded entries.`} />
        ) : undefined
      }
      ListEmptyComponent={
        <EmptyState
          icon="book-outline"
          title="No bookings yet"
          message="Book from ₹250 and your first entry will appear here."
          actionTitle="Book gold"
          onAction={() => router.push("/book")}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  row: { borderLeftWidth: 4, borderLeftColor: GOLD.accent },
});
