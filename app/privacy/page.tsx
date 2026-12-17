import type { Metadata } from 'next';
import { LegalPage } from '@/app/components/legal-page';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Privacy notice', description: 'How Qwesi collects, uses and protects your personal and health information.' };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      updated="17 December 2026"
      intro="This notice explains what personal and health information Qwesi collects, why we collect it, who we share it with, how long we keep it, and the choices and rights you have. We handle your information in line with the data protection law that applies to us, including Ghana’s Data Protection Act, 2012 (Act 843). Health information is sensitive, and we treat it as confidential."
      sections={[
        {
          heading: 'Who is responsible for your information',
          body: <p>Qwesi decides why and how your information is used on this platform, so Qwesi is the “data controller”. Practitioners who treat you also keep and use your information to give you care, and they must keep it confidential. You can contact us about your information using the details in the footer.</p>,
        },
        {
          heading: 'What we collect',
          body: (
            <>
              <p><b>Information you give us</b></p>
              <ul>
                <li><b>Account details:</b> name, email address, phone number, date of birth, gender, country, address and password (stored in a protected form, not as plain text).</li>
                <li><b>Health information:</b> what you tell a practitioner or the AI assistant, symptoms, medical history, medicines and allergies, appointment details, consultation notes, prescriptions, reports and any files or images you upload.</li>
                <li><b>Messages:</b> messages with practitioners, with our support team and with the AI assistant, including voice messages sent to the assistant.</li>
                <li><b>Practitioner details:</b> for doctors and herbalists, their licence or registration number, certificate, qualifications, specialty, fee, availability, and payout details (bank or mobile money account).</li>
              </ul>
              <p><b>Information created when you use Qwesi</b></p>
              <ul>
                <li><b>Payment records:</b> the amount, currency, date, reference and status of payments, refunds and withdrawals. Your card or mobile money details are entered with Paystack. We do not see or store them.</li>
                <li><b>Technical information:</b> device and browser type, IP address, approximate location (for example to show prices in a suitable currency), time zone, language, and logs that show how the service is used and help us find and fix problems.</li>
                <li><b>Call and meeting data:</b> that a consultation took place, when, and for how long. We do not record the content of video or audio consultations unless both sides agree and the platform clearly tells you.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Why we use your information',
          body: (
            <ul>
              <li><b>To provide the service:</b> create and run your account, show practitioners and fees, book and run consultations, share your records with your practitioner, and keep your history in your portal.</li>
              <li><b>To take payments and pay practitioners:</b> confirm payments with Paystack, hold and release funds, issue refunds and pay out withdrawals.</li>
              <li><b>To keep the platform safe and trusted:</b> verify practitioners, prevent fraud and misuse, investigate complaints, and enforce our terms.</li>
              <li><b>To communicate with you:</b> send booking confirmations, reminders, payment receipts and important notices, and answer your questions.</li>
              <li><b>To improve the service:</b> understand how it is used, fix errors and make it faster and easier. Where we can, we use information that does not identify you.</li>
              <li><b>To meet legal duties:</b> keep records, respond to lawful requests from authorities and regulators, and handle disputes.</li>
            </ul>
          ),
        },
        {
          heading: 'Our legal grounds',
          body: (
            <ul>
              <li>Your <b>consent</b>, for example to share health information with a practitioner and to use the AI assistant. You can withdraw consent, although we may then be unable to provide the service.</li>
              <li>The need to carry out our <b>contract</b> with you when you book and pay.</li>
              <li>A <b>legal obligation</b> that applies to us.</li>
              <li>Our <b>legitimate interests</b> in running a safe, secure and reliable service, as long as they are not outweighed by your rights.</li>
            </ul>
          ),
        },
        {
          heading: 'Who we share your information with',
          body: (
            <>
              <ul>
                <li><b>Your practitioner,</b> so they can assess and treat you. Practitioners must keep what you tell them confidential and use it only to give you care.</li>
                <li><b>Paystack,</b> our payment provider, to process payments and refunds and to prevent fraud.</li>
                <li><b>Service providers that help us run Qwesi,</b> such as cloud hosting and database providers, email, SMS and WhatsApp messaging, video and audio call services, and AI service providers that process messages to produce replies. They may use your information only to provide their service to us and must protect it.</li>
                <li><b>Our staff,</b> only those who need it to run the service, support you, review practitioners and handle payments. They are bound by confidentiality.</li>
                <li><b>Authorities and professional bodies,</b> where the law requires it, or where we need to report a serious concern, such as a safety risk or a false licence.</li>
                <li><b>A buyer or successor,</b> if Qwesi is ever sold or merged. We would tell you and your rights would continue.</li>
              </ul>
              <p><b>We do not sell your personal or health information</b> and we do not use it for third-party advertising.</p>
            </>
          ),
        },
        {
          heading: 'The AI health information assistant',
          body: (
            <ul>
              <li>Messages you send to the assistant are processed by an AI service provider to create a reply. The assistant gives general information and does not diagnose.</li>
              <li>Please do not share more than you need to, and never use it in an emergency.</li>
              <li>We may keep a record of your conversations with the assistant to show you your history, to apply credits correctly, to keep the service safe, and to improve it.</li>
              <li>Voice messages may be turned into text so the assistant can answer them.</li>
            </ul>
          ),
        },
        {
          heading: 'Where your information is processed',
          body: <p>Some of our service providers, such as cloud hosting, messaging and AI providers, may process your information on servers outside Ghana. When this happens, we take steps to make sure your information is protected to a suitable standard, for example by using reputable providers and contracts that require them to protect it.</p>,
        },
        {
          heading: 'How long we keep your information',
          body: (
            <ul>
              <li>We keep your information while your account is active, and afterwards for as long as we need it to meet legal, tax, accounting and medical record-keeping duties, to handle disputes and complaints, and to prevent fraud.</li>
              <li>Payment, refund and withdrawal records are kept for as long as financial rules require.</li>
              <li>When we no longer need information, we delete it or make it anonymous so it can no longer identify you.</li>
            </ul>
          ),
        },
        {
          heading: 'Your rights',
          body: (
            <>
              <p>You can ask us to:</p>
              <ul>
                <li><b>tell you</b> what information we hold about you and how it is used;</li>
                <li><b>give you a copy</b> of it;</li>
                <li><b>correct</b> information that is wrong or out of date;</li>
                <li><b>delete</b> your information and close your account. We may have to keep some records, such as payment and medical records, for the period the law requires;</li>
                <li><b>stop or limit</b> some uses, and <b>withdraw your consent</b>;</li>
                <li><b>stop marketing messages</b>. We only send service messages unless you agree to more.</li>
              </ul>
              <p>To use these rights, contact us. We may need to confirm who you are first. We will reply within a reasonable time. If you are not happy with our answer, you can complain to the Data Protection Commission of Ghana.</p>
            </>
          ),
        },
        {
          heading: 'Security',
          body: (
            <ul>
              <li>We use encrypted connections (HTTPS), access controls, and limits on who can see health and payment records.</li>
              <li>Passwords are stored in a protected form. Payment card data is never stored by Qwesi.</li>
              <li>No online service is completely secure. Keep your password private, log out on shared devices, and tell us at once if you think your account was misused.</li>
              <li>If a security incident affects your information, we will act quickly and tell you and the authorities as the law requires.</li>
            </ul>
          ),
        },
        {
          heading: 'Cookies and similar technology',
          body: <p>We use cookies and similar technology that are needed to keep you signed in, remember your language and settings, protect the service from abuse and measure basic use. You can block cookies in your browser, but parts of Qwesi may then stop working.</p>,
        },
        {
          heading: 'Children',
          body: <p>Qwesi accounts are for adults. A parent or guardian can create an account and book consultations for a child. We do not knowingly collect a child’s information without a parent or guardian. If you think a child has given us information on their own, contact us and we will deal with it.</p>,
        },
        {
          heading: 'Links to other sites',
          body: <p>Our site may link to other websites, such as Paystack’s payment page. They have their own privacy notices, and we are not responsible for them.</p>,
        },
        {
          heading: 'Changes to this notice',
          body: <p>We may update this notice when our service or the law changes. The date at the top shows the latest version. If a change is important, we will tell you on the website or by message.</p>,
        },
        {
          heading: 'Contact',
          body: <p>If you have a question about this notice or want to use your rights, contact us using the email and phone number in the footer of this website.</p>,
        },
      ]}
    />
  );
}
