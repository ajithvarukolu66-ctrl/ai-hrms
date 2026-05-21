import Sidebar from "@/components/layout/sidebar";
import "./globals.css";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) 

{
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen bg-zinc-950 text-white">
          <Sidebar />

          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  )};