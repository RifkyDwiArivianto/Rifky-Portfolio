import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="wrap not-found" id="main">
      <p className="eyebrow">Galat 404</p>
      <h1>Halaman ini tidak ada</h1>
      <p className="intro">
        Alamat yang kamu buka tidak dikenal atau sudah dipindahkan. Kembali ke beranda untuk melihat proyek dan pengalaman saya.
      </p>
      <Link className="btn primary" href="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
