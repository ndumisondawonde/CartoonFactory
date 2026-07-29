type SidebarProps = {
  items: string[];
};

export default function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="w-72 border-r border-slate-800 bg-slate-900 p-6">
      <h1 className="text-3xl font-bold">Studio One</h1>

      <p className="mt-2 text-sm text-slate-400">
        AI Content Production Studio
      </p>

      <nav className="mt-10 space-y-2">
        {items.map((item) => (
          <button
            key={item}
            className="block w-full rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}