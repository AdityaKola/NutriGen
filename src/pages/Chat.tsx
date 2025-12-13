import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import gsap from 'gsap';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedPrompts = [
  'Suggest a high-protein lunch under 500 calories',
  'What are the healthiest breakfast options?',
  'Help me reduce sugar in my diet',
  'Create a balanced meal plan for weight loss',
];

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI Nutritionist. I can help you with healthy recipes, meal suggestions, calorie tracking, and personalized nutrition advice. What would you like to know today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      '.chat-container',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great question! For a high-protein meal, I'd recommend grilled chicken breast with quinoa and roasted vegetables. This combination provides about 45g of protein and essential nutrients.",
        "Based on your query, I suggest incorporating more leafy greens and lean proteins into your diet. Would you like me to create a specific meal plan?",
        "To reduce sugar intake, try swapping sugary snacks for fresh fruits or nuts. Natural alternatives like stevia can also help satisfy sweet cravings without the calories.",
        "For a balanced breakfast, consider oatmeal with berries and a handful of almonds. This provides complex carbs, antioxidants, and healthy fats to start your day right.",
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-8 min-h-screen">
        <div className="container mx-auto px-4 md:px-8 h-full">
          <div ref={containerRef} className="chat-container max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
                <Bot className="w-4 h-4" />
                AI Nutritionist
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">
                Chat with Your <span className="gradient-text">AI Nutritionist</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Get personalized nutrition advice, meal suggestions, and answers to all your health-related questions.
              </p>
            </div>

            {/* Chat Container */}
            <div className="glass-card rounded-2xl overflow-hidden">
              {/* Messages */}
              <div className="h-[500px] overflow-y-auto p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${
                      message.role === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        message.role === 'user'
                          ? 'bg-secondary'
                          : 'bg-gradient-to-br from-primary to-accent'
                      }`}
                    >
                      {message.role === 'user' ? (
                        <User className="w-5 h-5 text-secondary-foreground" />
                      ) : (
                        <Sparkles className="w-5 h-5 text-primary-foreground" />
                      )}
                    </div>

                    {/* Message */}
                    <div
                      className={`max-w-[70%] p-4 rounded-2xl ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-md'
                          : 'bg-muted text-foreground rounded-tl-md'
                      }`}
                    >
                      <p className="leading-relaxed">{message.content}</p>
                      <span className="text-xs opacity-60 mt-2 block">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="bg-muted p-4 rounded-2xl rounded-tl-md">
                      <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Prompts */}
              {messages.length === 1 && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    Try asking:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedPrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => handlePromptClick(prompt)}
                        className="px-4 py-2 rounded-full text-sm bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 border-t border-border/50">
                <div className="flex gap-3">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about nutrition, recipes, or health advice..."
                    className="flex-1 bg-muted/50 border-border/50 focus:border-primary"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Chat;
