import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, KeyRound, ArrowLeft, Moon } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

export default function ChatPage() {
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
        if (messages.length === 0 && apiKey) {
            // Initial greeting
            const intro = `Hello! I'm Luna, your personal sleep coach.\n\nI have received your recent biometric data:\n- Sleep Duration: ${bioData.sleepDuration} hrs\n- HRV: ${bioData.hrv} ms\n- Temperature: ${bioData.temperature}°C\n\nHow can I help you analyze these metrics or improve your sleep tonight?`;
            setMessages([{ role: 'assistant', content: intro }]);
        }
    }, [messages.length, apiKey]);

    const handleSend = async () => {
        if (!input.trim() || !apiKey) return;

        setShowKeyInput(false);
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
                    model: "llama-3.1-8b-instant",
                    messages: [
                        {
                            role: "system",
                            content: `You are Luna, an empathetic, science-backed sleep coach. The user's biometric data is Sleep Duration: ${bioData.sleepDuration} hrs, HRV: ${bioData.hrv} ms, Temperature: ${bioData.temperature}°C. Answer strictly based on circadian science and provide concise, nurturing advice. Do not output markdown code blocks unless necessary.`
                        },
                        ...newMessages
                    ]
                })
            });

            const data = await response.json();
            if (data.error) {
                setMessages(prev => [...prev, { role: "assistant", content: `API Error: ${data.error.message}` }]);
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
        <div className="flex flex-col h-screen bg-gradient-night">
            {/* Header */}
            <header className="px-6 py-4 flex items-center justify-between border-b border-white/10 bg-card/50 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <Link to={`/results?sleep=${bioData.sleepDuration}&hrv=${bioData.hrv}&temp=${bioData.temperature}`} className="p-2 bg-secondary/50 hover:bg-secondary rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-muted-foreground hover:text-white" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                            <Moon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <h1 className="font-display text-lg font-semibold tracking-wide text-foreground">Chat with Luna</h1>
                            <p className="text-xs text-green-400 font-medium flex items-center gap-1.5 opacity-80">
                                <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
                                AI Coach Online
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Chat Area */}
            <main className="flex-1 overflow-y-auto px-4 md:px-0 py-6 max-w-3xl mx-auto w-full space-y-6">
                {showKeyInput && (
                    <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-xl text-sm text-amber-200 shadow-xl mx-4 md:mx-0">
                        <p className="mb-3 flex items-center gap-2 text-base font-medium">
                            <KeyRound className="w-5 h-5" /> API Key Required
                        </p>
                        <p className="mb-4 text-amber-200/80">To run the AI locally, enter your Groq API key (starts with gsk_...).</p>
                        <input
                            type="password"
                            value={apiKey}
                            onChange={e => setApiKey(e.target.value)}
                            placeholder="gsk_..."
                            className="w-full bg-black/50 border border-amber-500/30 rounded-lg px-4 py-3 outline-none focus:border-amber-500 font-mono text-white transition-colors"
                        />
                    </div>
                )}

                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-md ${msg.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-tr-sm'
                            : 'bg-card border border-border/50 text-foreground rounded-tl-sm'
                            }`}
                        >
                            <div className="flex items-center gap-2 mb-2 opacity-80 select-none">
                                {msg.role === 'assistant' ? (
                                    <><Bot className="w-4 h-4 text-primary" /><span className="text-xs font-semibold tracking-wider uppercase">Luna</span></>
                                ) : (
                                    <><User className="w-4 h-4" /><span className="text-xs font-semibold tracking-wider uppercase">You</span></>
                                )}
                            </div>
                            <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-card border border-border/50 rounded-2xl p-4 rounded-tl-sm shadow-md flex items-center gap-2 min-w-[100px]">
                            <div className="w-2.5 h-2.5 rounded-full bg-primary/60 animate-bounce"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-primary/80 animate-bounce delay-75"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce delay-150"></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            {/* Input Area */}
            <footer className="p-4 bg-background border-t border-white/10 w-full z-10">
                <div className="max-w-3xl mx-auto flex gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Ask your sleep coach anything..."
                        className="flex-1 bg-card border border-border/50 rounded-full px-6 py-4 text-base focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary shadow-inner transition-all"
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || (!input.trim() && !apiKey)}
                        className="p-4 bg-primary text-primary-foreground rounded-full disabled:opacity-50 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center"
                    >
                        <Send className="w-5 h-5 ml-1" />
                    </button>
                </div>
            </footer>
        </div>
    );
}
