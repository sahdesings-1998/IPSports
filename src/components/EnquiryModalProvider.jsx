"use client";

import React, { createContext, useContext, useState } from "react";
import EnquiryPopup from "@/components/EnquiryPopup";

const EnquiryModalContext = createContext({
  openEnquiry: () => {},
  closeEnquiry: () => {},
});

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

export default function EnquiryModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const [sessionKey, setSessionKey] = useState(0);

  const openEnquiry = (initialData = null) => {
    setPrefill(initialData);
    setSessionKey((k) => k + 1);
    setIsOpen(true);
  };

  const closeEnquiry = () => {
    setIsOpen(false);
  };

  return (
    <EnquiryModalContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      <EnquiryPopup
        key={sessionKey}
        isOpen={isOpen}
        onClose={closeEnquiry}
        prefill={prefill}
      />
    </EnquiryModalContext.Provider>
  );
}
