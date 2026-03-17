import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Printing Services | DU Graphics Printers',
  description: 'High-quality offset and digital printing solutions in Lahore. We specialize in business cards, brochures, and large format printing with surgical precision and vibrant color accuracy.',
};

export default function PrintingServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
