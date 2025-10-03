import React, { useEffect, useRef, useState } from "react";
import "./App.css";

export default function ZeroMemecoin() {
  const [powButtons, setPowButtons] = useState({});
  const [copied, setCopied] = useState(false);
  const observerRef = useRef(null);

  const contractAddress = "AA8nmXa7fwfYjYtKEaKwkcCKJL5UmkvXYXE7NVmspump";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll(".animate-section");
    sections.forEach((section) => observerRef.current.observe(section));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleButtonClick = (buttonId) => {
    setPowButtons((prev) => ({ ...prev, [buttonId]: true }));
    setTimeout(() => {
      setPowButtons((prev) => ({ ...prev, [buttonId]: false }));
    }, 300);
  };

  return (
    <div className="font-sans bg-white text-black overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Inter:wght@400;600;700&display=swap');
        
        .font-bangers {
          font-family: 'Bangers', cursive;
        }
        
        .halftone-bg {
          background-image: radial-gradient(circle, #000000 1px, transparent 1px);
          background-size: 15px 15px;
        }
        
        .dots-pattern {
          background-image: radial-gradient(circle, #000000 2px, transparent 2px);
          background-size: 30px 30px;
        }
        
        .text-stroke {
          -webkit-text-stroke: 3px #000000;
          paint-order: stroke fill;
        }
        
        .animate-slide-down {
          animation: slideDown 0.8s ease-out;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-pow {
          animation: powBurst 0.3s ease;
        }
        
        @keyframes powBurst {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.8;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .speech-bubble-tail::after {
          content: '';
          position: absolute;
          bottom: -30px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 25px solid transparent;
          border-right: 25px solid transparent;
          border-top: 30px solid #000000;
        }
        
        .speech-bubble-tail::before {
          content: '';
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 20px solid transparent;
          border-right: 20px solid transparent;
          border-top: 25px solid #ffffff;
          z-index: 1;
        }
        
        .clip-burst {
          clip-path: polygon(
            50% 0%, 61% 35%, 98% 35%, 68% 57%,
            79% 91%, 50% 70%, 21% 91%, 32% 57%,
            2% 35%, 39% 35%
          );
        }
        
        .striped-border::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: repeating-linear-gradient(
            90deg,
            #ffffff 0px,
            #ffffff 20px,
            #000000 20px,
            #000000 40px
          );
        }
      `}</style>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-white via-gray-100 to-gray-300 border-b-8 border-black overflow-hidden">
        <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none"></div>

        <div className="text-center z-10 max-w-6xl px-5 py-10 animate-slide-down">
          <div
            className="speech-bubble-tail relative bg-white border-[6px] border-black rounded-[30px] px-12 py-10 md:px-16 md:py-10 inline-block mb-8"
            style={{ boxShadow: "8px 8px 0 rgba(0,0,0,1)" }}
          >
            <h1
              className="font-bangers text-5xl md:text-7xl lg:text-8xl tracking-wider uppercase text-white text-stroke m-0"
              style={{ textShadow: "4px 4px 0 #000000" }}
            >
              0 – FROM JOKE TO JUGGERNAUT
            </h1>
          </div>

          <p className="text-xl md:text-3xl italic my-5 md:my-10 font-semibold">
            A token born from beef, now a movement.
          </p>

          <div className="flex gap-5 justify-center flex-wrap mt-10">
            <a
              href="https://pump.fun/coin/AA8nmXa7fwfYjYtKEaKwkcCKJL5UmkvXYXE7NVmspump"
              target="_blank"
              className={`font-bangers text-2xl uppercase px-10 py-4 border-[5px] border-black cursor-pointer no-underline inline-block relative overflow-hidden transition-all duration-300 ease-in-out tracking-wider bg-black text-white hover:scale-105 hover:translate-x-1 hover:translate-y-1 active:translate-x-2 active:translate-y-2 ${
                powButtons["buy"] ? "animate-pow" : ""
              }`}
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,0.3)" }}
              // onClick={(e) => {
              //   e.preventDefault();
              //   handleButtonClick("buy");
              // }}
            >
              Buy $0 Now
            </a>
            <a
              href="https://x.com/i/communities/1974093854388183357"
              target="_balnk"
              className={`font-bangers text-2xl uppercase px-10 py-4 border-[5px] border-black cursor-pointer no-underline inline-block relative overflow-hidden transition-all duration-300 ease-in-out tracking-wider bg-white text-black hover:scale-105 hover:translate-x-1 hover:translate-y-1 active:translate-x-2 active:translate-y-2 ${
                powButtons["community"] ? "animate-pow" : ""
              }`}
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,0.3)" }}
              onClick={() => handleButtonClick("community")}
            >
              Join Community
            </a>
          </div>

          <div className="mt-12 mx-auto max-w-2xl">
            <div
              className="bg-white border-[5px] border-black p-5 flex items-center justify-between gap-4 flex-wrap"
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,0.5)" }}
            >
              <div className="flex-1 min-w-0">
                <div className="font-bangers text-sm uppercase tracking-wider mb-1">
                  Contract Address
                </div>
                <div className="font-mono text-xs md:text-sm break-all">
                  {contractAddress}
                </div>
              </div>
              <button
                onClick={copyToClipboard}
                className="font-bangers text-lg uppercase px-6 py-3 border-[4px] border-black bg-black text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black active:scale-95"
                style={{ boxShadow: "4px 4px 0 rgba(0,0,0,0.3)" }}
              >
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div
            className="mt-16 mx-auto max-w-2xl border-8 border-black bg-white p-5 relative"
            style={{ boxShadow: "12px 12px 0 rgba(0,0,0,1)" }}
          >
            <div className="absolute -top-8 left-5 bg-black text-white px-4 py-1 font-bangers text-xl tracking-wider">
              VIRAL TWEET
            </div>
            <img
              src="./viralpost.jpeg"
              alt="Viral tweet about Solana trenches"
              className="w-full block"
              style={{ filter: "contrast(1.1)" }}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="animate-section opacity-0 translate-y-8 transition-all duration-700 ease-out py-24 px-5 bg-white border-b-8 border-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <div
              className="font-bangers text-4xl md:text-6xl uppercase tracking-wider mb-8 inline-block px-5 py-2 bg-black text-white -skew-x-3"
              style={{ boxShadow: "5px 5px 0 rgba(0,0,0,0.3)" }}
            >
              <span className="inline-block skew-x-3">Why '0'?</span>
            </div>
            <p className="text-xl leading-relaxed mb-5">
              Someone laughed at Solana trenches. Someone else tokenized the
              beef. The result? A viral memecoin that turned zero into
              something.
            </p>
            <p className="text-xl leading-relaxed mb-5">
              This is more than a token – it's proof that narratives move
              markets and culture fuels crypto.
            </p>
          </div>

          <div className="relative border-[6px] border-black p-8 bg-gray-100 text-center">
            <div className="font-bangers text-4xl md:text-5xl leading-tight uppercase">
              FROM TWEET
              <br />
              TO TOKEN
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="animate-section opacity-0 translate-y-8 transition-all duration-700 ease-out py-24 px-5 bg-white relative border-b-8 border-black">
        <div className="absolute inset-0 dots-pattern opacity-5 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div
            className="font-bangers text-4xl md:text-6xl uppercase tracking-wider mb-8 inline-block px-5 py-2 bg-black text-white -skew-x-3"
            style={{ boxShadow: "5px 5px 0 rgba(0,0,0,0.3)" }}
          >
            <span className="inline-block skew-x-3">Philosophy</span>
          </div>

          <div className="max-w-3xl mx-auto mt-16">
            <div
              className="bg-white border-[6px] border-black p-12 md:p-16 relative"
              style={{ boxShadow: "12px 12px 0 rgba(0,0,0,1)" }}
            >
              <div className="text-2xl md:text-4xl font-bold leading-relaxed italic">
                "From nothing, everything begins. Zero represents infinite
                potential and absolute simplicity."
              </div>
              <div className="mt-8 w-24 h-1 bg-black mx-auto"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="animate-section opacity-0 translate-y-8 transition-all duration-700 ease-out py-24 px-5 bg-gradient-to-r from-black via-black to-black md:from-black md:via-black md:to-white border-b-8 border-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2
            className="font-bangers text-4xl md:text-6xl uppercase tracking-wider mb-5 inline-block px-10 py-5 bg-white text-black border-[6px] border-black relative"
            style={{ boxShadow: "0 0 0 6px #ffffff, 0 0 0 12px #000000" }}
          >
            Join the Viral Movement
          </h2>

          <p
            className="text-2xl italic mb-12 text-white"
            style={{ textShadow: "2px 2px 0 #000000" }}
          >
            From zero to community hero.
          </p>

          <div className="flex gap-8 justify-center flex-wrap">
            <a
              href="https://x.com/i/communities/1974093854388183357"
              className="w-32 h-32 rounded-full border-[5px] border-black flex items-center justify-center font-bangers text-xl uppercase no-underline transition-all duration-300 bg-white text-black hover:scale-110 hover:rotate-6"
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,1)" }}
            >
              Twitter
            </a>

            <a
              href="https://dexscreener.com/solana/AA8nmXa7fwfYjYtKEaKwkcCKJL5UmkvXYXE7NVmspump"
              target="_blank"
              className="w-32 h-32 rounded-full border-[5px] border-black flex items-center justify-center font-bangers text-xl uppercase no-underline transition-all duration-300 bg-white text-black hover:scale-110 hover:rotate-6"
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,1)" }}
            >
              Dex
              <br />
              screener
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 px-5 text-center relative striped-border">
        <div className="max-w-6xl mx-auto">
          <p className="text-base mb-5">
            © 2025 $0 Memecoin • Born from beef, thriving as belief.
          </p>
          {/* <div className="flex gap-8 justify-center flex-wrap">
            <a
              href="#"
              className="text-white no-underline font-semibold transition-all duration-300 hover:underline"
            >
              Disclaimer
            </a>
            <a
              href="#"
              className="text-white no-underline font-semibold transition-all duration-300 hover:underline"
            >
              Contact
            </a>
            <a
              href="#"
              className="text-white no-underline font-semibold transition-all duration-300 hover:underline"
            >
              Audit
            </a>
          </div> */}
        </div>
      </footer>
    </div>
  );
}
