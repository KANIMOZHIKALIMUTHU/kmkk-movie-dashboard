import './globals.css';
import Header from './components/Header';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">
        <Header />
        <main className="pt-24 px-5 max-w-7xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
