"use client";

import { useEffect, useState } from "react";

/**
 * Mengembalikan indeks section yang sedang aktif (-1 jika belum ada).
 *
 * Yang aktif adalah section yang paling banyak terlihat di layar. Daerah di luar semua section
 * (hero, pita angka, footer) ikut bersaing sebagai "tidak ada", jadi menu tidak menyala saat
 * pengunjung masih di bagian paling atas. Di dasar halaman, section terakhir selalu menyala
 * supaya bagian yang tidak bisa digulir sampai ke atas (Kontak) tetap bisa menyala.
 */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState(-1);
  const key = ids.join("|");

  useEffect(() => {
    const elements = key.split("|").map((id) => document.getElementById(id));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      let current = -1;

      if (window.scrollY + vh >= doc.scrollHeight - 2 && window.scrollY > 0) {
        // dasar halaman: section terakhir yang ada
        for (let i = elements.length - 1; i >= 0; i--) {
          if (elements[i]) {
            current = i;
            break;
          }
        }
      } else {
        let best = 0;
        let covered = 0;
        elements.forEach((el, i) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
          covered += visible;
          if (visible > best) {
            best = visible;
            current = i;
          }
        });
        // bagian layar di luar semua section menang bila lebih banyak dari section mana pun
        if (vh - covered > best) current = -1;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
  }, [key]);

  return active;
}
