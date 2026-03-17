import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Web Development Services | DU Graphics Printers',
  description: 'Premium web development services in Pakistan. We build modern, fast, and conversion-focused websites for businesses and e-commerce stores.',
};

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
