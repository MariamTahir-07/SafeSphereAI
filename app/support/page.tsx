'use client';

import { HeartHandshake } from 'lucide-react';
import ChatInterface from '@/components/chat-interface';

export default function SupportPage() {
  return (
    <ChatInterface
      title="EMOTIONAL SUPPORT"
      subtitle="A safe space to share your feelings about online experiences. Your AI companion listens with empathy and care."
      icon={HeartHandshake}
      apiEndpoint="/api/support"
      placeholder="Share what's on your mind..."
      suggestions={[
        "I'm feeling anxious about social media pressure",
        'Someone is being mean to me online',
        'I feel overwhelmed by screen time',
        'I want to take a digital break but feel left out',
      ]}
    />
  );
}
