import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import SidebarNav from './sidebar/SideBar.jsx';
import mainLogo from '../assets/mainPage.png';
import LightRays from '../components/home/HomeBg.jsx';

export default function MorganTecnicaLoader() {
  const [showText, setShowText] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);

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


  useEffect(() => {
    // Logo stroke animation with WHITE
    const paths = logoRef.current.querySelectorAll(".logo-path");

    paths.forEach((path, index) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.stroke = "#ffffff";

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2.5,
        delay: index * 0.3,
        ease: "power2.inOut",
      });
    });

    // Fill color animation
    gsap.to(paths, {
      fill: "#ed1a3b",
      duration: 0.8,
      delay: 2.5,
      ease: "back.out",
    });

    // Change stroke to WHITE after drawing complete
    gsap.to(paths, {
      stroke: "#ffffff",
      duration: 0.5,
      delay: 3.3,
    });

    // Show text
    const timer1 = setTimeout(() => {
      setShowText(true);
    }, 3200);

    // Wait 1 second AFTER animation completes, THEN open shutter
    // Total animation time: ~4.5s, + 1 second = 5.5s
    const timer2 = setTimeout(() => {
      gsap.to(overlayRef.current, {
        top: "-100%",
        duration: 1.2,
        ease: "expo.inOut",
        onComplete: () => {
          setShowContent(true);
        },
      });
    }, 6500); // 4.5s animation + 1s pause = 5.5s 5500 12500

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    if (showText && textRef.current) {
      const letters = textRef.current.querySelectorAll(".letter");

      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: 30,
          rotationX: -90,
          scale: 0.5,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out",
        }
      );

      gsap.to(letters, {
        textShadow: "0 0 20px rgba(255, 255, 255, 0.8)",
        duration: 1.5,
        delay: 0.5,
        ease: "power1.inOut",
      });
    }
  }, [showText]);

  return (
    <div style={{ position: "relative", overflow: "hidden", width: "100vw" }}>
      {/* SHUTTER OVERLAY - CONTAINS ALL ANIMATIONS */}

      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "linear-gradient(135deg, #ed1a3b 50%, #c41428 50%)",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "60px",
          overflow: "hidden",
          margin: 0,
          padding: 0,
        }}
      >
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&display=swap');

          body {
            width: 100vw;
            height: 100vh;
            overflow: hidden;
          }

          .logo-container {
            perspective: 1200px;
          }

          .logo-path {
            fill: none;
            stroke: #ffffff;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
          }

          .text-wrapper {
            font-family: 'Montserrat', Arial, sans-serif;
            color: #ed1a3b;
            font-weight: 700;
            font-size: 72px;
            letter-spacing: 3px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            flex-wrap: wrap;
            perspective: 1000px;
          }

          .letter {
            display: inline-block;
            text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
          }

          .letter:hover {
            transform: scale(1.1) rotateY(10deg);
            filter: brightness(1.2);
          }

          .text-wrapper sup {
            font-size: 40px;
            font-weight: 400;
            vertical-align: super;
            margin-left: 8px;
          }

          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotateX(0deg);
            }
            50% { 
              transform: translateY(-15px) rotateX(5deg);
            }
          }

          .logo-svg {
            animation: float 5s ease-in-out infinite;
            filter: drop-shadow(0 12px 30px rgba(0, 0, 0, 0.3));
          }

          /* MAIN CONTENT */
          .main-content {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease 0.5s;
          }

          .main-content.show {
            opacity: 1;
            pointer-events: auto;
          }

          .main-content h1 {
            font-family: 'Montserrat', Arial, sans-serif;
            font-size: 64px;
            color: #ed1a3b;
            text-align: center;
            animation: slideUp 0.8s ease;
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (max-width: 768px) {
            .text-wrapper {
              font-size: 48px;
              letter-spacing: 2px;
            }
            
            .text-wrapper sup {
              font-size: 28px;
            }

            .logo-svg {
              width: 250px;
              height: 150px;
            }

            .main-content h1 {
              font-size: 40px;
            }
          }
        `}</style>

        {/* Logo SVG - INSIDE SHUTTER */}
        <div className="logo-container">
          <svg
            ref={logoRef}
            viewBox="0 0 296.76 177.57"
            width="380"
            height="240"
            className="logo-svg"
          >
            <path
              className="logo-path"
              d="M290.73,223.87,134.69,265l55.91,15.83L294.89,242,225,290.68l47.28,13.41,100.84-43.22-63.9,53.67,66.4,18.93,50.68-78.85a28,28,0,0,0,3.26-5.75l-.13.18c-2.44,3.81-5.73,6-9,5.52l-.1,0h0l-49.08-11.62-59.83,19.79,28.95-27.1Zm130.64-2L296.5,195.61l-.8-.07c-4-.06-8.35,5-9.44,12.11a22.32,22.32,0,0,0-.27,3.4c0,6.09,2.72,10.75,6.28,11.26h.06l123.49,29.06c-1.87-2.59-2.95-6.5-2.92-11,0,0,0,0,0,0s0-.17,0-.26c0-.55,0-1.11.07-1.68s.09-.87.15-1.31.05-.57.1-.87l0-.15h0v0c.13-.76.28-1.5.46-2.23l.09-.35c1.42-5.47,4.29-9.76,7.57-11.58"
              transform="translate(-134.69 -195.54)"
            />
            <path
              className="logo-path"
              d="M426.34,238.29c-.47,3-2.23,5.29-3.93,5s-2.69-2.94-2.22-6,2.24-5.28,3.94-5,2.69,2.94,2.21,6m-.85-14.64c-4.35-.68-8.86,5.11-10.08,12.94s1.31,14.72,5.66,15.4,8.86-5.12,10.08-12.94-1.31-14.72-5.66-15.4"
              transform="translate(-134.69 -195.54)"
            />
          </svg>
        </div>

        {/* Text - INSIDE SHUTTER */}
        {showText && (
          <div ref={textRef} className="text-wrapper">
            <span className="letter">M</span>
            <span className="letter">o</span>
            <span className="letter">r</span>
            <span className="letter">g</span>
            <span className="letter">a</span>
            <span className="letter">n</span>
            <span className="letter" style={{ marginRight: "8px" }}></span>
            <span className="letter">T</span>
            <span className="letter">e</span>
            <span className="letter">c</span>
            <span className="letter">n</span>
            <span className="letter">i</span>
            <span className="letter">c</span>
            <span className="letter">a</span>
            <sup className="letter">®</sup>
          </div>
        )}
      </div>

      <div style={{ width: '100%', height: '600px', position: 'relative', background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
        {/* MAIN CONTENT - Shows after shutter opens */}
        <div className={`main-content ${showContent ? "show" : ""}`}>
          {/* <h1>Welcome to MorganTecnica</h1> */}


          {/* Main Content */}

          <SidebarNav isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

          <main
            ref={heroRef}
            style={{
              padding: '0 10px',
              minHeight: '100vh',
              // display: 'flex',
              // alignItems: 'center',
              // justifyContent: 'space-between',
              // position: 'relative',
              // overflow: 'hidden',
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              overflow: 'hidden',
              zIndex: 1,
              // background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)'
            }}
          >
            {/* Left Content */}
            <div
              style={{
                flex: 1,
                zIndex: 10,
                maxWidth: '600px',
              }}
            >
              {/* Logo/Brand */}
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.6)',
                  marginBottom: '30px',
                }}
              >
                GA Morgan Technica
              </div>

              {/* Main Title */}
              <h1
                ref={titleRef}
                style={{
                  fontSize: 'clamp(48px, 8vw, 96px)',
                  fontWeight: '900',
                  lineHeight: '1.1',
                  marginBottom: '20px',
                  background: 'linear-gradient(135deg, #64ffda 0%, #00d9ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '-2px',
                }}
              >
                Italian Fashion Technology
              </h1>

              {/* Subtitle */}
              <p
                ref={subtitleRef}
                style={{
                  fontSize: '18px',
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: '1.6',
                  marginBottom: '40px',
                  fontWeight: '300',
                  maxWidth: '500px',
                }}
              >
                GA Morgan has built a very strong after sales service network by having its service centre in multiple locations, thus assures to provide the best service in the industry.
              </p>

              {/* CTA Button */}
              <button
                ref={ctaRef}
                style={{
                  padding: '18px 45px',
                  fontSize: '16px',
                  fontWeight: '700',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, {
                    scale: 1.08,
                    boxShadow: '0 15px 60px rgba(102, 126, 234, 0.7)',
                    duration: 0.3,
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, {
                    scale: 1,
                    boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)',
                    duration: 0.3,
                  });
                }}
                onClick={() => {
                  console.log('Navigate to Connect');
                }}
              >
                Connect With Us
              </button>

              {/* Stats Section */}
              <div
                ref={contentRef}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '40px',
                  marginTop: '80px',
                }}
              >
                <div className="feature-item" style={{ cursor: 'pointer' }}>
                  <div
                    style={{
                      fontSize: '36px',
                      fontWeight: 'bold',
                      background: 'linear-gradient(135deg, #64ffda 0%, #00d9ff 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: '10px',
                    }}
                  >
                    500+
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontWeight: '500',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Products
                  </div>
                </div>

                <div className="feature-item" style={{ cursor: 'pointer' }}>
                  <div
                    style={{
                      fontSize: '36px',
                      fontWeight: 'bold',
                      background: 'linear-gradient(135deg, #64ffda 0%, #00d9ff 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: '10px',
                    }}
                  >
                    50K+
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontWeight: '500',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Happy Customers
                  </div>
                </div>

                <div className="feature-item" style={{ cursor: 'pointer' }}>
                  <div
                    style={{
                      fontSize: '36px',
                      fontWeight: 'bold',
                      background: 'linear-gradient(135deg, #64ffda 0%, #00d9ff 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: '10px',
                    }}
                  >
                    15Y
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontWeight: '500',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Experience
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Hero Image Placeholder */}
            <div
              ref={heroImageRef}
              style={{
                flex: 1,
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Animated Background Orbs */}
              <div
                style={{
                  position: 'absolute',
                  width: '400px',
                  height: '400px',
                  background: 'radial-gradient(circle, rgba(100, 255, 218, 0.1) 0%, rgba(0, 217, 255, 0.05) 100%)',
                  borderRadius: '50%',
                  filter: 'blur(80px)',
                  animation: 'float 6s ease-in-out infinite',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  width: '300px',
                  height: '300px',
                  background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)',
                  borderRadius: '50%',
                  filter: 'blur(60px)',
                  animation: 'float 8s ease-in-out infinite',
                  animationDelay: '2s',
                }}
              />

              {/* Product Showcase */}
              <div
                style={{
                  width: '300px',
                  height: '400px',
                  background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.1) 0%, rgba(102, 126, 234, 0.1) 100%)',
                  borderRadius: '20px',
                  border: '2px solid rgba(100, 255, 218, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '72px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                  position: 'relative',
                  zIndex: 5,
                }}
              >
                {/* 👕 */}
                <img src={mainLogo} alt="mainPage Image Lady"
                  style={{ width: "500px", height: "600px", objectfit: "contain", }}
                />
              </div>
            </div>

            {/* Menu Button - 3 Dots */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              style={{
                position: 'fixed',
                top: '30px',
                left: '30px',
                width: '50px',
                height: '50px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                zIndex: 1000,
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, {
                  background: 'rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 8px 25px rgba(100, 255, 218, 0.2)',
                  duration: 0.3,
                });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, {
                  background: 'rgba(255, 255, 255, 0.1)',
                  boxShadow: 'none',
                  duration: 0.3,
                });
              }}
            >
              <span style={{
                width: '20px',
                height: '2px',
                background: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
              }} />
              <span style={{
                width: '20px',
                height: '2px',
                background: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
              }} />
              <span style={{
                width: '20px',
                height: '2px',
                background: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
              }} />
            </button>
          </main>

        </div>

      </div>

    </div>
  );
}
