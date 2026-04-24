import { Epilogue } from "next/font/google";
import "./globals.css";

const epilogue = Epilogue({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Frontend Mentor | Intro section with dropdown navigation",
  description:
    "Intro section with dropdown navigation challenge from Frontend Mentor",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={epilogue.className}>{children}</body>
    </html>
  );
}
