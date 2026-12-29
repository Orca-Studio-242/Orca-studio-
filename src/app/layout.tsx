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
          <aside className="w-[260px] border-r border-border bg-surface p-4 hidden md:block">
            <div className="font-bold text-lg mb-6">Quanta</div>
            <nav className="flex flex-col gap-1 text-sm">
              <a href="/chat" className="px-3 py-2 rounded-md hover:bg-surface-2">Chat</a>
              <a href="/hub" className="px-3 py-2 rounded-md hover:bg-surface-2">Models</a>
              <a href="/studio" className="px-3 py-2 rounded-md hover:bg-surface-2">Training</a>
              <a href="/library" className="px-3 py-2 rounded-md hover:bg-surface-2">Library</a>
              <a href="/export" className="px-3 py-2 rounded-md hover:bg-surface-2">Export</a>
            </nav>
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </body>
    </html>
  );
}
