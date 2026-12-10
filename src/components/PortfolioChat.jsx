import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiX, FiArrowUp, FiTrash2 } from "react-icons/fi";
import projects from "./data/projects.json";
import { answerPortfolio } from "./data/portfolioAnswers";

export default function PortfolioChat() {
  const dialog = useRef(null);
  const log = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  useEffect(() => {
    log.current?.scrollTo({
      top: log.current.scrollHeight,
      behavior: "instant",
    });
  }, [messages]);
  const ask = (question) => {
    const value = question.trim();
    if (!value) return;
    setMessages((m) => [
      ...m.slice(-18),
      { question: value, answer: answerPortfolio(value, projects) },
    ]);
    setInput("");
  };
  const open = () => {
    dialog.current.showModal();
    dialog.current.querySelector("input").focus();
  };
  useEffect(() => {
    window.addEventListener("open-portfolio-chat", open);
    return () => window.removeEventListener("open-portfolio-chat", open);
  }, []);
  return (
    <>
      <button className="chat-launcher" onClick={open}>
        <FiMessageCircle />
        <span>Ask Rishav</span>
      </button>
      <dialog
        ref={dialog}
        className="portfolio-chat"
        aria-labelledby="chat-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <header className="chat-header">
          <div className="chat-avatar" aria-hidden="true">
            r.
          </div>
          <div>
            <h2 id="chat-title">Ask Rishav</h2>
            <p>Portfolio guide · curated answers</p>
          </div>
          <button
            className="icon-button"
            aria-label="Clear conversation"
            onClick={() => {
              setMessages([]);
              setInput("");
            }}
          >
            <FiTrash2 />
          </button>
          <button
            className="icon-button"
            aria-label="Close portfolio guide"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
        </header>
        <div className="chat-log" ref={log}>
          <div className="chat-welcome">
            <span className="small-label">NICE TO MEET YOU.</span>
            <h3>
              What would you like
              <br />
              to know?
            </h3>
            <p>
              Explore Rishav’s work, tools and experience. I use the information
              published here; for anything else, I’ll point you to Rishav.
            </p>
          </div>
          <div role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((m, i) => (
              <div className="chat-exchange" key={i}>
                <p className="chat-question">{m.question}</p>
                <div className="chat-answer">
                  <p>{m.answer.text}</p>
                  <a
                    href={m.answer.href}
                    target={
                      m.answer.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    onClick={() => dialog.current.close()}
                  >
                    {m.answer.label} ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="chat-suggestions">
          {[
            "Your experience?",
            "What is your tech stack?",
            "Tell me about KhaoPio",
          ].map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>
        <form
          className="chat-form"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <label className="sr-only" htmlFor="chat-question">
            Ask about Rishav
          </label>
          <input
            id="chat-question"
            placeholder="Ask about my work…"
            maxLength={400}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button aria-label="Send question" disabled={!input.trim()}>
            <FiArrowUp />
          </button>
        </form>
        <p className="chat-footnote">
          Stays in this browser tab. No chat messages are sent to a server.
        </p>
      </dialog>
    </>
  );
}
