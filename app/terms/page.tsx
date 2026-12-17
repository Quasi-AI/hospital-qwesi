import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/app/components/legal-page';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Terms of use', description: 'The terms for using the Qwesi online consultation platform.' };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="17 December 2026"
      intro="By creating an account or using Qwesi you agree to these terms. Please read them with our Privacy notice and our Payments, refunds & payouts page."
      sections={[
        {
          heading: 'What Qwesi is',
          body: (
            <>
              <p>Qwesi is an online platform. It connects customers to <b>independent doctors and herbalists</b> who offer consultations by video, audio or chat, and it provides an AI health information assistant.</p>
              <p>Qwesi does not employ the practitioners and does not run a physical hospital, laboratory or pharmacy. Each practitioner is responsible for the advice and care they give.</p>
            </>
          ),
        },
        {
          heading: 'Not for emergencies',
          body: <p>Qwesi is not an emergency service. If you think you are having a medical emergency, call your local emergency number or go to the nearest emergency facility immediately. The AI assistant gives general information and advice only. It does not diagnose and does not replace a practitioner.</p>,
        },
        {
          heading: 'Accounts',
          body: (
            <ul>
              <li>You must give accurate information and keep your password private.</li>
              <li>Patient accounts are active immediately. Practitioner accounts are active only after approval (see section 4).</li>
              <li>We may pause or close an account that breaks these terms, is used to cause harm, or fails identity or licence checks.</li>
            </ul>
          ),
        },
        {
          heading: 'Practitioners and how they are verified',
          body: (
            <ul>
              <li>Doctors and herbalists must submit their licence or registration number and a copy of the certificate when they sign up.</li>
              <li>Our admin team reviews these documents manually before a profile goes live. A practitioner cannot take bookings until they are approved.</li>
              <li>Practitioners must keep their licence valid and tell us if it lapses, is suspended or changes. We may ask for renewed documents, and we can suspend or remove a practitioner at any time, for example after a complaint or a failed check.</li>
              <li>Practitioners set their own consultation fees and availability.</li>
            </ul>
          ),
        },
        {
          heading: 'Booking and payment',
          body: <p>You pay Qwesi through Paystack to confirm a booking. The fee shown before you pay is the price you pay. How the money is held, released to the practitioner and refunded is explained on the <Link className="text-brand-700 underline" href="/payments-and-refunds">Payments, refunds & payouts</Link> page, which forms part of these terms.</p>,
        },
        {
          heading: 'Credits for the AI assistant',
          body: <p>Credits are prepaid and used only inside Qwesi. They are not money, cannot be withdrawn as cash and cannot be transferred. Failed or duplicate payments are refunded as described on the Payments page.</p>,
        },
        {
          heading: 'Acceptable use',
          body: (
            <ul>
              <li>Do not misuse the platform, impersonate another person, or share another person’s account.</li>
              <li>Do not record or share a consultation without the other person’s consent.</li>
              <li>Be respectful. Abuse of practitioners or staff may lead to account closure.</li>
            </ul>
          ),
        },
        {
          heading: 'Limits of virtual care',
          body: <p>Virtual care has limits, such as poor connections and conditions that need an in-person examination. A practitioner may advise you to visit a physical hospital or clinic and may refer you there. Prescriptions and any dispensing follow local rules.</p>,
        },
        {
          heading: 'Liability',
          body: <p>Practitioners are independent professionals and are responsible for their own advice and treatment decisions. To the extent the law allows, Qwesi is not liable for medical outcomes or for losses caused by events outside our control, such as network failures. Nothing in these terms limits any right you have under the law that cannot be limited.</p>,
        },
        {
          heading: 'Changes to these terms',
          body: <p>We may update these terms. The date at the top shows the latest version. If you keep using Qwesi after a change, you accept the updated terms.</p>,
        },
      ]}
    />
  );
}
