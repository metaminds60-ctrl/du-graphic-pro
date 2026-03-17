import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Stationery Items | DU Graphics Printers',
  description: 'Professional corporate stationery printing in Pakistan. We provide letterheads, envelopes, business cards, and office files for consistent branding.',
};

export default function StationeryItemsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
