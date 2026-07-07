import "./globals.css";

export const metadata = {
  title: "💖Feliz Aniversario💖",
  description: "Feliz 2 Aniversario",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}