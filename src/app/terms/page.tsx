import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & conditions" };

export default function TermsPage() {
  return (
    <>
      <TextPage
        title="Terms & conditions"
        updated="10 December 2026"
        sections={[
          { heading: "About these terms", body: [`These terms apply to tours, taxis and other services booked with ${SITE.name} (${SITE.legalName}), Haridwar.`] },
          {
            heading: "Booking requests and confirmation",
            body: [
              "A booking request on this website is not yet a confirmed booking. We check availability, share the final price and inclusions, and your booking is confirmed only when we tell you so in writing (WhatsApp, email or SMS) and any advance we ask for is received.",
              "Prices shown on the website are a guide. The price in your confirmation is the one that applies.",
            ],
          },
          {
            heading: "Your responsibilities",
            body: [[
              "Carry a valid government photo ID for every traveller, and complete any yatra registration required by the Uttarakhand government.",
              "Tell us about any medical conditions, mobility needs or elderly travellers before the trip, especially for high-altitude routes and treks.",
              "Follow the driver's and guide's safety advice on hill roads and trek routes.",
            ]],
          },
          {
            heading: "Changes and delays",
            body: [
              "Mountain travel can be affected by weather, landslides, road closures, traffic and government orders. We may need to change routes or timings for your safety. Extra costs caused by such events (such as an extra night's stay) are paid by the traveller.",
              "Helicopter, pony and palki services at Kedarnath and Yamunotri are run by third parties and are not part of our packages unless your confirmation says so.",
            ],
          },
          { heading: "Cancellations", body: ["Please read our cancellation & refund policy."] },
          { heading: "Contact", body: [`Questions about these terms: ${SITE.email} or ${SITE.phone}.`] },
        ]}
      />
      <p className="container-x -mt-10 max-w-3xl pb-16">
        <Link href="/cancellation-policy" className="font-bold text-lagoon">Read the cancellation & refund policy →</Link>
      </p>
    </>
  );
}
