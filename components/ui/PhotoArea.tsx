"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type PhotoAreaProps = {
  src: string;
  alt: string;
  className: string;
  imageClassName?: string;
  children?: ReactNode;
};

export function PhotoArea({ src, alt, className, imageClassName, children }: PhotoAreaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 639px) 88vw, (max-width: 1023px) 36vw, 42vw"
        className={imageClassName ?? "monochrome-photo"}
        onError={() => setFailed(true)}
      />
      {children}
    </div>
  );
}
