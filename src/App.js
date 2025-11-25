import React, { useEffect, useRef, useState } from "react";
import { createChat } from "@n8n/chat";
import "@n8n/chat/dist/style.css";
import "./App.css";   // fullscreen styles

function App() {
  const containerRef = useRef(null);
  const chatInstance = useRef(null);

  // THEME STATE: dark = true, light = false
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // Avoid duplicate chats on hot reload
    if (chatInstance.current) return;

    chatInstance.current = createChat({
      webhookUrl: "http://localhost:5678/webhook/e3d937b7-05e8-43e0-baee-1ce147c0dcd6/chat",   // <-- replace this

      target: containerRef.current,
      mode: "fullscreen",
      chatInputKey: "chatInput",
      chatSessionKey: "sessionId",
      showWelcomeScreen: false,
      defaultLanguage: "en",

      initialMessages: [
        "Hi there! 👋",
        "Ask me anything about football management.",
      ],

      i18n: {
        en: {
          title: "🤖⚽ Football Management AI",
          subtitle: "The all-in-one assistant for football managers",
          footer: "",
          getStarted: "New Conversation",
          inputPlaceholder: "Type your question..",
        },
      },
    });

    return () => {
      chatInstance.current?.destroy?.();
      chatInstance.current = null;
    };
  }, []);




  

  return <div ref={containerRef} className="n8n-chat-fullscreen" />;
}

export default App;
