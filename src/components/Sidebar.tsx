type SidebarProps = {
  items: string[];
  activeItem: string;
};

type SidebarIconProps = {
  index: number;
};

function SidebarIcon({ index }: SidebarIconProps) {
  const commonProps = {
    width: 28,
    height: 28,
    viewBox: '0 0 28 28',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
  };

  const strokeProps = {
    stroke: 'currentColor',
    strokeWidth: 2.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  const icons = [
    <svg {...commonProps}><path {...strokeProps} d="M5 13.5 14 6l9 7.5" /><path {...strokeProps} d="M8 12.5V23h12V12.5" /><path {...strokeProps} d="M12 23v-6h4v6" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="M7 6h13a3 3 0 0 1 3 3v13H10a3 3 0 0 1-3-3V6Z" /><path {...strokeProps} d="M7 6v15" /><path {...strokeProps} d="M11 10h8M11 14h8" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="M14 7v14M7 14h14" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="M9 5h10v18H9z" /><path {...strokeProps} d="M12 8v12M16 8v12" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="M7 22V12M14 22V7M21 22V4" /><path {...strokeProps} d="M5 22h18" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="m14 4 3 6 6.5.9-4.7 4.6 1.1 6.5-5.9-3.1L8.1 22l1.1-6.5-4.7-4.6L11 10l3-6Z" /></svg>,
    <svg {...commonProps}><path {...strokeProps} d="M14 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path {...strokeProps} d="M14 4v3M14 21v3M4 14h3M21 14h3M6.9 6.9 9 9M19 19l2.1 2.1M21.1 6.9 19 9M9 19l-2.1 2.1" /></svg>,
  ];

  return icons[index] ?? icons[0];
}

export default function Sidebar({ items, activeItem }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Бүйір мәзір">
      <div className="sidebar-mark" aria-hidden="true">
        <SidebarIcon index={0} />
      </div>
      <nav className="sidebar-nav">
        {items.map((item, index) => (
          <button
            className={`sidebar-button ${item === activeItem ? 'active' : ''}`}
            type="button"
            key={item}
            aria-current={item === activeItem ? 'page' : undefined}
          >
            <span className="sidebar-index" aria-hidden="true"><SidebarIcon index={index} /></span>
            <span>{item}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
