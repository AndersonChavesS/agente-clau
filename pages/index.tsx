import { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import SpaceBackground from "../components/SpaceBackground";
import LoadingDots from "../components/LoadingDots";
import Spinner from "../components/Spinner";
import { MdSmartToy } from "react-icons/md";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type Message = { id: string; role: "user" | "agent"; text: string };

export default function Home() {
  const { t } = useTranslation("common");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<string>("pt");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current)
      listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    try {
      const v = localStorage.getItem("clau_lang");
      setLanguage(v === "en" ? "en" : "pt");
    } catch (e) {
      setLanguage("pt");
    }

    function onLang(e: any) {
      const v = e?.detail;
      setLanguage(v === "en" ? "en" : "pt");
    }
    window.addEventListener("clau:language", onLang as any);
    return () => window.removeEventListener("clau:language", onLang as any);
  }, []);

  // start with empty message list (no initial agent greeting)

  const renderAgentText = (text: string) => {
    const paragraphs = text
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    return (
      <div>
        {paragraphs.map((p, idx) => {
          const lines = p.split(/\n/);
          return (
            <p key={idx} className="agent-paragraph">
              {lines.map((line, i) => {
                // parse **bold** markers and render <strong>
                const parts: Array<string | JSX.Element> = [];
                const boldRe = /\*\*(.+?)\*\*/g;
                let lastIndex = 0;
                let m: RegExpExecArray | null;
                let partIndex = 0;
                while ((m = boldRe.exec(line)) !== null) {
                  if (m.index > lastIndex) {
                    parts.push(line.slice(lastIndex, m.index));
                  }
                  parts.push(
                    <strong key={`${idx}-${i}-b-${partIndex++}`}>{m[1]}</strong>
                  );
                  lastIndex = boldRe.lastIndex;
                }
                if (lastIndex < line.length) parts.push(line.slice(lastIndex));

                return (
                  <span key={i}>
                    {parts.map((p2, k) =>
                      typeof p2 === "string" ? <span key={k}>{p2}</span> : p2
                    )}
                    {i < lines.length - 1 ? <br /> : null}
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>
    );
  };

  async function send() {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setIsLoading(true);
    try {
      const res = await fetch("/api/stackspot_chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text, language }),
      });
      const data = await res.json();
      const text = data.error
        ? `Erro: ${data.error}`
        : data.reply || "Sem resposta";
      const agentMsg: Message = {
        id: Date.now().toString() + "-a",
        role: "agent",
        text,
      };
      setMessages((prev) => [...prev, agentMsg]);
    } catch (err) {
      const errMsg: Message = {
        id: Date.now().toString() + "-e",
        role: "agent",
        text: "Desculpe, ocorreu um erro de rede.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
      setIsLoading(false);
    }
  }

  return (
    <div>
      <Header />
      <div className="container">
        <div
          className={`messages ${messages.length === 0 ? "empty" : ""}`}
          ref={listRef}
        >
          {/* background for messages area */}
          <SpaceBackground />
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className={"message user"}>
                <div className={"bubble user"}>{m.text}</div>
              </div>
            ) : (
              <div
                key={m.id}
                className={"message agent"}
                style={{ alignItems: "flex-start" }}
              >
                <div className="agent-icon">
                  <MdSmartToy size={18} />
                </div>
                <div className={"bubble agent"}>{renderAgentText(m.text)}</div>
              </div>
            )
          )}
          {/* Loading indicator */}
          {isLoading && (
            <div
              className="flex message agent"
              style={{ alignItems: "flex-start" }}
            >
              <div className="agent-icon">
                <MdSmartToy size={18} />
              </div>
             
              <div
                className="bubble agent"
                style={{ padding: 0, background: "transparent" }}
              >
                <div className="loading-bubble">
                  <div className="loading-inner">
                    <div className="dot" />
                    <div className="dot" style={{ animationDelay: "0.1s" }} />
                    <div className="dot" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="composer">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                send();
              }
            }}
            placeholder={t("placeholder")}
          />
          <button onClick={send} disabled={isLoading || !input.trim()}>
            {isLoading ? <Spinner size="sm" /> : t("send")}
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-3 text-center">
          {t("press_enter")}
        </p>
      </div>
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
