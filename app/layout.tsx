import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/footer"
import { CartProvider } from "./context/CartContext"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen flex flex-col">
        
        
        <CartProvider>

          <Navbar />

          <main className="flex-1 px-6 md:px-16 py-10">
            {children}
          </main>

          <Footer />

        </CartProvider>

      </body>
    </html>
  )
}