import Image from "next/image";
import { APP_PLAYSTORE_URL } from "@/lib/appLinks";

// Official "Get it on Google Play" badge. Links to the Play Store listing.
// Server-safe (no hooks) so it can be used in both client and server components.
export default function PlayStoreButton({ className = "" }) {
  return (
    <a
      href={APP_PLAYSTORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Medibank on Google Play"
      className={`inline-block transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${className}`}
    >
      <Image
        src="/images/playstore.png"
        alt="Get it on Google Play"
        width={343}
        height={96}
        className="h-auto w-[160px] md:w-[180px]"
      />
    </a>
  );
}
