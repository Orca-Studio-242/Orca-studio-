import type { Metadata } from "next";
import "./globals.css";
import "./tokens.css";

export const metadata: Metadata = {
  title: "Quanta",
  description: "See exactly what your model can do, and what it costs you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-text font-sans antialiased">
        <div className="flex min-h-screen">
          <aside className="w-[240px] shrink-0 border-r border-border bg-surface p-4 hidden md:flex md:flex-col gap-6">
            <a href="/" className="flex items-center gap-2 font-bold text-lg">
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-on-accent">Q</span>
              Quanta
            </a>
            <nav className="flex flex-col gap-1 text-sm">
              {[["/chat", "💬", "Chat"], ["/studio", "⚡", "Train"], ["/hub", "📦", "Models"]].map(([href, icon, label]) => (
                <a key={href} href={href} className="flex gap-3 rounded-lg px-3 py-2 hover:bg-surface-2">
                  <span aria-hidden>{icon}</span>
                  {label}
                </a>
              ))}
            </nav>
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </body>
    </html>
  );
}
