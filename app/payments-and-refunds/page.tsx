import type { Metadata } from 'next';
import Link from 'next/link';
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
      intro="Qwesi is an online platform. It connects customers to independent doctors and herbalists, and it offers an AI health information assistant. This page explains exactly how money moves, from the moment you pay to the moment a practitioner is paid, and when money can and cannot be refunded. It forms part of our Terms of use."
      sections={[
        {
          heading: 'Summary',
          body: (
            <ul>
              <li>You pay <b>Qwesi</b> through <b>Paystack</b>. You never pay a practitioner directly.</li>
              <li>A consultation payment is <b>held</b> until the consultation is completed. The practitioner is paid after a 24-hour hold.</li>
              <li>Qwesi keeps a <b>10% commission</b> on each consultation. The practitioner receives the other 90%.</li>
              <li>A consultation that does not take place is <b>rescheduled</b>. If you are still not satisfied, our team reviews your case and may refund you.</li>
              <li><b>AI assistant credits are not refundable</b> and cannot be withdrawn or exchanged for cash.</li>
            </ul>
          ),
        },
        {
          heading: 'What you can pay for',
          body: (
            <ul>
              <li><b>Consultations.</b> You choose a doctor or herbalist, see their fee, pick a time and pay to confirm a video, audio or chat consultation.</li>
              <li><b>AI assistant credits.</b> You buy prepaid credits and spend them on messages to the Qwesi AI health information assistant (on WhatsApp, the web or by phone call). The assistant gives general health information and advice. It does not diagnose and does not replace a practitioner.</li>
            </ul>
          ),
        },
        {
          heading: 'Payment methods and currency',
          body: (
            <>
              <p>Payments are processed by Paystack. You can pay by card or by a local payment method, including mobile money where it is available to you. Card and mobile money details go to Paystack. Qwesi never sees or stores them.</p>
              <p>Each practitioner sets their fee in their own currency. The fee and currency are shown before you pay. If the fee is in a currency that your payment method cannot be charged in, the amount is converted at the rate shown at checkout. Your bank or provider may add its own charges, which we do not control.</p>
            </>
          ),
        },
        {
          heading: 'How a consultation payment moves, step by step',
          body: (
            <ol className="list-decimal space-y-2 pl-5">
              <li><b>You choose</b> a doctor or herbalist and see their consultation fee. The fee shown is the full price. Nothing is added at checkout.</li>
              <li><b>You pay Qwesi through Paystack.</b> The payment is received into Qwesi’s Paystack account. We confirm it with Paystack before we mark your booking as paid, so a booking is only confirmed after a successful payment.</li>
              <li><b>The funds are held.</b> The practitioner’s share is recorded in their Qwesi wallet with the status <i>held</i>. A held amount cannot be withdrawn.</li>
              <li><b>The consultation takes place.</b> When it is completed, a 24-hour hold starts. The hold gives time to raise a problem with the consultation.</li>
              <li><b>The funds are released.</b> After the hold, the practitioner’s share becomes <i>available</i>. A consultation shorter than 3 minutes is not released automatically; our admin team reviews it first before any money is released.</li>
              <li><b>The practitioner requests a withdrawal</b> from their available balance. The minimum withdrawal is 10 in their fee currency.</li>
              <li><b>Qwesi pays the practitioner manually</b> to the bank account or mobile money account they registered, and marks the withdrawal as paid. Payout times depend on the practitioner’s bank or mobile money provider.</li>
            </ol>
          ),
        },
        {
          heading: 'What Qwesi keeps',
          body: <p>Qwesi keeps a <b>10% platform commission</b> on each consultation payment. The remaining <b>90%</b> belongs to the practitioner. The commission is taken from the consultation fee. It is not added on top of the price you pay.</p>,
        },
        {
          heading: 'Missed or cancelled consultations',
          body: (
            <ul>
              <li>If a paid consultation does not take place, for example because the practitioner or the patient could not attend, we <b>reschedule it for another time at no extra cost</b>.</li>
              <li>While a rescheduled consultation is pending, we do not refund the payment. The practitioner is not paid for a consultation that did not take place, and the money stays held.</li>
              <li>If you are still not satisfied after the rescheduled consultation, or we cannot offer one, contact us. Our admin team reviews your case and, where it is justified, refunds your payment.</li>
            </ul>
          ),
        },
        {
          heading: 'How consultation refunds are paid',
          body: (
            <ul>
              <li>An approved refund is sent back to the original payment method through Paystack. If that is not possible, we arrange another way with you and confirm it in writing.</li>
              <li>Your bank, card issuer or mobile money provider may need several business days to show the money.</li>
              <li>If a payment succeeds but no booking is created, or you are charged twice for the same booking, contact us with your payment reference. We will correct it, and refund the extra payment in full.</li>
            </ul>
          ),
        },
        {
          heading: 'AI assistant credits: no refunds',
          body: (
            <>
              <ul>
                <li>Credits are bought through Paystack and added to your Qwesi account after Paystack confirms the payment. 1 GHS gives 10 credits. A payment in US dollars is charged in Ghana cedis at the rate shown at checkout.</li>
                <li>A normal message uses 5 credits and a health-related message uses 10 credits.</li>
                <li><b>Credits are not refundable.</b> Once credits are bought, the payment cannot be refunded, whether the credits are used or not.</li>
                <li>Credits cannot be withdrawn, redeemed for cash, transferred to another person or exchanged. They can only be used inside Qwesi.</li>
                <li>If a payment succeeded but the credits did not appear in your account, contact us with your payment reference and we will add the credits.</li>
              </ul>
              <p>Please buy only the credits you expect to use.</p>
            </>
          ),
        },
        {
          heading: 'Chargebacks and disputes',
          body: <p>If you have a problem with a payment, please contact us first so we can fix it quickly. If you dispute a payment with your bank or card issuer, we may suspend your account while the dispute is investigated and we may give Paystack and your bank the records they ask for.</p>,
        },
        {
          heading: 'Services that are not available',
          body: <p>Qwesi does not run a physical hospital, laboratory or pharmacy, and does not sell monthly subscription plans or wallet savings products. Nurse triage, laboratory coordination, pharmacy services and home care are not offered, and you will not be charged for them. We will not take payment for a new service until it is available and described on this website.</p>,
        },
        {
          heading: 'Practitioner payouts',
          body: <p>The rules that apply to practitioners’ earnings, holds, withdrawals and verification are in our <Link className="text-brand-700 underline" href="/practitioner-terms">Practitioner terms</Link>.</p>,
        },
        {
          heading: 'Contact',
          body: <p>For a payment question or a refund request, contact us using the details in the page footer. Please include your payment reference, the date of the payment and the email address on your account.</p>,
        },
      ]}
    />
  );
}
