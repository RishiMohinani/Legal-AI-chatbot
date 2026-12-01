import { useNavigate } from "react-router-dom";
import { Plus, MessageSquare, Trash2, X, LogOut } from "lucide-react";
import { useChats, useDeleteChat } from "../../hooks/useChat";
import { useAuthStore } from "../../store/authStore";

export default function Sidebar({ activeChatId, onSelectChat, onNewChat, isOpen, onClose }) {
  const { data: chats = [], isLoading } = useChats();
  const deleteChat = useDeleteChat();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const handleDelete = (e, chatId) => {
    e.stopPropagation();
    deleteChat.mutate(chatId, {
      onSuccess: () => {
        if (activeChatId === chatId) onNewChat();
      },
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-surface-container-lowest border-r border-white/8 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/8">
          <h2 className="font-headline text-white text-label-md">Legal Ai-chatBot</h2>
          <button onClick={onClose} className="md:hidden text-on-surface-variant hover:text-white" aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={onNewChat}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-colors"
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 space-y-1">
          {isLoading && (
            <p className="text-on-surface-variant text-body-sm px-2 py-4">Loading chats...</p>
          )}
          {!isLoading && chats.length === 0 && (
            <p className="text-on-surface-variant text-body-sm px-2 py-4">No conversations yet</p>
          )}
          {chats.map((chat) => (
            <div
              key={chat._id}
              onClick={() => onSelectChat(chat._id)}
              className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                activeChatId === chat._id ? "bg-white/8" : "hover:bg-white/5"
              }`}
            >
              <MessageSquare size={15} className="shrink-0 text-on-surface-variant" />
              <span className="flex-1 truncate text-body-sm text-on-surface">
                {chat.title || "New Chat"}
              </span>
              <button
                onClick={(e) => handleDelete(e, chat._id)}
                aria-label="Delete chat"
                className="md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 text-on-surface-variant hover:text-error transition-all shrink-0"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-white/8">
          <div className="flex items-center justify-between px-2 py-2">
            <span className="text-body-sm text-on-surface-variant truncate">
              {user?.name || user?.email}
            </span>
            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="text-on-surface-variant hover:text-white transition-colors shrink-0"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}