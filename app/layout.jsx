import "./globals.css";

export const metadata = {
  title: "Genity x Narayana Health – AI Post-discharge Recovery",
  description:
    "Genity and Narayana Health co-designed AI recovery plans that guide patients day by day after hospital discharge.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#F3F6FB] text-slate-900">
        {children}
      </body>
    </html>
  );
}
