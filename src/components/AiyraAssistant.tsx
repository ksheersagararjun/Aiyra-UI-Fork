import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles,
  MapPin,
  ArrowRight,
  Lightbulb,
  TrendingUp,
  Home,
  Users,
  DollarSign,
  ClipboardList,
  BarChart3,
  Settings
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  navigationSteps?: NavigationStep[];
  quickReplies?: string[];
}

interface NavigationStep {
  icon: any;
  label: string;
  action: () => void;
  completed?: boolean;
}

interface AiyraAssistantProps {
  hotelData?: any;
}

const AiyraAssistant: React.FC<AiyraAssistantProps> = ({ hotelData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const quickStartQuestions = [
    "How to check last month's sales?",
    "How do I check in a guest?",
    "Show me today's occupancy",
    "How to change room rates?"
  ];

  // Initialize welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        type: 'assistant',
        content: `👋 Hi! I'm Aiyra, your intelligent assistant.\n\nI can guide you step-by-step through any task. Try asking me something!`,
        timestamp: new Date(),
        quickReplies: quickStartQuestions.slice(0, 2)
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Create navigation steps for specific queries
  const createNavigationSteps = (query: string): NavigationStep[] | null => {
    const lowerQuery = query.toLowerCase();

    // Sales/Revenue reports
    if (lowerQuery.includes('sales') || lowerQuery.includes('revenue') || lowerQuery.includes('last month')) {
      return [
        {
          icon: BarChart3,
          label: 'Go to Reports module',
          action: () => {
            navigate('/reports');
            setCurrentStepIndex(0);
          }
        },
        {
          icon: ClipboardList,
          label: 'Select "Monthly Reports" in Report Type dropdown',
          action: () => {
            setCurrentStepIndex(1);
          }
        },
        {
          icon: TrendingUp,
          label: 'View your monthly sales data',
          action: () => {
            setCurrentStepIndex(2);
          }
        }
      ];
    }

    // Check-in process
    if (lowerQuery.includes('check') && lowerQuery.includes('in')) {
      return [
        {
          icon: Home,
          label: 'Go to Front Desk module',
          action: () => {
            navigate('/front-desk');
            setCurrentStepIndex(0);
          }
        },
        {
          icon: Users,
          label: 'Click "New Check-in" button',
          action: () => {
            setCurrentStepIndex(1);
          }
        },
        {
          icon: ClipboardList,
          label: 'Fill in guest details and select room',
          action: () => {
            setCurrentStepIndex(2);
          }
        }
      ];
    }

    // Rate management
    if (lowerQuery.includes('rate') || lowerQuery.includes('price') || lowerQuery.includes('pricing')) {
      return [
        {
          icon: DollarSign,
          label: 'Go to Rates module',
          action: () => {
            navigate('/rates');
            setCurrentStepIndex(0);
          }
        },
        {
          icon: ClipboardList,
          label: 'Select the rate type you want to modify',
          action: () => {
            setCurrentStepIndex(1);
          }
        },
        {
          icon: Settings,
          label: 'Update rates and save changes',
          action: () => {
            setCurrentStepIndex(2);
          }
        }
      ];
    }

    // Reports access
    if (lowerQuery.includes('report') || lowerQuery.includes('analytics')) {
      return [
        {
          icon: BarChart3,
          label: 'Navigate to Reports module',
          action: () => {
            navigate('/reports');
            setCurrentStepIndex(0);
          }
        },
        {
          icon: ClipboardList,
          label: 'Choose your report type from the dropdown',
          action: () => {
            setCurrentStepIndex(1);
          }
        }
      ];
    }

    // Dashboard/Occupancy
    if (lowerQuery.includes('occupancy') || lowerQuery.includes('dashboard') || lowerQuery.includes('today')) {
      return [
        {
          icon: Home,
          label: 'Go to Dashboard',
          action: () => {
            navigate('/dashboard');
            setCurrentStepIndex(0);
          }
        },
        {
          icon: BarChart3,
          label: 'View real-time occupancy and stats',
          action: () => {
            setCurrentStepIndex(1);
          }
        }
      ];
    }

    return null;
  };

  const findBestAnswer = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    
    // Greetings
    if (/hello|hi|hey|good morning|good afternoon/.test(lowerQuestion)) {
      return `Hello! 👋 I'm here to help you manage ${hotelData?.name || 'Bluebird Inn'}. What would you like to do today?`;
    }

    // Thank you
    if (/thank you|thanks/.test(lowerQuestion)) {
      return `You're welcome! Feel free to ask me anything else. I'm here to make your work easier! 😊`;
    }

    // Sales/Revenue
    if (lowerQuestion.includes('sales') || lowerQuestion.includes('revenue') || lowerQuestion.includes('last month')) {
      return `I'll guide you to check last month's sales. Follow the steps below:`;
    }

    // Check-in
    if (lowerQuestion.includes('check') && lowerQuestion.includes('in')) {
      return `Let me guide you through the check-in process:`;
    }

    // Rates
    if (lowerQuestion.includes('rate') || lowerQuestion.includes('price')) {
      return `I'll show you how to manage room rates:`;
    }

    // Reports
    if (lowerQuestion.includes('report')) {
      return `Let me help you access the reports:`;
    }

    // Occupancy/Dashboard
    if (lowerQuestion.includes('occupancy') || lowerQuestion.includes('today') || lowerQuestion.includes('dashboard')) {
      return `I'll take you to see today's occupancy and stats:`;
    }

    // Housekeeping
    if (lowerQuestion.includes('housekeeping') || lowerQuestion.includes('room status') || lowerQuestion.includes('clean')) {
      return `For housekeeping and room status:\n\n1. Go to the Housekeeping module from the top navigation\n2. You'll see all rooms with their current status\n3. Click on any room to update its status\n\nWould you like me to navigate you there?`;
    }

    // Default helpful response
    return `I can help you with:\n\n📊 **Reports & Analytics** - View sales, occupancy, revenue\n🏨 **Front Desk** - Check-in/out guests\n💰 **Rates** - Manage room pricing\n🧹 **Housekeeping** - Room status\n\nWhat would you like help with?`;
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setCurrentStepIndex(-1);
    
    // Simulate AI processing
    setTimeout(() => {
      const response = findBestAnswer(content);
      const navigationSteps = createNavigationSteps(content);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date(),
        navigationSteps: navigationSteps || undefined,
        quickReplies: navigationSteps ? undefined : quickStartQuestions.slice(0, 2)
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Assistant Icon Button */}
      <div className="relative">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="relative hover:shadow-soft transition-all"
          style={{
            borderColor: 'rgba(255,255,255,0.2)',
            color: 'var(--primary-foreground)',
            backgroundColor: isOpen ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'
          }}
        >
          <Bot className="h-4 w-4" />
          {/* Notification dot */}
          <span
            className="absolute -top-1 -right-1 h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--gold-primary)' }}
          />
        </Button>

        {/* Chat Popover */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Chat Card */}
            <Card
              className="absolute right-0 top-12 z-50 shadow-floating border-0 w-[450px]"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                maxHeight: 'calc(100vh - 100px)'
              }}
            >
              {/* Header */}
              <CardHeader
                className="flex flex-row items-center justify-between py-3 px-4 border-b"
                style={{
                  backgroundColor: 'var(--aiyra-blue)',
                  borderColor: 'var(--border)'
                }}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center animate-pulse"
                    style={{ backgroundColor: 'var(--gold-primary)' }}
                  >
                    <Bot className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">Aiyra Assistant</h3>
                    <p className="text-xs text-white/80">AI-Powered Guide</p>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0 hover:bg-white/20 text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>

              <CardContent className="p-0">
                {/* Messages Area */}
                <ScrollArea className="h-[400px] p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="space-y-3">
                        <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className="flex items-start space-x-2 max-w-[85%]">
                            {message.type === 'assistant' && (
                              <div
                                className="h-6 w-6 rounded-full flex items-center justify-center mt-1 flex-shrink-0"
                                style={{ backgroundColor: 'var(--aiyra-blue)' }}
                              >
                                <Bot className="h-3 w-3 text-white" />
                              </div>
                            )}

                            <div className="space-y-1 flex-1">
                              <div
                                className={`px-3 py-2 rounded-lg text-sm leading-relaxed whitespace-pre-wrap ${
                                  message.type === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm'
                                }`}
                                style={{
                                  backgroundColor: message.type === 'user'
                                    ? 'var(--aiyra-blue)'
                                    : 'var(--surface-secondary)',
                                  color: message.type === 'user'
                                    ? 'white'
                                    : 'var(--foreground)',
                                  border: message.type === 'assistant' ? '1px solid var(--border)' : 'none'
                                }}
                              >
                                {message.content}
                              </div>

                              <span className="text-xs pl-1" style={{ color: 'var(--muted-foreground)' }}>
                                {formatTime(message.timestamp)}
                              </span>

                              {/* Quick Replies */}
                              {message.quickReplies && (
                                <div className="flex flex-wrap gap-2 pt-1">
                                  {message.quickReplies.map((reply, index) => (
                                    <Button
                                      key={index}
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleQuickReply(reply)}
                                      className="text-xs h-7 rounded-full hover:shadow-sm transition-all"
                                      style={{
                                        borderColor: 'var(--aiyra-blue)',
                                        color: 'var(--aiyra-blue)'
                                      }}
                                    >
                                      {reply}
                                    </Button>
                                  ))}
                                </div>
                              )}
                            </div>

                            {message.type === 'user' && (
                              <div
                                className="h-6 w-6 rounded-full flex items-center justify-center mt-1 flex-shrink-0"
                                style={{ backgroundColor: 'var(--muted)' }}
                              >
                                <User className="h-3 w-3" style={{ color: 'var(--muted-foreground)' }} />
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Navigation Steps */}
                        {message.navigationSteps && (
                          <div className="pl-8 pr-4">
                            <div
                              className="rounded-lg p-3 space-y-2"
                              style={{
                                backgroundColor: 'var(--accent-light)',
                                border: '1px solid var(--gold-primary)'
                              }}
                            >
                              <div className="flex items-center space-x-2 mb-1">
                                <MapPin className="h-3 w-3" style={{ color: 'var(--gold-primary)' }} />
                                <span className="text-xs font-semibold" style={{ color: 'var(--gold-primary)' }}>
                                  Step-by-Step Guide
                                </span>
                              </div>
                              {message.navigationSteps.map((step, index) => {
                                const Icon = step.icon;
                                const isCompleted = currentStepIndex > index;
                                const isCurrent = currentStepIndex === index;

                                return (
                                  <div
                                    key={index}
                                    className="flex items-center space-x-2 group"
                                  >
                                    <div
                                      className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                                        isCurrent ? 'ring-2 ring-offset-1' : ''
                                      }`}
                                      style={{
                                        backgroundColor: isCompleted
                                          ? 'var(--success)'
                                          : isCurrent
                                          ? 'var(--aiyra-blue)'
                                          : 'var(--muted)'
                                      }}
                                    >
                                      <Icon
                                        className="h-3 w-3"
                                        style={{
                                          color: isCompleted || isCurrent ? 'white' : 'var(--muted-foreground)'
                                        }}
                                      />
                                    </div>
                                    <Button
                                      variant="ghost"
                                      onClick={step.action}
                                      className="flex-1 justify-between text-left h-auto py-1.5 px-2 hover:bg-white/50 text-xs"
                                      disabled={isCompleted}
                                    >
                                      <span
                                        className="font-medium"
                                        style={{
                                          color: isCompleted
                                            ? 'var(--muted-foreground)'
                                            : 'var(--foreground)',
                                          textDecoration: isCompleted ? 'line-through' : 'none'
                                        }}
                                      >
                                        {index + 1}. {step.label}
                                      </span>
                                      {!isCompleted && (
                                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                      )}
                                    </Button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex items-start space-x-2">
                        <div
                          className="h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: 'var(--aiyra-blue)' }}
                        >
                          <Bot className="h-3 w-3 text-white" />
                        </div>
                        <div
                          className="px-3 py-2 rounded-lg rounded-bl-sm"
                          style={{
                            backgroundColor: 'var(--surface-secondary)',
                            border: '1px solid var(--border)'
                          }}
                        >
                          <div className="flex space-x-1">
                            {[0, 150, 300].map((delay, i) => (
                              <div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full animate-bounce"
                                style={{
                                  backgroundColor: 'var(--muted-foreground)',
                                  animationDelay: `${delay}ms`
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Quick Actions */}
                <div className="px-4 py-2 border-t border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-secondary)' }}>
                  <div className="flex items-center space-x-1 mb-2">
                    <Sparkles className="h-3 w-3" style={{ color: 'var(--gold-primary)' }} />
                    <span className="text-xs font-semibold" style={{ color: 'var(--gold-primary)' }}>
                      Quick Actions
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {quickStartQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickReply(question)}
                        className="text-xs h-6 rounded-full hover:shadow-sm transition-all"
                        style={{
                          borderColor: 'var(--border)',
                          fontSize: '11px'
                        }}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-3" style={{ backgroundColor: 'var(--card)' }}>
                  <div className="flex space-x-2">
                    <Input
                      ref={inputRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask me anything..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage(inputValue);
                        }
                      }}
                      className="flex-1 h-9 text-sm"
                      style={{
                        backgroundColor: 'var(--input-background)',
                        borderColor: 'var(--border)'
                      }}
                      disabled={isTyping}
                    />
                    <Button
                      onClick={() => handleSendMessage(inputValue)}
                      disabled={!inputValue.trim() || isTyping}
                      className="h-9 px-3"
                      style={{
                        backgroundColor: 'var(--aiyra-blue)',
                        color: 'white'
                      }}
                    >
                      <Send className="h-3 w-3" />
                    </Button>
                  </div>
                  <p className="text-xs mt-2" style={{ color: 'var(--muted-foreground)' }}>
                    💡 Try: "How to check last month's sales?"
                  </p>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </>
  );
};

export default AiyraAssistant;
