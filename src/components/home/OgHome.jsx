import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import LightRays from './HomeBg';
import '../../App.css';
const OgHome = () => {
    const headlineRef = useRef();
    const subheadingRef = useRef();

    useEffect(() => {
        // Animate headline: fade in and slide up
        gsap.fromTo(
            headlineRef.current,
            { autoAlpha: 0, y: 60, scale: 0.95 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }
        );
        // Animate subheading: fade in and slide up, with slight delay
        gsap.fromTo(
            subheadingRef.current,
            { autoAlpha: 0, y: 50 },
            { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out", delay: 0.7 }
        );
    }, []);

    return (
        <>
            <div style={{ width: '100%', height: '900px', position: 'relative', overflow: 'hidden' }}>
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
                <div
                    style={{
                        position: 'absolute',
                        top: '37%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '90%',
                        zIndex: 2,
                        textAlign: 'center'
                    }}
                >
                    <h1
                        ref={headlineRef}
                        style={{
                            //   fontWeight: 'bold',
                            //   fontSize: '2.6rem',
                            //   maxWidth: '920px',
                            //   margin: '0 auto 18px',
                            background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            //   letterSpacing: '2.5px',
                            //   lineHeight: 1.18,
                            fontFamily: '"Bebas Neue", "Anton", sans-serif',
                            fontWeight: '700',
                            letterSpacing: '0.10em',
                            fontSize: '3.5rem',
                            textTransform: 'uppercase',
                            // color: '#fff', // Disney = color hues, Marvel = bold white/red
                            WebkitTextStroke: '0px', // borderless look
                            margin: 0,
                            lineHeight: 1.1,
                            textShadow: '0 2px 14px rgba(255,0,0,0.17)' // optional, subtle glow
                        }}
                    >
                        Empowering India’s Garment Industry With European Technology
                    </h1>
                    {/* <h5
                        ref={subheadingRef}
                        style={{
                            marginTop: '20px',
                            lineHeight: 1.5,
                            fontFamily: '"Pacifico", "Lobster", cursive',
                            fontWeight: '400',
                            fontSize: '1rem',
                            color: '#ffffffff',
                            letterSpacing: '0.06em',
                            //   fontWeight: 500,
                            //   color: '#fff',
                            //   fontSize: '1.18rem',
                            maxWidth: '900px',
                            margin: '0 auto',
                            borderRadius: '14px',
                            padding: '12px 22px',
                            //   boxShadow: '0 8px 32px rgba(0,0,0,0.20)'
                        }}
                    >
                        leading automation solutions for the entire pre-sew process<br /> backed by <br /> Italian innovation <br /> & <br /> local expertise.
                    </h5> */}
                </div>
            </div>
        </>
    );
};

export default OgHome;
