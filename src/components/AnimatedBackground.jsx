import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../index.css";
function AnimatedBackground() {
  const bgRef = useRef(null);
  const symbols = ["{ }", "( )", "< >", ";", "0", "1", "[ ]", "=>", "++", "--", "&","$","#","@","%","**","abc"];

  useEffect(() => {
    const container = bgRef.current;
    const symbolCount = 25;
    const elements = [];

    for (let i = 0; i < symbolCount; i++) {
      const el = document.createElement("div");
      el.className = "bg-symbol";
      el.innerText = symbols[Math.floor(Math.random() * symbols.length)];

      const size = Math.random() * 20 + 20;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const opacity = Math.random() * 0.15 + 0.05;

      gsap.set(el, {
        fontSize: `${size}px`,
        left: `${x}%`,
        top: `${y}%`,
        opacity: opacity,
        position: "absolute",
        color: "#F9F4DA",
        fontFamily: "monospace",
        pointerEvents: "none",
        userSelect: "none",
      });

      container.appendChild(el);
      elements.push(el);

      gsap.to(el, {
        x: `random(-100, 100)`,
        y: `random(-100, 100)`,
        rotation: `random(-360, 360)`,
        duration: `random(10, 20)`,
        repeat: -1,
        yoyo: true,
        ease: "none",
      });
    }

    return () => {
      elements.forEach((el) => el.remove());
    };
  }, []);

  return <div className="animated-bg" ref={bgRef}></div>;
}

export default AnimatedBackground;

