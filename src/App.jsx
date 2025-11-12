import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SidebarNav from './components/sidebar/SideBar.jsx';
import HomePage from './components/home/HomePage.jsx';
import ShutterScreen from './components/ShutterScreen.jsx';
import mainLogo from './assets/mainPage.png';
import OgHome from './components/home/OgHome.jsx';
import DemoSe from './components/DemoSe.jsx';
gsap.registerPlugin(useGSAP);
import MagicBento from '../src/components/CardDate.jsx';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const contentRef = useRef(null);
  const heroImageRef = useRef(null);

  // Premium GSAP Hero Animations
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Hero image parallax slide in
    tl.from(heroImageRef.current, {
      x: 300,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
    }, 0);

    // Title character animation
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.5)',
    }, 0.3);

    // Subtitle animation
    tl.from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, 0.5);

    // CTA button scale animation
    tl.from(ctaRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    }, 0.7);

    // Content elements slide up
    tl.from(contentRef.current?.querySelectorAll('.feature-item'), {
      y: 60,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
    }, 0.9);

  }, { scope: heroRef });

  return (
    <>
    {/* <ShutterScreen /> */}
    {/* <HomePage /> */}
    {/* <OgHome /> */}
    {/* <DemoSe /> */}

<MagicBento 
  textAutoHide={true}
  enableStars={true}
  enableSpotlight={true}
  enableBorderGlow={true}
  enableTilt={true}
  enableMagnetism={true}
  clickEffect={true}
  spotlightRadius={300}
  particleCount={12}
  glowColor="132, 0, 255"
/>
    </>
  );
}

export default App;
