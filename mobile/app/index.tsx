import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { getSummary } from "../src/api/client";
import { useResource } from "../src/api/useResource";
import { ActionTile } from "../src/components/ActionTile";
import { Badge } from "../src/components/Badge";
import { Card } from "../src/components/Card";
import { ErrorState } from "../src/components/ErrorState";
import { GOLD, layout } from "../src/components/layout";
import { Loading } from "../src/components/Loading";
import { Notice } from "../src/components/Notice";
import { COLORS } from "../src/constants/THEME";
import { ThemedText } from "../src/constants/ThemedText";
import { formatDate, formatGrams, formatRupees } from "../src/lib/format";
import { loadPending } from "../src/lib/pendingBooking";

export default function HomeScreen() {
  const { data, error, refreshing, retry, refresh } = useResource(getSummary);
  const [hasPending, setHasPending] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadPending().then((pending) => setHasPending(pending !== null));
    }, []),
  );

  if (!data) {
    return error ? (
      <ErrorState message={error} onRetry={retry} />
    ) : (
      <Loading />
    );
  }

  return (
    <ScrollView
      contentContainerStyle={layout.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
    >
      {error && <Notice message={`${error} Showing the last loaded values.`} />}
      {hasPending && (
        <Notice message="A booking is not confirmed yet. Open Book gold to retry it." />
      )}

      <Card style={styles.balance}>
        <ThemedText type="text4white">Your gold balance</ThemedText>
        <ThemedText type="text1bold" style={styles.grams}>
          {formatGrams(data.totalGramsE4)}
        </ThemedText>
        <ThemedText type="text4white">Total amount paid</ThemedText>
        <ThemedText type="text2boldwhite">
          {formatRupees(data.totalAmountPaise)}
        </ThemedText>
      </Card>

      <Card style={styles.rate}>
        <Badge label="22K" />
        <ThemedText type="text4gray">Today’s gold rate per gram</ThemedText>
        <ThemedText type="text1bold">
          {data.rate ? formatRupees(data.rate.ratePaise) : "Not available"}
        </ThemedText>
        <ThemedText type="text5">
          {data.rate
            ? `Updated ${formatDate(data.rate.createdAt)}`
            : "Please check with the shop."}
        </ThemedText>
      </Card>

      <View style={layout.row}>
        <ActionTile
          symbol="₹"
          title="Book gold"
          onPress={() => router.push("/book")}
          disabled={!data.rate && !hasPending}
        />
        <ActionTile
          symbol="≡"
          title="Passbook"
          onPress={() => router.push("/passbook")}
        />
      </View>

      <ThemedText type="text4gray" style={styles.hint}>
        Book from ₹250. Spend your gold balance on jewellery at the shop.
      </ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  balance: { backgroundColor: COLORS.primary },
  grams: { color: GOLD.light },
  rate: { borderColor: GOLD.accent },
  hint: { textAlign: "center" },
});
