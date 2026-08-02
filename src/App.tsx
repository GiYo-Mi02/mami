import React, { useState } from 'react';
import { initialConfig, photoGallery, initialMessages } from './data/celebrationData';
import { CelebrationConfig, GuestbookMessage } from './types';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveCake } from './components/InteractiveCake';
import { PhotoGallery } from './components/PhotoGallery';
import { MessagesWall } from './components/MessagesWall';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingHearts } from './components/FloatingHearts';
import { FooterSection } from './components/FooterSection';
import { EditDetailsModal } from './components/EditDetailsModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [config, setConfig] = useState<CelebrationConfig>(initialConfig);
  const [messages, setMessages] = useState<GuestbookMessage[]>(initialMessages);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [sendLoveActive, setSendLoveActive] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Trigger floating heart burst
  const handleSendLove = () => {
    setSendLoveActive(true);
    setTimeout(() => {
      setSendLoveActive(false);
    }, 3500);
  };

  // Add guestbook message
  const handleAddMessage = (newMsg: GuestbookMessage) => {
    setMessages((prev) => [newMsg, ...prev]);
    handleSendLove();
  };

  return (
    <div className="relative min-h-screen bg-[#FDF6ED] text-[#6B2737] font-body selection:bg-[#E8B4B8]/40">
      {/* 1. Loading Screen */}
      {isLoading ? (
        <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Top Sticky Navigation */}
          <Navbar
            config={config}
            onSendLove={handleSendLove}
            isPlayingMusic={isPlayingMusic}
            onToggleMusic={() => setIsPlayingMusic(!isPlayingMusic)}
            onOpenEditModal={() => setIsEditModalOpen(true)}
          />

          {/* 2. Hero Section */}
          <HeroSection config={config} onSendLove={handleSendLove} />

          {/* 3. Interactive Birthday Cake Section */}
          <InteractiveCake config={config} onSendLove={handleSendLove} />

          {/* 4. Photo Gallery & Albums Section */}
          <PhotoGallery photos={photoGallery} />

          {/* 5. Family Messages & Guestbook Wall Section */}
          <MessagesWall messages={messages} onAddMessage={handleAddMessage} />

          {/* 6. Footer Section */}
          <FooterSection config={config} onSendLove={handleSendLove} />

          {/* 7. Floating Music Player Controls */}
          <MusicPlayer
            isPlaying={isPlayingMusic}
            onToggle={() => setIsPlayingMusic(!isPlayingMusic)}
          />

          {/* Floating Hearts Animation Overlay */}
          <FloatingHearts active={sendLoveActive} />

          {/* Customize Details Modal */}
          <EditDetailsModal
            config={config}
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSave={(newConfig) => setConfig(newConfig)}
          />
        </>
      )}
    </div>
  );
}
