import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";

export default function QuoteCard() {
  const [quote, setQuote] = useState(null);

  const loadQuote = useCallback(async () => {
    try {
      setQuote(await api.get("/api/quotes/random"));
    } catch {
      setQuote({ text: "Small steps every day add up to big results.", author: "FocusBee" });
    }
  }, []);

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);

  return (
    <section className="card quote-card">
      <p className="quote-text">“{quote ? quote.text : "Finding something to keep you going..."}”</p>
      <p className="quote-author">{quote ? quote.author : ""}</p>
      <button className="btn btn-ghost btn-sm" onClick={loadQuote}>
        Show another quote
      </button>
    </section>
  );
}
