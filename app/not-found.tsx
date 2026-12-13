import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="tr">
      <body style={{ backgroundColor: "#09090b", color: "#f5f3ef", fontFamily: "system-ui, sans-serif", padding: "4rem 1.5rem" }}>
        <main style={{ maxWidth: "40rem", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>404</h1>
          <p style={{ opacity: 0.75, marginBottom: "1.5rem" }}>
            AVENTURA PREMIUM CAR CARE
          </p>
          <Link href="/" style={{ color: "#d8d1c5", textDecoration: "underline" }}>
            Ana Sayfa / Home
          </Link>
        </main>
      </body>
    </html>
  );
}
