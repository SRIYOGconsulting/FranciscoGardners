"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const Floating = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateBackToTopVisibility = () => {
      setShowBackToTop(window.scrollY >= window.innerHeight * 3);
    };

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility);
    window.addEventListener("resize", updateBackToTopVisibility);

    return () => {
      window.removeEventListener("scroll", updateBackToTopVisibility);
      window.removeEventListener("resize", updateBackToTopVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const iconClassName =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/10 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#055d59]";

  return (
    <div className="fixed right-4 bottom-[10vh] z-40 flex flex-col gap-5">
      <a
        href="tel:+977014548068"
        aria-label="Call us"
        title="Call us"
        className={`${iconClassName} phone-ripple`}
      >
        <Image
          src="/icons/phone.svg"
          alt=""
          width={24}
          height={24}
          className="relative z-10"
        />
      </a>
      <a
        href="https://wa.me/9779852024365"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        title="WhatsApp"
        className={`${iconClassName} motion-safe:animate-bounce`}
      >
        <Image src="/icons/whatsapp.svg" alt="" width={24} height={24} />
      </a>
      <a
        href="https://m.me/sriyogconsulting"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on Messenger"
        title="Messenger"
        className={`${iconClassName} motion-safe:animate-bounce`}
      >
        <Image src="/icons/messenger.svg" alt="" width={24} height={24} />
      </a>
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className={iconClassName}
        >
          <Image
            src="/icons/prev-arrow.svg"
            alt=""
            width={24}
            height={24}
            className="rotate-90"
          />
        </button>
      )}
    </div>
  );
};

export default Floating;
