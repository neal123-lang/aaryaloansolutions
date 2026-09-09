"use client";

import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  const phoneNumber = "918976604177"; // Replace with actual WhatsApp number

  const message = encodeURIComponent(
    "Hello, I would like to know more about your loan and financial solutions."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 hover:shadow-2xl"
    >
      <FaWhatsapp className="h-8 w-8" />
    </a>
  );
}