"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { cv } from "@/data/cv";

/**
 * Tombol "Unduh CV". Klik membuka pratinjau CV dulu, dengan pilihan unduh PDF atau buka di tab baru.
 * Tanpa JavaScript (atau dengan klik tengah/Ctrl), tombolnya tetap berupa tautan biasa ke file PDF.
 * Pratinjau memakai gambar per halaman karena banyak browser HP tidak bisa menampilkan PDF langsung.
 * CV satu halaman ditampilkan utuh di dalam bingkai (fit), tanpa perlu digulir; CV multi-halaman tetap bisa digulir.
 */
export function CvViewer() {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.documentElement.classList.add("lock");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = cardRef.current?.querySelectorAll<HTMLElement>("a[href],button,[tabindex='0']");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("lock");
    };
  }, [open, close]);

  const onOpen = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <a ref={openerRef} className="btn ghost" href={cv.url} aria-haspopup="dialog" onClick={onOpen}>
        Unduh CV
        <Icon name="download" size={20} strokeWidth={2} />
      </a>
      {open &&
        createPortal(
          <div
            className="cv"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-title"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="cv-card" ref={cardRef}>
              <header className="cv-head">
                <div>
                  <h2 id="cv-title">Curriculum Vitae</h2>
                  <small>
                    PDF · {cv.pages.length} halaman
                  </small>
                </div>
                <button ref={closeRef} className="icon-btn" type="button" aria-label="Tutup pratinjau CV" data-tip="Tutup pratinjau CV" onClick={close}>
                  <Icon name="close" size={22} />
                </button>
              </header>
              <div className="cv-body" data-fit={cv.pages.length === 1} tabIndex={0} aria-label="Pratinjau CV">
                {cv.pages.map((page, i) => (
                  <Image
                    key={page.src}
                    className="cv-page"
                    src={page.src}
                    alt={`CV Rifky Dwi Arivianto, halaman ${i + 1} dari ${cv.pages.length}`}
                    width={page.width}
                    height={page.height}
                    sizes="(max-width: 780px) 100vw, 780px"
                    quality={90}
                    priority
                  />
                ))}
              </div>
              <div className="cv-actions">
                <a className="btn primary" href={cv.url} download={cv.fileName}>
                  Unduh PDF
                  <Icon name="download" size={20} strokeWidth={2} />
                </a>
                <a className="btn ghost" href={cv.url} target="_blank" rel="noopener noreferrer">
                  Buka di tab baru ↗
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
