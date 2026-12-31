"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type SiteImageProps = Omit<ImageProps, "src"> & {
  src?: ImageProps["src"];
};

const fallbackSrc = "/Images/favosa-placeholder.png";

export default function SiteImage({
  src,
  onError,
  ...props
}: SiteImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"]>();

  const imageSrc = !src || failedSrc === src ? fallbackSrc : src;

  return (
    <Image
      {...props}
      src={imageSrc}
      onError={(event) => {
        onError?.(event);
        if (src) setFailedSrc(src);
      }}
    />
  );
}