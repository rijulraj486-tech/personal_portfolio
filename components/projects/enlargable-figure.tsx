"use client";

import Image from "next/image";
import { useRef } from "react";

type EnlargableFigureProps = Readonly<{
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  className: string;
  fit?: "cover" | "contain";
}>;

export function EnlargableFigure({ src, alt, caption, width, height, className, fit = "contain" }: EnlargableFigureProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = () => requestAnimationFrame(() => triggerRef.current?.focus());
  const close = () => {
    dialogRef.current?.close();
    restoreFocus();
  };

  return <figure className={className} data-image-fit={fit}>
    <button className="figure-preview-trigger" ref={triggerRef} type="button" aria-label={`Enlarge figure: ${caption}`} onClick={() => dialogRef.current?.showModal()}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 800px" />
      <span>Enlarge figure</span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog className="figure-preview-dialog" ref={dialogRef} aria-label={caption} onClose={restoreFocus} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="figure-preview-dialog-content">
        <button className="certificate-dialog-close" type="button" aria-label="Close enlarged figure" onClick={close} autoFocus>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <Image src={src} alt={alt} width={width} height={height} sizes="94vw" />
        <p>{caption}</p>
      </div>
    </dialog>
  </figure>;
}
