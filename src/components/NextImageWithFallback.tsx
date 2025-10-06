"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fallbackSrc?: string;
};

export default function NextImageWithFallback({
  src,
  alt,
  fallbackSrc = "/fallbackImage.jpg",
  height,
  width,
}: Props) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      height={height}
      width={width}
      onError={() => setImgSrc(fallbackSrc)}
    />
  );
}
