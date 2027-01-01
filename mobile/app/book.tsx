import { ScrollView } from "react-native";
import { AmountPicker } from "../src/components/AmountPicker";
import { BookingSuccess } from "../src/components/BookingSuccess";
import { Button } from "../src/components/Button";
import { layout } from "../src/components/layout";
import { Loading } from "../src/components/Loading";
import { Notice } from "../src/components/Notice";
import { PendingBooking } from "../src/components/PendingBooking";
import { QuoteCard } from "../src/components/QuoteCard";
import { useBooking } from "../src/hooks/useBooking";
import { formatRupees } from "../src/lib/format";

export default function BookScreen() {
  const form = useBooking();

  if (form.pending === undefined) return <Loading />;
  if (form.booking) return <BookingSuccess booking={form.booking} />;

  if (form.pending) {
    return (
      <PendingBooking
        amountPaise={form.pending.amountPaise}
        submitting={form.submitting}
        onRetry={form.retry}
      />
    );
  }

  return (
    <ScrollView
      contentContainerStyle={layout.content}
      keyboardShouldPersistTaps="handled"
    >
      <AmountPicker
        value={form.text}
        onChange={form.changeAmount}
        disabled={form.submitting}
      />
      {form.text !== "" && form.inputError && (
        <Notice message={form.inputError} />
      )}
      {form.message && <Notice message={form.message} />}
      {form.amountPaise && (
        <QuoteCard
          quote={form.quote}
          error={form.quoteError}
          onRetry={form.retryQuote}
        />
      )}
      <Button
        title={
          form.quote
            ? `Confirm ${formatRupees(form.quote.amountPaise)} booking`
            : "Confirm booking"
        }
        onPress={form.confirm}
        disabled={!form.quote}
        busy={form.submitting}
      />
    </ScrollView>
  );
}
