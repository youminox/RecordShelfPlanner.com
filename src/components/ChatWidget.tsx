"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

const STORAGE_VISITOR = "rsp_chat_visitor_v1";
const STORAGE_SESSION = "rsp_chat_session_v1";
const STORAGE_MESSAGES = "rsp_chat_messages_v1";

const DEFAULT_PROMPTS = [
  "20 sleeved LPs measure 5.1 in — how many KALLAX cubes for 450 records + 5/month?",
  "Best outer sleeves for thick 180g double gatefold LPs",
  "How should I organize single LPs and double gatefolds with A–Z dividers?",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [visitorId, setVisitorId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [welcome, setWelcome] = useState(
    "Hi! Share the measured width of a small sample of your sleeved records (for example, 20 LPs = 4.9 in), your current collection size, and monthly additions. I'll calculate your exact shelf length, cube count, weight load, and best storage gear."
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem(STORAGE_VISITOR);
      if (!vid) {
        vid =
          "rsp-" +
          Math.random().toString(36).slice(2, 10) +
          "-" +
          Date.now().toString(36);
        localStorage.setItem(STORAGE_VISITOR, vid);
      }
      setVisitorId(vid);

      const savedSession = localStorage.getItem(STORAGE_SESSION);
      if (savedSession) setSessionId(savedSession);

      const savedMsgs = localStorage.getItem(STORAGE_MESSAGES);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.config) {
          if (typeof data.config.is_enabled === "boolean") {
            setIsEnabled(data.config.is_enabled);
          }
          if (data.config.welcome_message) {
            setWelcome(data.config.welcome_message);
          }
        }
      })
      .catch(() => {});

    const onOpen = (e: Event) => {
      setIsOpen(true);
      const custom = e as CustomEvent<{ prompt?: string }>;
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: clean,
    };
    const nextMsgs = [...messages, userMsg];
    setMessages(nextMsgs);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId || "anon",
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(STORAGE_SESSION, data.session_id);
        } catch {}
      }
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          data?.reply ||
          "Sorry, I couldn't process that right now. Try entering your sample width in our interactive Vinyl Shelf Calculator above.",
        suggestedOptions: Array.isArray(data?.suggested_options)
          ? data.suggested_options
          : undefined,
      };
      const updated = [...nextMsgs, assistantMsg];
      setMessages(updated);
      try {
        localStorage.setItem(STORAGE_MESSAGES, JSON.stringify(updated.slice(-24)));
      } catch {}
    } catch {
      const errMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: "assistant",
        content:
          "Connection interrupted. Please try again in a moment or use the interactive Sample Calculator on this page.",
      };
      setMessages([...nextMsgs, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  if (!isEnabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-amber-300 shadow-xl ring-1 ring-amber-500/30 transition hover:bg-stone-800 cursor-pointer"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Vinyl Shelf AI</span>
        </button>
      ) : (
        <div className="flex h-[510px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-stone-900 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold text-amber-300">
                RecordShelfPlanner AI
              </p>
              <p className="text-[11px] text-stone-400">
                Sample Thickness · Shelves · Sleeves
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-md px-2 py-1 text-xs text-stone-300 hover:bg-stone-800 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50/70">
            <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-stone-700 shadow-sm border border-stone-200/80">
              {welcome}
            </div>

            {messages.length === 0 && (
              <div className="space-y-1.5">
                {DEFAULT_PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => void sendMessage(p)}
                    className="block w-full rounded-lg border border-amber-200 bg-amber-50/60 px-3 py-2 text-left text-xs text-amber-950 hover:bg-amber-100/80 transition cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-stone-900 text-white"
                      : "bg-white text-stone-800 border border-stone-200 shadow-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-xs text-stone-500 italic">
                Calculating shelf dimensions...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about sample width, cubes, sleeves..."
              className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-amber-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
