// import React, { useRef, useEffect } from 'react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';

// gsap.registerPlugin(useGSAP);

// const SideBar = ({ isOpen, setIsOpen }) => {
//   const sidebarRef = useRef(null);
//   const overlayRef = useRef(null);
//   const navItemsRef = useRef([]);
//   const timelineRef = useRef(null);

//   const navItems = [
//     { name: 'Home', icon: '🏠' },
//     { name: 'About', icon: '👥' },
//     { name: 'Products', icon: '👕' },
//     { name: 'Services', icon: '⚙️' },
//     { name: 'Training', icon: '🎓' },
//     { name: 'APO Services', icon: '🔧' },
//     { name: 'Refurbished Equipments', icon: '♻️' },
//     { name: 'Connect With Us', icon: '📧' }
//   ];

//   // Premium GSAP Sidebar Animation
//   useGSAP(() => {
//     const tl = gsap.timeline({ paused: true });

//     // Sidebar backdrop blur slide
//     tl.to(sidebarRef.current, {
//       x: 0,
//       duration: 0.9,
//       ease: 'power4.out',
//     }, 0);

//     // Overlay fade in
//     tl.to(overlayRef.current, {
//       opacity: 1,
//       backdropFilter: 'blur(8px)',
//       duration: 0.6,
//       ease: 'power2.inOut',
//     }, 0);

//     // Navigation items cascade animation
//     tl.from(navItemsRef.current, {
//       x: -100,
//       opacity: 0,
//       rotation: -10,
//       duration: 0.5,
//       stagger: {
//         each: 0.08,
//         from: 'start',
//       },
//       ease: 'back.out(1.5)',
//     }, 0.3);

//     timelineRef.current = tl;

//     return () => tl.kill();
//   }, { scope: sidebarRef });

//   useEffect(() => {
//     if (timelineRef.current) {
//       if (isOpen) {
//         timelineRef.current.play();
//         document.body.style.overflow = 'hidden';
//       } else {
//         timelineRef.current.reverse();
//         document.body.style.overflow = 'auto';
//       }
//     }
//   }, [isOpen]);

// //   useEffect(() => {
// //   if (isOpen && logoRef.current) {
// //     gsap.fromTo(
// //       logoRef.current,
// //       { opacity: 0, scale: 0.7 },
// //       { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }
// //     );
// //   }
// // }, [isOpen]);

//   return (
//     <>
//       {/* Overlay */}
//       {isOpen && (
//         <div
//           style={{
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             width: '100vw',
//             height: '100vh',
//             zIndex: 998,
//             background: 'rgba(255,255,255,0.08)',
//             color: '#ed1a3b',
//             backdropFilter: 'blur(24px)', // glassy blurred bg
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center'
//           }}
//         >
//           {/* SVG Animation - Centered */}
//           <div className="logo-container" style={{ margin: 'auto' }}>
//             {/* Insert your SVG exactly here */}
//             <svg
//               viewBox="0 0 296.76 177.57"
//               width={380}
//               height={240}
//               className="logo-svg"
//             >
//               <path
//                 className="logo-path"
//                 d="M290.73,223.87,134.69,265l55.91,15.83L294.89,242,225,290.68l47.28,13.41,100.84-43.22-63.9,53.67,66.4,18.93,50.68-78.85a28,28,0,0,0,3.26-5.75l-.13.18c-2.44,3.81-5.73,6-9,5.52l-.1,0h0l-49.08-11.62-59.83,19.79,28.95-27.1Zm130.64-2L296.5,195.61l-.8-.07c-4-.06-8.35,5-9.44,12.11a22.32,22.32,0,0,0-.27,3.4c0,6.09,2.72,10.75,6.28,11.26h.06l123.49,29.06c-1.87-2.59-2.95-6.5-2.92-11,0,0,0,0,0,0s0-.17,0-.26c0-.55,0-1.11.07-1.68s.09-.87.15-1.31.05-.57.1-.87l0-.15h0v0c.13-.76.28-1.5.46-2.23l.09-.35c1.42-5.47,4.29-9.76,7.57-11.58"
//                 transform="translate(-134.69 -195.54)"
//               />
//               <path
//                 className="logo-path"
//                 d="M426.34,238.29c-.47,3-2.23,5.29-3.93,5s-2.69-2.94-2.22-6,2.24-5.28,3.94-5,2.69,2.94,2.21,6m-.85-14.64c-4.35-.68-8.86,5.11-10.08,12.94s1.31,14.72,5.66,15.4,8.86-5.12,10.08-12.94-1.31-14.72-5.66-15.4"
//                 transform="translate(-134.69 -195.54)"
//               />
//             </svg>
//           </div>
//         </div>
//       )}
//       <div
//         ref={overlayRef}
//         onClick={() => setIsOpen(false)}
//         style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           background: 'rgba(0, 0, 0, 0.7)',
//           opacity: 0,
//           zIndex: 998,
//           pointerEvents: isOpen ? 'auto' : 'none',
//           backdropFilter: 'blur(0px)',
//           cursor: 'pointer',
//           transition: 'pointer-events 0.3s',
//         }}
//       />

