import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Cancellation & refund policy" };

export default function CancellationPage() {
  return (
    <TextPage
      title="Cancellation & refund policy"
      updated="10 December 2026"
      sections={[
        {
          heading: "Cancelling a booking request",
          body: ["Booking requests that are not yet confirmed can be cancelled free of charge. Signed-in customers can cancel a pending request from My account, or you can message us."],
        },
        {
          heading: "Cancelling a confirmed booking",
          body: [
            `To cancel a confirmed tour or taxi, call or WhatsApp us on ${SITE.phone} or email ${SITE.email}, quoting your booking reference.`,
            "Cancellation charges depend on how close to the travel date you cancel and on what has already been booked for you, such as hotels or vehicles. The exact charges for your trip are written in your booking confirmation.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "Any refund due is paid back to the same account or UPI ID you paid from, once the cancellation is agreed.",
            "Amounts already paid to third parties on your behalf (such as non-refundable hotels, helicopter tickets or permits) can be refunded only if they refund us.",
          ],
        },
        {
          heading: "If we have to cancel",
          body: ["If we cancel a trip before it starts, you can choose new dates or a full refund of what you paid us. Changes caused by weather, landslides, road closures or government orders during a trip are covered in our terms & conditions."],
        },
      ]}
    />
  );
}
