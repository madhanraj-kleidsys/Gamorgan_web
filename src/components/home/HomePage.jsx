import React, { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/Observer";
import SplitType from "split-type";
import "./Home.scss";

const sectionData = [
  {
    heading: "Scroll down",
    img: "https://assets.codepen.io/16327/site-landscape-1.jpg"
  },
  {
    heading: "Animated with GSAP",
    img: "https://assets.codepen.io/16327/site-landscape-5.jpeg"
  },
  {
    heading: "GreenSock",
    img: "https://assets.codepen.io/16327/site-landscape-2.jpg"
  },
  {
    heading: "Animation platform",
    img: "https://assets.codepen.io/16327/site-landscape-6.jpg"
  },
  {
    heading: "Keep scrolling",
    img: "https://assets.codepen.io/16327/site-landscape-8.jpg"
  }
];

gsap.registerPlugin(Observer);

const Home = () => {
  const sectionRefs = useRef([]);
  const outerRefs = useRef([]);
  const innerRefs = useRef([]);
  const imageRefs = useRef([]);
  const headingRefs = useRef([]);
  const splitHeadings = useRef([]);
  const currentIndex = useRef(-1);
  const animating = useRef(false);

  // Split headings: after DOM is ready
  useEffect(() => {
    splitHeadings.current = headingRefs.current.map(
      heading => new SplitType(heading, { types: "lines, words, chars", lineClass: "clip-text" })
    );
  }, []);

  // Initial GSAP setup
  useEffect(() => {
    gsap.set(outerRefs.current, { yPercent: 100 });
    gsap.set(innerRefs.current, { yPercent: -100 });

    function wrap(val) {
      const len = sectionData.length;
      return ((val % len) + len) % len;
    }

    function gotoSection(index, direction = 1) {
      index = wrap(index);
      animating.current = true;
      let fromTop = direction === -1,
        dFactor = fromTop ? -1 : 1;
      let tl = gsap.timeline({
        defaults: { duration: 1.25, ease: "power1.inOut" },
        onComplete: () => (animating.current = false)
      });

      if (currentIndex.current >= 0) {
        gsap.set(sectionRefs.current[currentIndex.current], { zIndex: 0 });
        tl.to(imageRefs.current[currentIndex.current], { yPercent: -15 * dFactor })
          .set(sectionRefs.current[currentIndex.current], { autoAlpha: 0 });
      }
      gsap.set(sectionRefs.current[index], { autoAlpha: 1, zIndex: 1 });
      tl.fromTo(
        [outerRefs.current[index], innerRefs.current[index]],
        { yPercent: i => (i ? -100 * dFactor : 100 * dFactor) },
        { yPercent: 0 },
        0
      )
        .fromTo(imageRefs.current[index], { yPercent: 15 * dFactor }, { yPercent: 0 }, 0)
        .fromTo(
          splitHeadings.current[index].chars,
          { autoAlpha: 0, yPercent: 150 * dFactor },
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 1,
            ease: "power2",
            stagger: { each: 0.02, from: "random" }
          },
          0.2
        );
      currentIndex.current = index;
    }

    Observer.create({
      type: "wheel,touch,pointer",
      wheelSpeed: -1,
      onDown: () => !animating.current && gotoSection(currentIndex.current - 1, -1),
      onUp: () => !animating.current && gotoSection(currentIndex.current + 1, 1),
      tolerance: 10,
      preventDefault: true
    });

    gotoSection(0, 1);

    // Cleanup observer on unmount
    return () => {
      Observer.getAll().forEach(obs => obs.kill());
    };
  }, []);

  return (
    <div>
      <header className="header">
        <div>Animated Sections</div>
        <div>
          <a
            href="https://codepen.io/BrianCross/pen/PoWapLP"
            target="_blank"
            rel="noopener noreferrer"
          >
            Original Inspiration
          </a>
        </div>
      </header>
      {/* Sections loop */}
      {sectionData.map((section, i) => (
        <section
          key={section.heading}
          className={`${["first", "second", "third", "fourth", "fifth"][i]}`}
          ref={el => (sectionRefs.current[i] = el)}
          style={{ visibility: "hidden", position: "fixed", width: "100%", height: "100%" }}
        >
          <div className="outer" ref={el => (outerRefs.current[i] = el)}>
            <div className="inner" ref={el => (innerRefs.current[i] = el)}>
              <div
                className="bg"
                style={{
                  backgroundImage: `linear-gradient(180deg,rgba(0,0,0,0.6) 0%,rgba(0,0,0,0.1) 100%), url(${section.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: i === 4 ? "50% 45%" : "center"
                }}
                ref={el => (imageRefs.current[i] = el)}
              >
                <h2
                  className="section-heading"
                  ref={el => (headingRefs.current[i] = el)}
                >
                  {section.heading}
                </h2>
              </div>
            </div>
          </div>
        </section>
      ))}
      {/* Add footer/navigation here if needed */}
    </div>
  );
};

export default Home;