import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketing Materials Printing | DU Graphics Printers',
  description: 'Premium marketing collateral printing in Pakistan. We specialize in roll-up banners, flex printing, event branding, and promotional materials.',
};

export default function MarketingMaterialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
