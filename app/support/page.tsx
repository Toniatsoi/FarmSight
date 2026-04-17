'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  MessageSquare,
  Search,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Send,
  HelpCircle,
  Book,
  Users,
  Leaf,
  X,
  Bot,
  User,
  Loader2,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';

const consultations = [
  {
    id: 1,
    farmerName: 'Edrean Supremo',
    subject: 'Pest Control Advice',
    message: 'What pesticides are recommended for rice armyworm?',
    expert: 'Dr. Jehu Mamac',
    status: 'Responded',
    date: '2024-03-20',
    responseTime: '2 hours',
  },
  {
    id: 2,
    farmerName: 'Jehu Mamac',
    subject: 'Soil Fertility Issue',
    message: 'Soil pH seems low, what amendments should I use?',
    expert: 'Agr. Luis Santos',
    status: 'In Progress',
    date: '2024-03-25',
    responseTime: 'Awaiting response',
  },
  {
    id: 3,
    farmerName: 'Leonard Anthony Quijada',
    subject: 'Harvesting Schedule',
    message: 'When is the optimal time to harvest coconut?',
    expert: 'Dr. Jehu Mamac',
    status: 'Responded',
    date: '2024-03-18',
    responseTime: '4 hours',
  },
];

const faqs = [
  {
    question: 'How do I submit my first crop report?',
    answer: 'Click on "New Report" in the Reports section. Fill in your farm details, crop type, planting date, and estimated yield. Our system will validate the data within 24-48 hours.',
  },
  {
    question: 'What data do I need to provide?',
    answer: 'You need to provide: farm location, crop type, planting date, farm size (hectares), current crop stage, weather conditions, and estimated yield. More detailed data helps improve predictions.',
  },
  {
    question: 'How long does it take to get a response from experts?',
    answer: 'Most consultations are answered within 24 hours. During peak season, response time may be 2-3 days. Critical alerts are prioritized for faster response.',
  },
  {
    question: 'Can I access the platform without internet?',
    answer: 'Yes! FarmSight supports offline mode. You can enter data offline, and it will automatically sync when you regain connectivity.',
  },
  {
    question: 'How accurate are the yield predictions?',
    answer: 'Our AI model has an accuracy rate of 87-92% based on historical data. Accuracy improves as more data is collected and weather patterns are accounted for.',
  },
  {
    question: 'Is my farm data secure and private?',
    answer: 'Yes, all data is encrypted and stored securely. Only you and assigned DA experts can view your data. We never share individual farm data without permission.',
  },
];