//       {/* Sidebar - Minimal Dark Design */}
//       <div
//         ref={sidebarRef}
//         style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           width: '100%',
//           maxWidth: '400px',
//           height: '100vh',
//           background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(26, 26, 46, 0.95) 100%)',
//           backdropFilter: 'blur(20px)',
//           transform: 'translateX(-100%)',
//           zIndex: 999,
//           display: 'flex',
//           flexDirection: 'column',
//           padding: '60px 30px 40px',
//           borderRight: '1px solid rgba(100, 255, 218, 0.1)',
//           boxShadow: '10px 0 60px rgba(0, 0, 0, 0.5)',
//           overflowY: 'auto',
//         }}
//       >
//         {/* Close Button */}
//         <button
//           onClick={() => setIsOpen(false)}
//           style={{
//             position: 'absolute',
//             top: '20px',
//             right: '20px',
//             width: '45px',
//             height: '45px',
//             background: 'rgba(255, 255, 255, 0.1)',
//             border: '1px solid rgba(100, 255, 218, 0.3)',
//             borderRadius: '50%',
//             color: '#fff',
//             fontSize: '24px',
//             cursor: 'pointer',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             transition: 'all 0.3s ease',
//             backdropFilter: 'blur(10px)',
//           }}
//           onMouseEnter={(e) => {
//             gsap.to(e.currentTarget, {
//               background: 'rgba(255, 77, 77, 0.8)',
//               transform: 'rotate(90deg) scale(1.1)',
//               boxShadow: '0 0 25px rgba(255, 77, 77, 0.6)',
//               duration: 0.3,
//             });
//           }}
//           onMouseLeave={(e) => {
//             gsap.to(e.currentTarget, {
//               background: 'rgba(255, 255, 255, 0.1)',
//               transform: 'rotate(0deg) scale(1)',
//               boxShadow: 'none',
//               duration: 0.3,
//             });
//           }}
//         >
//           ✕
//         </button>

//         {/* Brand/Logo Section */}
//         <div style={{ marginBottom: '50px' }}>
//           <div style={{
//             fontSize: '28px',
//             fontWeight: '900',
//             color: '#fff',
//             marginBottom: '5px',
//             background: 'linear-gradient(135deg, #64ffda 0%, #00d9ff 100%)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             backgroundClip: 'text',
//           }}>
//             <img src=".ssd" alt="GA Morgan Technica " />
//           </div>
//           <div style={{
//             fontSize: '12px',
//             color: 'rgba(255, 255, 255, 0.5)',
//             letterSpacing: '1px',
//             textTransform: 'uppercase',
//           }}>
//            navvvvvv
//           </div>
//         </div>

