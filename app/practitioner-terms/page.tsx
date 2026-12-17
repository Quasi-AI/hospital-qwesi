import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/app/components/legal-page';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Practitioner terms',
  description: 'Terms for doctors and herbalists: verification, fees, earnings, payouts and conduct.',
};

export default function PractitionerTermsPage() {
  return (
    <LegalPage
      title="Practitioner terms"
      updated="17 December 2026"
      intro="These terms apply to doctors and herbalists (“practitioners”) who offer consultations through Qwesi. They sit alongside our Terms of use, Privacy notice and Payments, refunds & payouts page. By applying to join, you accept them."
      sections={[
        {
          heading: 'Independent practitioners',
          body: (
            <ul>
              <li>You work with Qwesi as an <b>independent, freelance practitioner</b>. You are not an employee, partner or agent of Qwesi.</li>
              <li>You are fully responsible for the advice, diagnosis, treatment and referrals you give, and for keeping your own records, insurance and tax affairs in order.</li>
              <li>Qwesi provides the platform: the profile, booking, payment collection, video, audio and chat tools. Qwesi does not direct how you practise.</li>
            </ul>
          ),
        },
        {
          heading: 'Eligibility and what you must submit',
          body: (
            <ul>
              <li>You must hold a valid licence or registration to practise in your profession. For doctors this is a medical licence. For herbalists it is the registration or authorisation that applies to your practice.</li>
              <li>When you apply you must give your full name, contact details, specialty, licence or registration number, and upload a copy of your licence or certificate.</li>
              <li>Everything you submit must be true, complete and your own. Submitting false or altered documents leads to permanent removal, and we may report it to the relevant authority.</li>
            </ul>
          ),
        },
        {
          heading: 'How we verify you',
          body: (
            <ul>
              <li>Our admin team <b>reviews your documents manually</b> before your profile goes live. We check that the licence or registration number and certificate are present, readable, in your name and in date.</li>
              <li>We may contact you or the issuing body to confirm your details, and we may ask for more documents.</li>
              <li>Your account is <b>not visible to patients and cannot take bookings</b> until it is approved. We may approve, reject or ask for more information, and we do not have to give a reason for a rejection.</li>
            </ul>
          ),
        },
        {
          heading: 'Monitoring after approval',
          body: (
            <ul>
              <li>You must keep your licence or registration valid and tell us promptly if it expires, lapses, is suspended, restricted or withdrawn, or if any complaint or disciplinary action is brought against you.</li>
              <li>We may ask you at any time to upload renewed or updated documents. If you do not provide them when asked, we may pause your profile until you do.</li>
              <li>We review complaints from patients and may investigate your consultations. We can <b>suspend or remove</b> a practitioner at any time, for example after a complaint, a failed check, a safety concern or a breach of these terms. A suspended practitioner cannot take new bookings.</li>
            </ul>
          ),
        },
        {
          heading: 'Fees and availability',
          body: (
            <ul>
              <li>You set your own consultation fee and currency, and your own availability. The fee you set is the price the patient sees and pays. Nothing is added at checkout.</li>
              <li>Please keep your availability up to date and attend the consultations you accept. If you cannot attend, tell the patient and us as early as you can so it can be rescheduled.</li>
            </ul>
          ),
        },
        {
          heading: 'Earnings, holds and withdrawals',
          body: (
            <>
              <ol className="list-decimal space-y-2 pl-5">
                <li>A patient pays Qwesi through Paystack. Your share is recorded in your wallet as <i>held</i>.</li>
                <li>When the consultation is completed, a <b>24-hour hold</b> starts. After it, your share becomes <i>available</i>.</li>
                <li>A consultation shorter than <b>3 minutes</b> is not released automatically. Our admin team reviews it first.</li>
                <li>You can request a withdrawal from your available balance. The <b>minimum withdrawal is 10</b> in your fee currency.</li>
                <li>We pay you <b>manually</b> to the bank or mobile money account you registered, and mark the withdrawal as paid. Payout times also depend on your bank or provider.</li>
              </ol>
              <p>Qwesi keeps a <b>10% platform commission</b> on each consultation. You receive the other 90%. Payments for AI assistant credits are not part of your earnings.</p>
            </>
          ),
        },
        {
          heading: 'Missed consultations and refunds',
          body: (
            <ul>
              <li>If a consultation does not take place, it is rescheduled. You are not paid for a consultation that did not happen, and the money stays held.</li>
              <li>If a patient is refunded after a review by our team, you are not entitled to earnings for that consultation.</li>
              <li>Please see <Link className="text-brand-700 underline" href="/payments-and-refunds">Payments, refunds & practitioner payouts</Link> for the full rules.</li>
            </ul>
          ),
        },
        {
          heading: 'Professional conduct',
          body: (
            <ul>
              <li>Treat every patient with respect and keep everything they tell you confidential.</li>
              <li>Work within your training and licence. If a patient needs an in-person examination or emergency care, tell them so and advise them to go to a physical hospital or clinic, and refer them where appropriate.</li>
              <li>Do not make claims about cures you cannot support. Do not promise results.</li>
              <li>Do not take payment from patients outside the platform for consultations that were booked on it.</li>
              <li>Do not record a consultation without the patient’s clear consent.</li>
              <li>Prescriptions and any dispensing must follow the law that applies to you and the patient.</li>
            </ul>
          ),
        },
        {
          heading: 'Patient information',
          body: <p>You will see patients’ personal and health information only to give them care. You must keep it confidential, store it securely, and not copy, share or use it for any other purpose. Patient data is also protected by our <Link className="text-brand-700 underline" href="/privacy">Privacy notice</Link> and by the data protection law that applies.</p>,
        },
        {
          heading: 'Ending the relationship',
          body: (
            <ul>
              <li>You can stop offering consultations at any time. Finish or hand back booked consultations first, and withdraw your available balance.</li>
              <li>We can suspend or end your account at any time for the reasons above. We will pay out money that is properly yours and available, unless it is needed to settle a refund, a dispute or a legal claim.</li>
            </ul>
          ),
        },
        {
          heading: 'Liability and changes',
          body: <p>You are responsible for your professional acts. Qwesi is not responsible for the advice or treatment you give. We may update these terms; the date at the top shows the latest version. If you keep using Qwesi after a change, you accept it.</p>,
        },
      ]}
    />
  );
}
