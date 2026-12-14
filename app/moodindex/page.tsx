"use client";

import React, { useState, useEffect, useRef, FormEvent, memo } from 'react';
import { IconLoader2, IconSend } from '@tabler/icons-react';
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scrollarea";
import { apiClient } from "@/lib/api";

interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
}

const USER_ID = 'user123';
const BOT_ID = 'bot';

const ChatMessage = memo(({ message, isCurrentUser }: { message: Message; isCurrentUser: boolean }) => {
  const senderName = isCurrentUser ? 'You' : 'Ra';
  const avatarFallback = isCurrentUser ? 'YO' : 'RA';

  return (
    <div
      className={cn(
        "flex items-end gap-3",
        isCurrentUser && "justify-end"
      )}
    >
      {!isCurrentUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>{avatarFallback}</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-[80%] flex flex-col rounded-xl p-3",
          isCurrentUser
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-muted text-foreground rounded-bl-none"
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        {message.timestamp && (
          <p className="text-xs mt-1 self-end opacity-70">
            {message.timestamp}
          </p>
        )}
      </div>
      {isCurrentUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>{avatarFallback}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
});
ChatMessage.displayName = 'ChatMessage';

const formatNow = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const MoodIndex = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! How are you feeling today?',
      senderId: BOT_ID,
      timestamp: '',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m, idx) =>
        idx === 0 && !m.timestamp ? { ...m, timestamp: formatNow() } : m
      )
    );
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() === '' || loading) return;
  
    const newMessage: Message = {
      id: Date.now().toString(),
      text: input,
      senderId: USER_ID,
      timestamp: formatNow(),
    };
  
    setMessages((prev) => [...prev, newMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);
  
    try {
      const data = await apiClient.chatMood(currentInput, 'mood_chat_session');
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || "I'm here to listen and support you.",
        senderId: BOT_ID,
        timestamp: formatNow(),
      };
      
      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      console.error('Chat API failed:', error);
      const fallbackResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now, but I want you to know that your feelings matter and support is available.",
        senderId: BOT_ID,
        timestamp: formatNow(),
      };
      setMessages((prev) => [...prev, fallbackResponse]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="w-full flex flex-col rounded-xl shadow-md bg-card border">
        <div className="bg-muted/50 p-4 rounded-t-xl border-b">
          <h1 className="text-lg font-semibold text-center">Mood Chat</h1>
        </div>
        <div className="p-4">
          <ScrollArea className="h-[460px]">
            <div className="flex flex-col space-y-4 pr-3">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} isCurrentUser={msg.senderId === USER_ID} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </div>
        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
            <Input
              aria-label="Mood chat message"
              placeholder="Type your message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              className="flex-1"
            />
            <Button size="icon" type="submit" disabled={loading || input.trim() === ''} aria-label="Send message" className="flex-shrink-0">
              {loading ? <IconLoader2 aria-hidden="true" className="animate-spin motion-reduce:animate-none" /> : <IconSend aria-hidden="true" size={20} />}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default MoodIndex