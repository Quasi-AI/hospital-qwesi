import type { Metadata } from 'next';
import { LegalPage } from '@/app/components/legal-page';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Payments, refunds & practitioner payouts',
  description: 'How your payment is processed, when practitioners are paid, what Qwesi keeps, and how refunds work.',
};

export default function PaymentsPage() {
  return (
    <LegalPage
      title="Payments, refunds & practitioner payouts"
      updated="17 December 2026"
      intro="Qwesi is an online platform. It connects customers to independent doctors and herbalists, and it offers an AI health information assistant. This page explains exactly how money moves, from the moment you pay to the moment the practitioner is paid."
      sections={[
        {
          heading: 'What you can pay for',
          body: (
            <ul>
              <li><b>Consultations.</b> You choose a doctor or herbalist, see their fee, pick a time and pay to confirm a video, audio or chat consultation.</li>
              <li><b>AI assistant credits.</b> You buy prepaid credits and spend them on messages to the Qwesi AI health information assistant (WhatsApp, web or phone call). The assistant gives general health information and advice. It does not diagnose.</li>
            </ul>
          ),
        },
        {
          heading: 'How a consultation payment moves',
          body: (
            <ol className="list-decimal space-y-2 pl-5">
              <li><b>You pay Qwesi through Paystack</b> (card or local payment method, including mobile money where available). We never see your card details.</li>
              <li><b>Funds are held.</b> The payment is received into Qwesi’s Paystack account. The practitioner’s share is recorded in their Qwesi wallet as <i>held</i>. The practitioner cannot withdraw it yet.</li>
              <li><b>The consultation happens.</b> When it is completed, a 24-hour hold starts. The hold gives time to raise any problem with the consultation.</li>
              <li><b>Release.</b> After the hold, the practitioner’s share becomes <i>available</i>. A consultation shorter than 3 minutes is not released automatically; our admin team reviews it first.</li>
              <li><b>Payout.</b> The practitioner requests a withdrawal (minimum 10 in their fee currency). Our team pays them manually to their bank or mobile money account and marks the withdrawal as paid.</li>
            </ol>
          ),
        },
        {
          heading: 'What Qwesi keeps',
          body: <p>Qwesi keeps a <b>10% platform commission</b> on each consultation. The remaining 90% belongs to the practitioner. The consultation fee you see before you pay is the full price: there are no extra charges added at checkout.</p>,
        },
        {
          heading: 'AI assistant credits',
          body: (
            <ul>
              <li>Credits are bought through Paystack and added to your account after Paystack confirms the payment. 1 GHS gives 10 credits. Payments in US dollars are charged in Ghana cedis at the rate shown at checkout.</li>
              <li>A normal message uses 5 credits and a health-related message uses 10 credits.</li>
              <li>Credits can only be used inside Qwesi. Unused credits cannot be withdrawn as cash.</li>
            </ul>
          ),
        },
        {
          heading: 'Refunds and missed consultations',
          body: (
            <ul>
              <li><b>Consultation did not take place</b> (for example the practitioner or the patient was unavailable): we reschedule it for another time at no extra cost. We do not refund while a rescheduled consultation is still pending, and the practitioner is not paid for a consultation that did not happen.</li>
              <li><b>Still not satisfied</b> after the rescheduled consultation, or we cannot offer one: contact us. Our admin team reviews the case and, where it is justified, refunds your payment through Paystack.</li>
              <li><b>Charged twice, or charged but credits or booking not received:</b> we refund the payment in full.</li>
              <li>Approved refunds are sent back to the original payment method through Paystack. Your bank or mobile money provider may need several business days to show it.</li>
            </ul>
          ),
        },
        {
          heading: 'What is not available',
          body: <p>Qwesi does not run a physical hospital, laboratory or pharmacy, and does not currently sell monthly subscription plans or wallet savings products. Nurse triage, laboratory coordination, pharmacy services and home care are not offered, and you will not be charged for them.</p>,
        },
        {
          heading: 'Contact',
          body: <p>For a payment question or a refund request, contact us using the details in the page footer. Please include your payment reference.</p>,
        },
      ]}
    />
  );
}