function AskAIModal({ onClose }: { onClose: () => void }) {
  const { messages, input, setInput, handleSubmit, isLoading } = useChat({
    api: '/api/agriculture-ai',
  });
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg flex flex-col" style={{ height: '600px' }}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-primary rounded-t-xl">
          <div className="flex items-center gap-2 text-primary-foreground">
            <Bot className="h-5 w-5" />
            <span className="font-semibold">Agriculture AI Advisor</span>
          </div>
          <button onClick={onClose} className="text-primary-foreground/80 hover:text-primary-foreground transition">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-primary/40 mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-1">Ask me anything about farming!</p>
              <p className="text-sm text-muted-foreground">I can help with crop cultivation, pest management, soil health, irrigation, weather planning, and government programs.</p>
              <div className="mt-4 grid grid-cols-1 gap-2">
                {[
                  'How do I treat rice blast disease?',
                  'What fertilizer is best for corn?',
                  'When should I plant during El Niño?',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="text-xs text-left bg-muted/60 hover:bg-muted text-muted-foreground px-3 py-2 rounded-lg transition"
                  >
                    💬 {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              )}
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-tr-sm'
                  : 'bg-muted text-foreground rounded-tl-sm'
              }`}>
                {msg.parts
                  ? msg.parts.filter((p) => p.type === 'text').map((p, i) => (
                      <span key={i}>{(p as { type: 'text'; text: string }).text}</span>
                    ))
                  : msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="h-7 w-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-2.5 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about farming..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function SupportPage() {
  const [searchFaq, setSearchFaq] = useState('');
  const [activeTab, setActiveTab] = useState('consultations');
  const [showAIModal, setShowAIModal] = useState(false);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchFaq.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchFaq.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-background">
      {showAIModal && <AskAIModal onClose={() => setShowAIModal(false)} />}

      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">FarmSight</h1>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Dashboard</a>
              <a href="/reports" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Reports</a>
              <a href="/insights" className="text-sm font-medium text-muted-foreground hover:text-primary transition">Insights</a>
              <a href="/support" className="text-sm font-medium text-primary font-semibold border-b-2 border-primary pb-1">Support</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 to-transparent px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-foreground mb-2">Support & Resources</h2>
          <p className="text-muted-foreground max-w-2xl">Get help from experts and access farming resources</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="border-b border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-4">
            {/* Ask an Expert — opens AI modal */}
            <Card
              onClick={() => setShowAIModal(true)}
              className="border border-border bg-card p-6 hover:shadow-md hover:border-primary/40 transition cursor-pointer group"
            >
              <MessageSquare className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-1">Ask an Expert</h3>
              <p className="text-xs text-muted-foreground">Get advice from DA specialists</p>
            </Card>

            <Card className="border border-border bg-card p-6 hover:shadow-md transition cursor-pointer">
              <Phone className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Call Support</h3>
              <p className="text-xs text-muted-foreground">Speak with our team</p>
            </Card>

            <Card className="border border-border bg-card p-6 hover:shadow-md transition cursor-pointer">
              <Book className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-1">View Guides</h3>
              <p className="text-xs text-muted-foreground">Access farming resources</p>
            </Card>

            <Card className="border border-border bg-card p-6 hover:shadow-md transition cursor-pointer">
              <Users className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Join Community</h3>
              <p className="text-xs text-muted-foreground">Connect with other farmers</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            {['consultations', 'faq', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-4 font-medium border-b-2 transition capitalize ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'faq' ? 'FAQ' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Consultations Tab */}
          {activeTab === 'consultations' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-foreground">Your Consultations</h3>
                <Button onClick={() => setShowAIModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Ask AI Advisor
                </Button>
              </div>
              <div className="space-y-4">
                {consultations.map((c) => (
                  <Card key={c.id} className="border border-border bg-card p-6 hover:shadow-md transition cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-foreground">{c.subject}</h4>
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${c.status === 'Responded' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {c.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{c.message}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>From: {c.farmerName}</span>
                          <span>Expert: {c.expert}</span>
                          <span>Response: {c.responseTime}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="space-y-6">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search FAQs..." value={searchFaq} onChange={(e) => setSearchFaq(e.target.value)} className="pl-10" />
              </div>
              <div className="space-y-4">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq, idx) => (
                    <Card key={idx} className="border border-border bg-card p-6 hover:bg-secondary/30 transition cursor-pointer">
                      <details className="cursor-pointer group">
                        <summary className="flex items-start justify-between font-semibold text-foreground list-none">
                          <span className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            {faq.question}
                          </span>
                          <ChevronRight className="h-5 w-5 text-muted-foreground group-open:rotate-90 transition" />
                        </summary>
                        <p className="text-sm text-muted-foreground mt-4 ml-8">{faq.answer}</p>
                      </details>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No FAQs found matching your search</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="space-y-6">
                <Card className="border border-border bg-card p-6">
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Call Us</h4>
                      <p className="text-sm text-muted-foreground">1-800-AGRO-PH</p>
                      <p className="text-xs text-muted-foreground">Mon-Sun, 6AM - 8PM</p>
                    </div>
                  </div>
                </Card>
                <Card className="border border-border bg-card p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                      <p className="text-sm text-muted-foreground">support@farmsight.ph</p>
                      <p className="text-xs text-muted-foreground">Response within 24 hours</p>
                    </div>
                  </div>
                </Card>
                <Card className="border border-border bg-card p-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Visit Us</h4>
                      <p className="text-sm text-muted-foreground">DA Building<br />Quezon City, Philippines</p>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="lg:col-span-2">
                <Card className="border border-border bg-card p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-6">Send us a Message</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                      <Input placeholder="Juan dela Cruz" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <Input type="email" placeholder="juan@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                      <Input placeholder="How can we help?" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                      <textarea placeholder="Tell us more about your question or issue..." rows={5} className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8 mt-12">
        <div className="mx-auto max-w-7xl text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FarmSight. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
