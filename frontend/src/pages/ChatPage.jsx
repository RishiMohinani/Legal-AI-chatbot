import { useState, useRef, useEffect, useMemo } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/chat/Sidebar";
import MessageBubble from "../components/chat/MessageBubble";
import TypingIndicator from "../components/chat/TypingIndicator";
import ChatInput from "../components/chat/ChatInput";
import EmptyState from "../components/chat/EmptyState";
import { useChat, useSendMessage } from "../hooks/useChat";

export default function ChatPage() {
  const [activeChatId, setActiveChatId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const scrollRef = useRef(null);

  const { data: activeChat } = useChat(activeChatId);
  const sendMessage = useSendMessage();
  const { isPending, isError, error, variables } = sendMessage;

  // Show the user's message right away, and keep it visible if sending failed
  const messages = useMemo(() => {
    const saved = activeChatId ? activeChat?.messages || [] : [];
    return isPending || isError ? [...saved, { role: "user", content: variables.content }] : saved;
  }, [activeChatId, activeChat, isPending, isError, variables]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  const handleSend = (content) => {
    sendMessage.mutate(
      { content, chatId: activeChatId },
      { onSuccess: (data) => setActiveChatId(data.chatId) }
    );
  };

  const openChat = (chatId) => {
    sendMessage.reset();
    setActiveChatId(chatId);
    setSidebarOpen(false);
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      <Sidebar
        activeChatId={activeChatId}
        onSelectChat={openChat}
        onNewChat={() => openChat(null)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex items-center p-4 border-b border-white/8">
          <button onClick={() => setSidebarOpen(true)} className="text-white" aria-label="Open sidebar">
            <Menu size={22} />
          </button>
          <h1 className="font-headline text-white text-label-md ml-3">Legal Ai-chatBot</h1>
        </header>

        {messages.length === 0 ? (
          <EmptyState onSelectPrompt={handleSend} />
        ) : (
          <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
            <div className="max-w-3xl mx-auto">
              {messages.map((msg, i) => (
                <MessageBubble key={i} role={msg.role} content={msg.content} />
              ))}
              {isPending && <TypingIndicator />}
              {isError && (
                <p role="alert" className="text-error text-sm text-right mb-4">
                  {error.response?.data?.message || "Message failed to send. Please try again."}
                </p>
              )}
              <div ref={scrollRef} />
            </div>
          </div>
        )}

        <div className="p-4 md:p-6 max-w-3xl w-full mx-auto">
          <ChatInput onSend={handleSend} disabled={isPending} />
        </div>
      </div>
    </div>
  );
}
