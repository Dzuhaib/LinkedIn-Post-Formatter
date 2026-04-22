"use client";

import React, { useState, useRef } from "react";
import { toBold, toItalic, toNormal, specialArrows } from "../utils/unicode";

export default function LinkedInFormatter() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleFormat = (formatFn: (text: string) => string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start === end) return;

    const selectedText = text.substring(start, end);
    const formattedText = formatFn(selectedText);

    const newText = text.substring(0, start) + formattedText + text.substring(end);
    setText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + formattedText.length);
    }, 0);
  };

  const handleList = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start === end) return;

    const selectedText = text.substring(start, end);
    const formattedText = selectedText
      .split("\n")
      .map(line => (line.trim() ? `• ${line}` : line))
      .join("\n");

    const newText = text.substring(0, start) + formattedText + text.substring(end);
    setText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + formattedText.length);
    }, 0);
  };

  const insertSymbol = (symbol: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newText = text.substring(0, start) + symbol + text.substring(end);
    setText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + symbol.length, start + symbol.length);
    }, 0);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="formatter-split-container">
      {/* Left Side: Input & Controls */}
      <div className="input-panel">
        <div className="toolbar">
          <div className="toolbar-group">
            <button onClick={() => handleFormat(toBold)} title="Bold"><b>B</b></button>
            <button onClick={() => handleFormat(toItalic)} title="Italic"><i>I</i></button>
            <button onClick={() => handleFormat(toNormal)} title="Normal Text">T</button>
          </div>
          <div className="toolbar-divider" />
          <div className="toolbar-group">
            <button onClick={handleList} title="Bullet List">• List</button>
          </div>
          <div className="toolbar-divider" />
          <div className="toolbar-group symbols-group">
            {specialArrows.map((arrow, i) => (
              <button key={i} onClick={() => insertSymbol(arrow)} className="symbol-btn">{arrow}</button>
            ))}
          </div>
        </div>
        
        <div className="editor-area">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your LinkedIn post here... Select text to apply formatting."
            className="main-textarea"
          />
        </div>

        <div className="actions-area">
          <div className="char-count">{Array.from(text).length} characters</div>
          <button onClick={handleCopy} className={`copy-btn ${copied ? "copied" : ""}`}>
            {copied ? "Copied!" : "Copy for LinkedIn"}
          </button>
        </div>
      </div>

      {/* Right Side: LinkedIn Preview */}
      <div className="preview-panel">
        <div className="preview-label">Live Post Preview</div>
        <div className="linkedin-post-card">
          <div className="post-header">
            <div className="avatar-mock">Z</div>
            <div className="user-info">
              <span className="user-name">Zuhaib Ahmed</span>
              <span className="user-headline">Helping Companies Generate More Leads Through Websites & AI Chatbot Automation | Full Stack Developer | WordPress Expert | Vibe Coding</span>
              <span className="post-time">1h • <span className="globe-icon">🌐</span></span>
            </div>
          </div>
          <div className="post-content">
            {text || <span className="placeholder-text">Your post content will appear here...</span>}
          </div>
          <div className="post-stats">
            <div className="stats-icons">
              <span className="stat-icon blue">👍</span>
              <span className="stat-icon red">❤️</span>
              <span className="stat-count">124</span>
            </div>
            <div className="comment-stats">12 comments • 5 reposts</div>
          </div>
          <div className="post-actions">
            <div className="action-btn">
              <svg viewBox="0 0 24 24" width="24" height="24"><path d="M19.46,11l-3.91-3.91a1.25,1.25,0,0,0-1.77,1.77L15.23,10.3l-5.69.06A4.51,4.51,0,0,0,5,14.86,4.52,4.52,0,0,0,9.54,19.38l.19,0A1.25,1.25,0,0,0,9.75,16.9l-.17,0a2,2,0,0,1-2-2,2,2,0,0,1,2-2l5.72-.06-1.48,1.48a1.25,1.25,0,1,0,1.77,1.77l3.91-3.91A1.25,1.25,0,0,0,19.46,11Z"></path></svg>
              <span>Like</span>
            </div>
            <div className="action-btn">
              <svg viewBox="0 0 24 24" width="24" height="24"><path d="M7 9h10V7H7v2zm11 4H6v2h12v-2zm3-7v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2zm-2 0H5v13h14V6z"></path></svg>
              <span>Comment</span>
            </div>
            <div className="action-btn">
              <svg viewBox="0 0 24 24" width="24" height="24"><path d="M21.7 11.3l-5-5c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4L18.6 11H3c-.6 0-1 .4-1 1s.4 1 1 1h15.6l-3.3 3.3c-.4.4-.4 1 0 1.4.2.2.5.3.7.3s.5-.1.7-.3l5-5c.4-.4.4-1 0-1.4z"></path></svg>
              <span>Repost</span>
            </div>
            <div className="action-btn">
              <svg viewBox="0 0 24 24" width="24" height="24"><path d="M21 3L3 10.5l7.5 3L21 3z"></path><path d="M10.5 13.5L14.5 21 21 3 10.5 13.5z"></path></svg>
              <span>Send</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
