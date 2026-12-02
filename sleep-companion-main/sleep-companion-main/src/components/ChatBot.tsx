import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, KeyRound } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // API Key management (allow override)
    const [apiKey, setApiKey] = useState(import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_API_KEY || "");
    const [showKeyInput, setShowKeyInput] = useState(!apiKey);

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const bioData = {
        sleepDuration: searchParams.get('sleep') || "7.5",
        hrv: searchParams.get('hrv') || "60",
        temperature: searchParams.get('temp') || "36.5",
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        if (isOpen && messages.length === 0 && apiKey) {
            // Initial greeting
            const intro = `Hello! I'm Luna. I see your recent biometric data:\n- Sleep Duration: ${bioData.sleepDuration} hrs\n- HRV: ${bioData.hrv} ms\n- Temperature: ${bioData.temperature}°C\nHow can I help you analyze these metrics today?`;
            setMessages([{ role: 'assistant', content: intro }]);
        }
    }, [isOpen, messages.length, apiKey]);

    const handleSend = async () => {
        if (!input.trim() || !apiKey) return;

        setShowKeyInput(false); // Hide key input once they start chatting
        const userMessage = input.trim();
        setInput("");

        const newMessages = [...messages, { role: "user" as const, content: userMessage }];
        setMessages(newMessages);
        setIsLoading(true);

        try {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.1-8b-instant", // Using an open model via Groq
                    messages: [
                        {
                            role: "system",
                            content: `You are Luna, an empathetic, science-backed sleep coach. The user's biometric data is Sleep Duration: ${bioData.sleepDuration} hrs, HRV: ${bioData.hrv} ms, Temperature: ${bioData.temperature}°C. Answer strictly based on circadian science and provide concise, nurturing advice.`
                        },
                        ...newMessages
                    ]
                })
            });

            const data = await response.json();
            if (data.error) {
                setMessages(prev => [...prev, { role: "assistant", content: `Error: ${data.error.message}` }]);
            } else {
                const reply = data.choices[0].message.content;
                setMessages(prev => [...prev, { role: "assistant", content: reply }]);
            }
        } catch (error: any) {
            setMessages(prev => [...prev, { role: "assistant", content: `Network Error: Could not connect to the AI model. Make sure your API key is valid.` }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 rounded-full bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 transition-all ${isOpen ? 'scale-0' : 'scale-100'}`}
            >
                <MessageCircle className="w-6 h-6" />
            </button>

            {isOpen && (
                <div className="fixed bottom-6 right-6 w-80 md:w-96 h-[500px] bg-card border border-border rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10">
                    <div className="p-4 bg-background border-b border-border flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                <Bot className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm">Luna AI</h3>
                                <p className="text-xs text-green-400 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span> Online
                                </p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
                        {showKeyInput && (
                            <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg text-sm text-amber-200">
                                <p className="mb-2 flex items-center gap-1"><KeyRound className="w-4 h-4" /> Requires Groq API Key</p>
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={e => setApiKey(e.target.value)}
                                    placeholder="gsk_..."
                                    className="w-full bg-background border border-border rounded px-2 py-1 outline-none focus:border-amber-500"
                                />
                            </div>
                        )}
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border border-border'}`}>
                                    {msg.role === 'assistant' && <Bot className="w-4 h-4 mb-1 text-primary" />}
                                    {msg.role === 'user' && <User className="w-4 h-4 mb-1 opacity-70" />}
                                    <div className="whitespace-pre-wrap">{msg.content}</div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-card border border-border rounded-lg p-3 text-sm flex gap-1 items-center">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-75"></div>
                                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-150"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-3 bg-background border-t border-border flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            placeholder="Ask Luna about your data..."
                            className="flex-1 bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || (!input.trim() && !apiKey)}
                            className="p-2 bg-primary text-primary-foreground rounded-lg disabled:opacity-50"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
