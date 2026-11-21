import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - EduCore NextGen Institute',
  description: 'Get in touch with EduCore NextGen Institute in Dubai, UAE. Ask about our courses, enrollments, and study abroad programs.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
