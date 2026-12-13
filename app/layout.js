import "./globals.css";

export const metadata = {
  title: "Arjun Saini | Developer",
  description: "Arjun Saini's portfolio: experience, education, skills and projects.",
  openGraph: {
    title: "Arjun Saini | Developer",
    description: "Arjun Saini's portfolio: experience, education, skills and projects.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
