import type { ReactNode } from 'react';

type AppLayoutProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export default function AppLayout({ sidebar, children }: AppLayoutProps) {
  return (
    <div className="app-shell">
      {sidebar}
      <div className="app-content">{children}</div>
    </div>
  );
}
