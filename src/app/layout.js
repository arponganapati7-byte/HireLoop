
import "./globals.css";

export const metadata = {
  title: "HireLoop | Discover Work. Build Your Future.",
  description:
    "Discover exciting career opportunities, connect with leading companies, and build your future with HireLoop.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
