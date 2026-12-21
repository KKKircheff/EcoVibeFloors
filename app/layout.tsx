import type { ReactNode } from 'react';

// Pass-through root layout (next-intl pattern): `app/[locale]/layout.tsx` renders <html>.
// Next.js 16.5 requires a root layout for `app/page.tsx` (the `/` → `/bg` redirect).
export default function RootLayout({ children }: { children: ReactNode }) {
    return children;
}
