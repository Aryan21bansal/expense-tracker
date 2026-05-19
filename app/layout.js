// app/layout.js
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Expense Tracker",
  description: "Track budgets and expenses with a fast dashboard.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased">
          <Toaster />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