//         {/* Navigation Items */}
//         <nav style={{ flex: 1 }}>
//           <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
//             {navItems.map((item, index) => (
//               <li key={index}>
//                 <button
//                   ref={(el) => (navItemsRef.current[index] = el)}
//                   onClick={() => {
//                     console.log('Navigate to:', item.name);
//                     setIsOpen(false);
//                   }}
//                   style={{
//                     width: '100%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '15px',
//                     padding: '18px 20px',
//                     marginBottom: '10px',
//                     background: 'transparent',
//                     border: '1px solid rgba(100, 255, 218, 0.2)',
//                     borderRadius: '12px',
//                     color: '#fff',
//                     fontSize: '16px',
//                     fontWeight: '500',
//                     cursor: 'pointer',
//                     transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
//                     position: 'relative',
//                     overflow: 'hidden',
//                   }}
//                   onMouseEnter={(e) => {
//                     gsap.to(e.currentTarget, {
//                       background: 'rgba(100, 255, 218, 0.15)',
//                       borderColor: 'rgba(100, 255, 218, 0.6)',
//                       x: 10,
//                       duration: 0.3,
//                     });
//                   }}
//                   onMouseLeave={(e) => {
//                     gsap.to(e.currentTarget, {
//                       background: 'transparent',
//                       borderColor: 'rgba(100, 255, 218, 0.2)',
//                       x: 0,
//                       duration: 0.3,
//                     });
//                   }}
//                 >
//                   <span style={{ fontSize: '20px' }}>{item.icon}</span>
//                   <span>{item.name}</span>
//                   <span style={{
//                     marginLeft: 'auto',
//                     opacity: 0.5,
//                     transition: 'all 0.3s ease',
//                   }}>
//                     →
//                   </span>
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </nav>

//         {/* Footer Section */}
//         <div style={{
//           marginTop: 'auto',
//           paddingTop: '30px',
//           borderTop: '1px solid rgba(100, 255, 218, 0.1)',
//         }}>
//           <div style={{
//             fontSize: '12px',
//             color: 'rgba(255, 255, 255, 0.6)',
//             marginBottom: '15px',
//             textTransform: 'uppercase',
//             letterSpacing: '1px',
//           }}>
//             Follow Us
//           </div>
//           <div style={{
//             display: 'flex',
//             gap: '10px',
//           }}>
//             {['📘', '🐦', '📷', '💼'].map((icon, idx) => (
//               <button
//                 key={idx}
//                 style={{
//                   width: '40px',
//                   height: '40px',
//                   background: 'rgba(100, 255, 218, 0.1)',
//                   border: '1px solid rgba(100, 255, 218, 0.3)',
//                   borderRadius: '8px',
//                   fontSize: '18px',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                 }}
//                 onMouseEnter={(e) => {
//                   gsap.to(e.currentTarget, {
//                     background: 'rgba(100, 255, 218, 0.3)',
//                     scale: 1.15,
//                     duration: 0.3,
//                   });
//                 }}
//                 onMouseLeave={(e) => {
//                   gsap.to(e.currentTarget, {
//                     background: 'rgba(100, 255, 218, 0.1)',
//                     scale: 1,
//                     duration: 0.3,
//                   });
//                 }}
//               >
//                 {icon}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default SideBar;

import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

// Sidebar navigation items
const navItems = [
  'Home','About','Products','Services','Training','APO Services','Refurbished Equipments','Contact Us'
];

