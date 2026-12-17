import { redirect } from 'next/navigation';

// Herbalists are not onboarding at the moment.
export default function Page() {
  redirect('/signup');
}
