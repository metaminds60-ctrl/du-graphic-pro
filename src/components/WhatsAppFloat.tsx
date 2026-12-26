"use client";

import { motion } from "framer-motion";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=923194007041&text=" +
  encodeURIComponent(
    "Assalam-o-Alaikum DU Graphics & Printers, mujhe printing/design ke baray mein maloomat chahiye."
  );

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.04 2C8.31 2 2.04 8.27 2.04 15.99c0 2.47.65 4.89 1.88 7.02L2 30l7.17-1.88a13.9 13.9 0 0 0 6.87 1.75h.01c7.72 0 14-6.27 14-13.99 0-3.74-1.46-7.25-4.1-9.89A13.86 13.86 0 0 0 16.04 2Zm0 25.46h-.01a11.44 11.44 0 0 1-5.84-1.6l-.42-.25-4.35 1.14 1.16-4.24-.27-.43a11.4 11.4 0 0 1-1.75-6.09c0-6.31 5.14-11.45 11.46-11.45 3.06 0 5.93 1.19 8.09 3.35a11.37 11.37 0 0 1 3.35 8.1c0 6.31-5.14 11.47-11.42 11.47Zm6.28-8.57c-.34-.17-2.03-1-2.35-1.12-.31-.11-.54-.17-.77.18-.23.34-.88 1.12-1.08 1.34-.2.23-.4.26-.74.09-.35-.17-1.46-.54-2.78-1.72-1.03-.91-1.72-2.04-1.92-2.39-.2-.34-.02-.53.15-.7.15-.15.34-.4.51-.6.18-.2.23-.34.35-.57.11-.23.06-.43-.03-.6-.08-.17-.76-1.85-1.05-2.53-.27-.66-.55-.57-.76-.58h-.65c-.23 0-.6.08-.91.43-.31.34-1.19 1.16-1.19 2.84s1.22 3.29 1.39 3.52c.17.23 2.4 3.67 5.82 5.15.81.35 1.45.56 1.94.72.82.26 1.56.22 2.15.13.66-.1 2.03-.83 2.31-1.63.29-.8.29-1.49.2-1.63-.08-.14-.31-.23-.65-.4Z" />
    </svg>
  );
}

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DU Graphics & Printers on WhatsApp"
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="group pointer-events-auto fixed bottom-5 right-5 z-[9999] cursor-pointer flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-4 pr-5 text-white shadow-[0_10px_35px_rgba(37,211,102,0.45)] sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
        <motion.span
          animate={{ rotate: [0, -10, 10, -6, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3.5 }}
          className="relative"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </motion.span>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-medium uppercase tracking-wide text-white/85">
          Need help?
        </span>
        <span className="text-sm font-bold">Chat on WhatsApp</span>
      </span>
      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-lime opacity-75" />
        <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-deep-charcoal bg-neon-lime" />
      </span>
    </motion.a>
  );
}