export default function SideBar() {
  const [open, setOpen] = useState(false);
  const dotsRef = useRef([]);
  const sidebarRef = useRef(null);
  const navRef = useRef([]);
  const logoRef = useRef(null);
  const helloRef = useRef(null);

  // Magnetic hover GSAP animation for dots
  useEffect(() => {
    dotsRef.current.forEach((dot, idx) => {
      if (!dot) return;
      const enter = () =>
        gsap.to(dot, {
          scale: 1.35 + idx * 0.1,
          background: "#ed1a3b",
          boxShadow: "0 0 30px #ed1a3b55",
          y: idx === 1 ? -7 : (idx === 2 ? 7 : 0),
          duration: 0.34
        });
      const leave = () =>
        gsap.to(dot, {
          scale: 1, background: "#fff", boxShadow: "0 0 0 #0000", y: 0, duration: 0.3
        });
      dot.addEventListener("mouseenter", enter);
      dot.addEventListener("mouseleave", leave);
      return () => {
        dot.removeEventListener("mouseenter", enter);
        dot.removeEventListener("mouseleave", leave);
      };
    });
  }, [open]);

  // Sidebar open/close GSAP animation
  useEffect(() => {
    if (sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        width: open ? "370px" : "86px",
        background: open
          ? "linear-gradient(140deg,#fff0 0%,#ed1a3b18 100%)"
          : "linear-gradient(135deg, #17141f 0%, #10161e 100%)",
        boxShadow: open ? "-15px 0 85px #ed1a3b33" : '-10px 0 40px #000a',
        ease: "expo.inOut",
        duration: 0.6
      });
    }
    // Animate logo on open
    if (open && logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { rotateY: 55, opacity: 0, scale: 0.6 },
        { rotateY: 0, opacity: 1, scale: 1, duration: 1, ease: "elastic.out(1,0.4)" }
      );
    }
    // Animate nav text with infinite GSAP yoyo loop
    if (navRef.current && open) {
      navRef.current.forEach((el, i) => {
        gsap.to(el, {
          keyframes: [
            { letterSpacing: "12px", scale: 1.12, color: "#ed1a3b", duration: 0.6 },
            { letterSpacing: "2px", scale: 1, color: "#64ffda", duration: 0.5 }
          ],
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: i * 0.13
        });
      });
    }
    // Animated Hello text
    if (helloRef.current && open) {
      gsap.fromTo(
        helloRef.current,
        { y: 55, color: "#ed1a3b", opacity: 0 },
        {
          y: 0,
          color: "#64ffda",
          opacity: 1,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "elastic.inOut(1,0.55)"
        }
      );
    }
  }, [open]);

  return (
    <>
      <aside
        ref={sidebarRef}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: open ? "370px" : "86px",
          height: "100vh",
          background: open
            ? "linear-gradient(140deg,#fff0 0%,#ed1a3b18 100%)"
            : "linear-gradient(135deg, #17141f 0%, #10161e 100%)",
          boxShadow: open ? "-15px 0 85px #ed1a3b33" : '-10px 0 40px #000a',
          backdropFilter: open ? "blur(26px)" : "none",
          transition: "all 0.5s cubic-bezier(.6,0,.2,1)",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden"
        }}
      >
        {/* Logo top centered */}
        <div style={{ margin: '32px 0 0 0', width: '100%', display: 'flex', justifyContent: 'center' }}>
          {/* Replace with your SVG logo if needed */}
          <span ref={logoRef} style={{
            fontSize: 54,
            color: "#ed1a3b",
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 700,
            textShadow: "0 8px 48px #ed1a3bbb"
          }}>
            <svg
            ref={logoRef}
            viewBox="0 0 296.76 177.57"
            width="90"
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
          </span>
        </div>
        {/* 3-dot morph menu button (center) */}
        <div
          style={{
            margin: '100px 0 0 0', width: '100%',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}
          onClick={() => setOpen(o => !o)}
        >
          {[0,1,2].map(i => (
            <span
              key={i}
              ref={el => dotsRef.current[i] = el}
              style={{
                display: 'block',
                width: 19, height: 19,
                margin: '12px auto',
                background: "#fff",
                borderRadius: "50%",
                boxShadow: "0 0 8px #ed1a3b11",
                transition: "all 0.34s"
              }}
            />
          ))}
        </div>
        {/* Animated Nav bar when open */}
        {open && (
          <>
            <nav style={{
              marginTop: '44px',
              width: '100%',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: "8px"
            }}>
              {navItems.map((item, idx) => (
                <div
                  key={item}
                  ref={el => navRef.current[idx] = el}
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#ed1a3b",
                    margin: "20px 0",
                    letterSpacing: "2px",
                    display: "inline-block",
                    cursor: "pointer",
                    filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.25))",
                    transition: "all 0.3s"
                  }}
                >
                  {item}
                </div>
              ))}
            </nav>
            {/* Stunning Say Hello text */}
            <div ref={helloRef} style={{
              margin: '44px 0 0 0',
              textAlign: 'center',
              letterSpacing: '3px',
              color: "#ed1a3b",
              fontSize: 24,
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 600,
              textShadow: "0 2px 24px #ed1a3bbb"
            }}>
              Say Hello 👋
            </div>
          </>
        )}
      </aside>
      {/* Keyframes for more fun */}
      <style>{`
      html,body{width:100vw;height:100vh;background:#181726;}
      @media (max-width:900px){
        aside{width:${open ? "95vw" : "68px"} !important;}
        nav>div{font-size:16px!important;}
      }
      `}
      </style>
    </>
  );
}
