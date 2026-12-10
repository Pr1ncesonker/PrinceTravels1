import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy policy"
      updated="10 December 2026"
      sections={[
        { heading: "Who we are", body: [`${SITE.name} is run by ${SITE.legalName}, ${SITE.address}. You can reach us at ${SITE.email} or ${SITE.phone}.`] },
        {
          heading: "What we collect",
          body: [
            "We only collect what we need to plan and run your trip:",
            [
              "Your name, phone number and email when you send an enquiry, request a booking or create an account.",
              "Trip details you give us: dates, number of travellers, pickup points, vehicle and hotel preferences, and any notes.",
              "Reviews you choose to write, and the trips you save to your wishlist.",
              "Your email if you subscribe to our updates.",
            ],
            "We do not take card or bank details on this website.",
          ],
        },
        {
          heading: "How we use it",
          body: [[
            "To reply to you, confirm bookings, share quotes and arrange vehicles, drivers, hotels and guides.",
            "To contact you by phone, WhatsApp or email about your trip.",
            "To send yatra updates and offers, only if you subscribed. You can ask us to stop at any time.",
          ]],
        },
        {
          heading: "Who we share it with",
          body: [
            "We share only the details needed with the hotels, drivers and guides who serve your trip, and with official authorities where the law requires (for example yatra registration). We never sell your information.",
            "The website runs on trusted service providers for hosting and data storage, who keep your data on our behalf.",
          ],
        },
        { heading: "Cookies", body: ["We use only the cookies needed to keep you signed in. We do not use advertising cookies."] },
        {
          heading: "Your choices",
          body: [`You can see and update your profile in My account. To get a copy of your data or have it deleted, write to ${SITE.email}.`],
        },
      ]}
    />
  );
}
