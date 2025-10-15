import React from "react";
import { MdSmartToy } from "react-icons/md";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "next-i18next";
import Image from "next/image";

export default function Header() {
  const { t } = useTranslation("common");
  return (
    <header className="app-header">
      <div
        className="topbar-inner"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 28px",
        }}
      >
        <div
          className="topbar-left"
          style={{ display: "flex", alignItems: "center", gap: 12 }}
        >
          <div
            className="logo-box"
            style={{
              width: 40,
              height: 40,
              background: "transparent",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "none",
            }}
          >
            <div className="agent-icon">
              <MdSmartToy size={32} />
            </div>

            {/* <Image
              src="/assets/images/chatbot.png"
              alt="robot"
              width={32}
              height={32}
            /> */}
          </div>
          <div className="site-name" style={{ fontWeight: 700, fontSize: 18 }}>
            {t("siteName")}
          </div>
        </div>
        <div
          className="topbar-right"
          style={{
            fontSize: 14,
            color: "#c6baff",
            display: "flex",
            gap: 12,
            alignItems: "center",
          }}
        >
          <LanguageSelector />
        </div>
      </div>

      {/* Hero */}
      <div className="text-center py-4 px-4">
        <p className="text-4xl text-gray-300 max-w-xl mx-auto">{t("hero")}</p>
      </div>
    </header>
  );
}
