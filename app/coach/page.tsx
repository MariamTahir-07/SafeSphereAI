'use client';

import { Compass } from 'lucide-react';
import ChatInterface from '@/components/chat-interface';

export default function CoachPage() {
  return (
    <ChatInterface
      title="AI MEDIA COACH"
      subtitle="Ask about online safety, passwords, privacy settings, phishing, and more. Your AI coach is here to help."
      icon={Compass}
      apiEndpoint="/api/coach"
      placeholder="Ask about online safety..."
      suggestions={[
        'How do I create a strong password?',
        'What is phishing and how do I spot it?',
        'How can I protect my privacy on social media?',
        'What should I do if someone is cyberbullying me?',
      ]}
    />
  );
}
