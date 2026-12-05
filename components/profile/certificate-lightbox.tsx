"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Certification } from "@/lib/certifications";

type CertificateLightboxProps = Readonly<{ items: readonly Certification[] }>;

export function CertificateLightbox({ items }: CertificateLightboxProps) {
  const [active, setActive] = useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const openFromTrigger = (event: MouseEvent) => {
      const trigger = event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("[data-certificate-index]")
        : null;
      if (!trigger) return;
      const item = items[Number(trigger.dataset.certificateIndex)];
      if (!item) return;
      openerRef.current = trigger;
      setActive(item);
    };

    document.addEventListener("click", openFromTrigger);
    return () => document.removeEventListener("click", openFromTrigger);
  }, [items]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);

  const restoreOpenerFocus = () => {
    const opener = openerRef.current;
    window.setTimeout(() => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    }, 0);
  };

  const close = () => {
    dialogRef.current?.close();
    setActive(null);
    restoreOpenerFocus();
  };

  return <dialog
    className="certificate-dialog"
    ref={dialogRef}
    aria-labelledby="certificate-dialog-title"
    onClose={() => {
      setActive(null);
      restoreOpenerFocus();
    }}
    onCancel={(event) => {
      event.preventDefault();
      close();
    }}
    onClick={(event) => {
      if (event.target === event.currentTarget) close();
    }}
  >
    {active ? <div className="certificate-dialog-content">
      <header className="certificate-dialog-header">
        <div>
          <p className="credential-issuer">{active.issuer} <span aria-hidden="true">·</span> {active.earned}</p>
          <h2 id="certificate-dialog-title">{active.title}</h2>
        </div>
        <button className="certificate-dialog-close" type="button" aria-label="Close certificate preview" onClick={close} autoFocus>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>
      <div className="certificate-dialog-image-wrap">
        <Image src={active.image} alt={`Full certificate: ${active.title}`} width={active.width} height={active.height} sizes="92vw" />
      </div>
      <footer className="certificate-dialog-footer">
        <a href={active.image} target="_blank" rel="noreferrer">Open full-resolution image <span aria-hidden="true">↗</span></a>
        {active.url ? <a href={active.url} target="_blank" rel="noreferrer">Verify credential <span aria-hidden="true">↗</span></a> : null}
      </footer>
    </div> : null}
  </dialog>;
}
