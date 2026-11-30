"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface ContactLinksProps {
  email: string;
  linkedin: string;
  github: string;
}

/** Ambil nama akun dari ujung URL profil, mis. ".../in/rifky-dwi-arivianto-71606234a/" menjadi "rifky-dwi-arivianto-71606234a". */
function handle(url: string) {
  return url.replace(/\/+$/, "").split("/").pop() ?? url;
}

/** Salin teks ke clipboard; bila ditolak browser, pakai cara lama lewat textarea sementara. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

/** Tiga kontak langsung dalam satu daftar seragam: email (salin), LinkedIn, GitHub. */
export function ContactLinks({ email, linkedin, github }: ContactLinksProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    if (!(await copyText(email))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <ul className="clist">
      <li>
        <button type="button" className="crow" onClick={onCopy} aria-label={`Salin email ${email}`}>
          <span className="cico"><Icon name="mail" size={20} strokeWidth={1.8} /></span>
          <span className="ctext">
            <span className="clabel">Email</span>
            <span className="cval">{email}</span>
          </span>
          <span className={`cact${copied ? " done" : ""}`} aria-hidden="true">
            <Icon name={copied ? "check" : "copy"} size={18} strokeWidth={2} />
            <span className="cact-text">{copied ? "Tersalin" : "Salin"}</span>
          </span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">{copied ? "Email tersalin" : ""}</span>
      </li>
      <li>
        <a className="crow" href={linkedin} target="_blank" rel="noopener noreferrer">
          <span className="cico cico-text" aria-hidden="true">in</span>
          <span className="ctext">
            <span className="clabel">LinkedIn</span>
            <span className="cval">{handle(linkedin)}</span>
          </span>
          <span className="cact" aria-hidden="true">↗</span>
        </a>
      </li>
      <li>
        <a className="crow" href={github} target="_blank" rel="noopener noreferrer">
          <span className="cico cico-text" aria-hidden="true">Gh</span>
          <span className="ctext">
            <span className="clabel">GitHub</span>
            <span className="cval">{handle(github)}</span>
          </span>
          <span className="cact" aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  );
}
