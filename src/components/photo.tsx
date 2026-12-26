import Image from "next/image";
import { getPhoto } from "@/lib/images";

/** Fills its parent, which must be positioned and have a size. */
export function Photo({ name, sizes }: { name: string; sizes: string }) {
  const { src, alt } = getPhoto(name);
  return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
}
