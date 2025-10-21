import Link from 'next/link'
import './globals.css'
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-amber-50">
        <header>
          <nav className="bg-black text-white flex justify-between items-center">
            <div className="flex">
            <Link href="/homepage" className="px-6 p-6 hover:text-amber-500">Homepage</Link>
            <Link href="/history" className="px-6 p-6 hover:text-amber-500">History</Link>
            </div>
            <h2 className="text-amber-500 m-5">OrderPro &copy;</h2>
          </nav>
        </header>
        {/* Layout UI */}
        {/* Place children where you want to render a page or nested layout */}
        <main>{children}</main>
      </body>
    </html>
  );
}
