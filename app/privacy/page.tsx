import type { Metadata } from 'next';
import { LegalPage } from '@/app/components/legal-page';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Privacy notice', description: 'How Qwesi collects, uses and protects your personal and health information.' };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      updated="17 December 2026"
      intro="This notice explains what personal and health information Qwesi collects, why, who it is shared with, and the choices you have."
      sections={[
        {
          heading: 'What we collect',
          body: (
            <ul>
              <li><b>Account details:</b> name, email, phone number, date of birth and gender.</li>
              <li><b>Health information:</b> what you share in consultations, appointment details, prescriptions, notes and messages with the AI assistant.</li>
              <li><b>Practitioner details:</b> licence or registration number, certificate, specialty and fee.</li>
              <li><b>Payment records:</b> amounts, references and status. Card and mobile money details are handled by Paystack. We never see or store them.</li>
              <li><b>Technical data:</b> device and log information used to keep the service secure and working.</li>
            </ul>
          ),
        },
        {
          heading: 'How we use it',
          body: (
            <ul>
              <li>To create your account, book and run consultations and show you your records.</li>
              <li>To take payments, issue refunds and pay practitioners.</li>
              <li>To verify practitioners and keep the platform safe.</li>
              <li>To answer support requests and send booking, payment and reminder messages.</li>
            </ul>
          ),
        },
        {
          heading: 'Who we share it with',
          body: (
            <ul>
              <li><b>Your practitioner,</b> so they can look after you. Practitioners must keep consultations confidential.</li>
              <li><b>Paystack,</b> to process payments and refunds.</li>
              <li><b>Service providers</b> that run the platform for us, such as hosting, messaging, video and AI services, only as far as needed to provide the service.</li>
              <li><b>Authorities,</b> where the law requires it.</li>
            </ul>
          ),
        },
        {
          heading: 'The AI assistant',
          body: <p>Messages you send to the AI assistant are processed by an AI service provider to produce a reply. The assistant gives general information and does not diagnose. Do not use it in an emergency.</p>,
        },
        {
          heading: 'How long we keep it',
          body: <p>We keep your information while your account is active and for as long as the law or our accounting and medical record-keeping duties require. When it is no longer needed, we delete it or make it anonymous.</p>,
        },
        {
          heading: 'Your choices',
          body: (
            <ul>
              <li>You can see and update your details in your account.</li>
              <li>You can ask us to correct your information or to delete your account. Some records, such as payment and medical records, may have to be kept for a period required by law.</li>
              <li>You can ask us how your information is used. Contact us using the details below.</li>
            </ul>
          ),
        },
        {
          heading: 'Security',
          body: <p>We use access controls and encrypted connections to protect your information. No online service is perfectly secure, so keep your password private and tell us straight away if you think your account has been misused.</p>,
        },
        {
          heading: 'Changes',
          body: <p>We may update this notice. The date at the top shows the latest version.</p>,
        },
      ]}
    />
  );
}
