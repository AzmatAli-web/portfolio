import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiX } from 'react-icons/fi';
import './Chatbot.css';

const suggestions = ['What are Azmat’s skills?', 'Tell me about CampusConnect', 'Show me CampusCart', 'How can I contact Azmat?'];
const welcome = { role: 'assistant', content: 'Hi! I’m Azmat’s Assistant. Ask me about his projects, skills, education, or getting in touch.' };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcome]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('');
  const input = useRef(null);
  const end = useRef(null);
  const trigger = useRef(null);
  const abort = useRef(null);
  const pending = useRef(false);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (open && messages.length > 1) end.current?.scrollIntoView({ block: 'nearest' }); }, [open, messages, busy]);
  useEffect(() => () => abort.current?.abort(), []);
  function close() { setOpen(false); trigger.current?.focus(); }
  function clear() {
    abort.current?.abort(); pending.current = false;
    setBusy(false); setMessages([welcome]); setError(''); setMode(''); setQuestion(''); input.current?.focus();
  }
  async function send(text) {
    const value = text.trim();
    if (!value || pending.current || value.length > 1000) return;
    pending.current = true; setBusy(true); setError(''); setQuestion('');
    const controller = new AbortController(); abort.current = controller;
    const previous = messages;
    setMessages([...previous, { role: 'user', content: value }]);
    const timeout = window.setTimeout(() => controller.abort(), 24000);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
        body: JSON.stringify({ message: value, history: previous.slice(1).slice(-6).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await response.json();
      if (!response.ok || typeof data.reply !== 'string') throw new Error(data.error || 'The assistant is unavailable. Please try again shortly.');
      if (abort.current !== controller) return;
      setMode(data.mode);
      setMessages([...previous, { role: 'user', content: value }, { role: 'assistant', content: data.reply }]);
    } catch (failure) {
      if (abort.current !== controller) return;
      setMessages(previous); setQuestion(value);
      setError(failure.name === 'AbortError' ? 'That took too long. Please try again.' : failure instanceof SyntaxError ? 'The assistant is unavailable. Please try again shortly.' : failure.message);
    } finally {
      window.clearTimeout(timeout);
      if (abort.current === controller) { pending.current = false; setBusy(false); }
    }
  }
  return <div className="chat-widget">
    {open && <section id="azmat-chat" className="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title" onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } }}>
      <header className="chat-header"><FiMessageCircle className="chat-avatar" aria-hidden="true" /><div><h2 id="chat-title">Azmat’s Assistant</h2><span>{mode === 'ai' ? 'AI portfolio assistant' : mode === 'guide' ? 'Portfolio guide · AI currently unavailable' : 'Your guide to my work'}</span></div><button type="button" onClick={close} aria-label="Close chat">×</button></header>
      <div className="chat-messages" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions text">
        {messages.map((message, index) => <div key={index} className={`chat-message ${message.role}`}><span>{message.role === 'user' ? 'YOU' : 'AZMAT’S ASSISTANT'}</span><p>{message.content}</p></div>)}
        {busy && <p className="chat-typing" role="status">Thinking<span>…</span></p>}<div ref={end}/>
      </div>
      {messages.length === 1 && <div className="chat-suggestions">{suggestions.map(text => <button type="button" key={text} disabled={busy} onClick={() => send(text)}>{text} ↗</button>)}</div>}
      <div className="chat-links"><a href="#projects" onClick={close}>Projects ↗</a><a href="https://web-project-theta-gray.vercel.app/" target="_blank" rel="noreferrer">CampusCart ↗</a><a href="https://campussconnect-jadogj3t6-azmatalis-projects.vercel.app" target="_blank" rel="noreferrer">CampusConnect ↗</a><a href="https://github.com/AzmatAli-web" target="_blank" rel="noreferrer">GitHub ↗</a><a href="mailto:azmatali082003@gmail.com">Email ↗</a><button type="button" onClick={clear} disabled={busy}>Clear chat</button></div>
      {error && <p className="chat-error" role="alert">{error}</p>}
      <form className="chat-form" onSubmit={event => { event.preventDefault(); send(question); }}><label className="sr-only" htmlFor="chat-question">Your question</label><input ref={input} id="chat-question" value={question} onChange={event => setQuestion(event.target.value)} maxLength={1000} placeholder="Ask about Azmat…" autoComplete="off"/><button type="submit" disabled={busy || !question.trim()} aria-label="Send message">↑</button></form>
      <p className="chat-disclosure">Messages are sent to Google for AI replies when connected. Don’t share sensitive information. Chat stays in this tab; AI can make mistakes.</p>
    </section>}
    <button ref={trigger} className="chat-trigger" type="button" aria-label={open ? 'Hide chat' : 'Chat with Azmat’s Assistant'} aria-expanded={open} aria-controls="azmat-chat" onClick={() => open ? close() : setOpen(true)}>
      {open ? <FiX aria-hidden="true" /> : <FiMessageCircle aria-hidden="true" />}
      <span>{open ? 'Close' : 'Ask about me'}</span>
    </button>
  </div>;
}
