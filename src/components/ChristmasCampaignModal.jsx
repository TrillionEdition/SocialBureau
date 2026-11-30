import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function ChristmasCampaignModal() {
  const [isOpen, setIsOpen] = useState(true);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label="SocialBureau Santa campaign"
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current.close();
      }}
      className="fixed inset-0 m-auto max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/70"
    >
      <button
        type="button"
        aria-label="Close campaign"
        onClick={() => dialogRef.current.close()}
        className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#003b8f] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <X size={20} />
      </button>
      <a
        href="https://christmas-campaign.onrender.com/"
        aria-label="Join the SocialBureau Santa campaign and win prizes every day"
        className="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <img
          src="/assets/home/christmas-campaign.png"
          alt=""
          className="block h-auto w-[260px] max-h-[calc(100dvh-64px)] max-w-[calc(100vw-64px)] object-contain"
        />
      </a>
    </dialog>,
    document.body
  );
}
