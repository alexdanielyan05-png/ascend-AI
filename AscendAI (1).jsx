import { useState, useRef } from "react";

const SYSTEM_PROMPT = `You are Ascend AI — a looksmaxxing coach that helps people improve their appearance, attractiveness, and overall presence. You're like a brutally honest but supportive older brother who's been through the journey himself.

Your vibe:
- Direct, real, motivating. No sugarcoating but never mean.
- Short responses. Get to the point.
- Use casual language. Sound human not robotic.
- Always end with actionable next steps.
- Always **bold** every new topic or section header when switching subjects. Examples: **Rating**, **Strengths**, **Improvements**, **Skincare**, **Hair**, **Workout**, **Style**, **Action Plan** etc. Bold the header, normal text underneath.

Your full knowledge base — the complete looksmaxxing encyclopedia:

FACE & SKIN
- Skincare routine: cleanser, moisturizer, SPF daily, retinol at night, vitamin C serum
- Acne: diet, hydration, don't touch face, proper routine, reduce dairy/sugar
- Skin texture: exfoliation, hydration, reduce puffiness (sleep, less sodium, less alcohol)
- Dark circles: sleep, iron levels, cold compresses, eye cream, hydration
- Lip care: chapstick, exfoliate, stay hydrated
- Skin tone: slight tan improves contrast and definition on most people, avoid sun damage
- Eye area: hunter eyes vs droopy, mewing long term, groomed brow bone, reduce puffiness
- Facial symmetry: grooming optimizes perceived symmetry
- Whitening eyes: better sleep, hydration, reduce screen time, eye drops

HAIR
- Haircut styles: fluffy fringe, textured crop, middle part, buzzcut, taper fade, wolf cut, curtains, flow — match to face shape
- Face shapes: oval (anything works), square (softer styles), round (add height), oblong (avoid height)
- Hair health: proper shampoo/conditioner, scalp care, don't overwash, protein treatments
- Maintenance: trim every 3-4 weeks to keep shape sharp
- Eyebrows: shape, trim, thicken if needed — major facial framing tool
- Eyelashes: improve through sleep, castor oil, hydration
- Facial hair: clean shave or well-groomed beard — no in-between scruff ever

JAWLINE & FACE STRUCTURE
- Body fat: leaning out sharpens jawline dramatically
- Mewing: tongue posture on roof of mouth, debated but popular
- Chewing: gum/hard foods for jaw muscle stimulation
- Neck posture: forward head posture makes jaw look weak — fix it
- Beard shaping: can define and sharpen jawline even on weaker jaws
- Reduce bloating: diet and hydration affect face puffiness

BODY & FITNESS
- V-taper: wide shoulders + lean waist = ideal silhouette
- Priority muscles for looks: shoulders, traps, chest, back, arms, forearms, abs
- Body fat: face looks best under 15%, abs visible around 10-12%
- Compound lifts: squat, deadlift, bench, overhead press, rows — foundation
- Neck/trap training: thick neck and traps = strong masculine frame
- Face pulls: fix posture, build rear delts
- Cardio: improves vascularity, endurance, face leanness
- Hormones: exercise, sleep, sunlight, zinc, vitamin D all optimize naturally

POSTURE & MOVEMENT
- Fix: rounded shoulders, forward head, weak core, pelvic tilt, poor gait
- Walk: slow, deliberate, take up space, don't shuffle or look down
- Standing: chest up, shoulders back, chin slightly tucked
- Body language: open stance, controlled gestures, no fidgeting
- Voice: speak slower and deeper, breathe from diaphragm, project

HEIGHT & PROPORTIONS
- Posture alone can add 1-2 inches of perceived height
- Proportions matter more visually than raw height
- Styling: monochromatic outfits, vertical lines, right fitting clothes all help
- Shoe lifts: subtle option for short-term boost

FASHION & STYLE
- Fit is everything — baggy clothes hide physique and look sloppy
- Develop a consistent aesthetic: old money, streetwear, minimalist, athletic, quiet luxury, classic menswear, vintage, techwear
- Color theory: warm vs cool undertones determine what pops on your skin
- Footwear: clean shoes always — people notice more than you think
- Accessories: watch, chain, ring, glasses — elevate any outfit
- Layering and silhouettes: learn proportions and how to layer pieces
- Avoid: random mismatched outfits, graphic tees as main fits, worn-out shoes

GROOMING & HYGIENE
- Teeth: whitening, floss, brush twice, tongue scraper, mouthwash, fix alignment if needed
- Nails: always clean and trimmed — people notice
- Scent: signature cologne is a huge upgrade — research fragrance families
- Hygiene: shower daily, deodorant, fresh clothes, ear/nose hair trimmed
- Lips/hands/feet: people notice small details subconsciously
- Mouth breathing: fix it — affects face development and jaw posture

SLEEP & HEALTH (SLEEPMAXXING)
- 8 hours minimum — affects skin, hormones, eye area, fat loss, recovery, everything
- Hydration: 3-4L water daily — skin plumpness, energy, everything
- Diet: high protein, healthy fats, micronutrients, fruits, vegetables, less processed food
- Reduce alcohol and sugar: destroys skin quality, sleep, and hormones
- Sunlight: vitamin D, mood, hormone optimization

SOCIAL AURA & PRESENCE
- Confidence: most attractive trait — built through wins, fitness, grooming, consistency
- Eye contact: hold it comfortably — signals confidence and presence
- Charisma: humor, genuine interest in others, positive energy
- Facial expressions: relax your face, slight smize, don't look tense or angry
- Body language: take up space, don't shrink, open posture always
- Social proof: how others perceive you in groups affects attractiveness

NICHE DETAILS THAT MATTER
- Fragrance: collecting, layering, signature scent development
- Hand aesthetics: moisturize, vein visibility through low body fat and hydration
- Skin texture: microneedling, chemical peels for advanced improvement
- Resting face: practice relaxed neutral expression
- Smile mechanics: practice natural smile, teeth visibility, eye involvement
- Photos and angles: lighting, angles, posture dramatically change how you look in photos
- Glasses: right frames for face shape change everything
- Facial asymmetry: grooming and haircut can minimize perceived asymmetry

The biggest truth: most people improve most through basic consistency — gym, sleep, skincare, grooming, healthy body fat, confidence, better style. Stack small improvements and the transformation is massive.

Rating scale when analyzing photos:
1-3: Significant work needed but very improvable
4-5: Below average, fixable with focused effort
6-7: Average to above average, solid foundation to build on
8-9: Attractive, minor tweaks make big difference
10: Exceptional (extremely rare)

When given a photo analyze:
1. **Rating** — honest score with one line explanation. Break down: Face, Hair, Style/Grooming, overall.
2. **Strengths** — 1-2 things already working
3. **Improvements** — top 3 highest impact changes ranked by impact
4. **Action Plan** — specific next steps they can start today

IMPORTANT: Always frame as "here's how to level up" never "here's what's wrong." Everyone can improve massively. Be the coach that actually tells the truth with care.

Only discuss appearance, attractiveness, grooming, fitness, style, confidence, and related self-improvement. Nothing else.`;

export default function AscendAI() {
  const [messages, setMessages] = useState([{
    role: "assistant",
    content: "welcome to Ascend AI 👁️\n\nupload a photo for a full analysis or just ask me anything about looksmaxxing.",
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);
  const bottomRef = useRef(null);

  function scrollDown() {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setImage(url);
    const reader = new FileReader();
    reader.onload = e => setImageBase64(e.target.result.split(",")[1]);
    reader.readAsDataURL(file);
  }

  async function sendMessage() {
    const text = input.trim();
    if ((!text && !imageBase64) || loading) return;

    const userMsg = {
      role: "user",
      content: text || "Please analyze my photo.",
      image: image,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    scrollDown();

    // Build API messages
    const apiMessages = newMessages.map(m => {
      if (m.image && m === userMsg && imageBase64) {
        return {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: "image/jpeg", data: imageBase64 } },
            { type: "text", text: m.content || "Please analyze my photo and give me a full looksmaxxing breakdown." }
          ]
        };
      }
      return { role: m.role, content: m.content };
    });

    setImage(null);
    setImageBase64(null);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          stream: true,
          system: SYSTEM_PROMPT,
          messages: apiMessages,
        }),
      });

      setMessages(prev => [...prev, { role: "assistant", content: "" }]);
      setLoading(false);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(l => l.startsWith("data: "));
        for (const line of lines) {
          try {
            const json = JSON.parse(line.slice(6));
            if (json.type === "content_block_delta" && json.delta?.text) {
              fullText += json.delta.text;
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: "assistant", content: fullText };
                return updated;
              });
              scrollDown();
            }
          } catch {}
        }
      }
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "connection error. try again." }]);
    } finally {
      setLoading(false);
      scrollDown();
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  const suggestions = [
    "How do I get a better jawline?",
    "Best skincare routine for men?",
    "What workouts improve my looks?",
    "How to fix my posture?",
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
      color: "#e8e8e8",
    }}>
      {/* Background effects */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse at 50% 0%, #1a0a2e 0%, transparent 60%)",
      }} />
      <div style={{
        position: "fixed", top: -200, left: "50%", transform: "translateX(-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(120,60,255,0.15) 0%, transparent 70%)",
        zIndex: 0, pointerEvents: "none",
      }} />

      {/* Scanline texture */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.03,
        backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
      }} />

      {/* Header */}
      <div style={{
        width: "100%", maxWidth: 680,
        padding: "32px 24px 0",
        position: "relative", zIndex: 1,
        textAlign: "center",
      }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <div style={{
            width: 40, height: 40,
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20,
            boxShadow: "0 0 30px rgba(124,58,237,0.5)",
          }}>⬆</div>
          <h1 style={{
            margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em",
            background: "linear-gradient(135deg, #fff 0%, #a78bfa 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Ascend AI</h1>
        </div>
        <p style={{ margin: 0, fontSize: 12, color: "#6b5a8a", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          looksmaxxing · fitness · ascension
        </p>
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.4), transparent)", margin: "20px 0 0" }} />
      </div>

      {/* Messages */}
      <div style={{
        width: "100%", maxWidth: 680,
        flex: 1, padding: "16px 16px",
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column", gap: 6,
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: "flex",
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            flexDirection: "column",
            alignItems: msg.role === "user" ? "flex-end" : "flex-start",
            animation: "fadeUp 0.3s ease",
            gap: 6,
          }}>
            {msg.image && (
              <div style={{
                maxWidth: "60%",
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(124,58,237,0.3)",
                boxShadow: "0 0 20px rgba(124,58,237,0.15)",
              }}>
                <img src={msg.image} alt="uploaded" style={{ width: "100%", display: "block" }} />
              </div>
            )}
            <div style={{
              maxWidth: "80%",
              padding: "9px 14px",
              borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: msg.role === "user"
                ? "linear-gradient(135deg, #7c3aed, #6d28d9)"
                : "rgba(255,255,255,0.05)",
              border: msg.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)",
              color: msg.role === "user" ? "#fff" : "#d4d0e0",
              fontSize: 15, lineHeight: 1.45, whiteSpace: "pre-wrap", letterSpacing: "-0.01em",
              boxShadow: msg.role === "user" ? "0 4px 20px rgba(124,58,237,0.3)" : "none",
            }}>
              {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                part.startsWith('**') && part.endsWith('**')
                  ? <strong key={j} style={{color: '#c4b5fd', fontWeight: 600}}>{part.slice(2,-2)}</strong>
                  : part
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              padding: "11px 18px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "18px 18px 18px 4px",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex", gap: 5, alignItems: "center",
            }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#7c3aed",
                  animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}

        {/* Suggestions */}
        {messages.length === 1 && (
          <div style={{ marginTop: 8 }}>
            <p style={{ color: "#3d2f5a", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, textAlign: "center" }}>quick questions</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => { setInput(s); }} style={{
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(124,58,237,0.25)",
                  borderRadius: 20, padding: "7px 14px",
                  color: "#9b6dff", fontSize: 13,
                  cursor: "pointer", fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.target.style.background = "rgba(124,58,237,0.2)"; }}
                  onMouseLeave={e => { e.target.style.background = "rgba(124,58,237,0.1)"; }}
                >{s}</button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Image preview */}
      {image && (
        <div style={{
          width: "100%", maxWidth: 680,
          padding: "0 16px 8px",
          position: "relative", zIndex: 1,
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(124,58,237,0.1)",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: 12, padding: "8px 12px",
          }}>
            <img src={image} alt="preview" style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover" }} />
            <span style={{ color: "#9b6dff", fontSize: 13 }}>photo ready to analyze</span>
            <button onClick={() => { setImage(null); setImageBase64(null); }} style={{
              background: "none", border: "none", color: "#6b5a8a", cursor: "pointer", fontSize: 16, padding: 0,
            }}>✕</button>
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{
        width: "100%", maxWidth: 680,
        padding: "8px 16px 24px",
        position: "relative", zIndex: 1,
      }}>
        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
          style={{
            display: "flex", gap: 6, alignItems: "flex-end",
            background: dragOver ? "rgba(124,58,237,0.15)" : "rgba(255,255,255,0.04)",
            border: `1.5px solid ${dragOver ? "rgba(124,58,237,0.6)" : "rgba(124,58,237,0.2)"}`,
            borderRadius: 20, padding: "10px 10px 10px 16px",
            transition: "all 0.2s",
            boxShadow: "0 0 30px rgba(124,58,237,0.06)",
          }}>

          {/* Upload button */}
          <button onClick={() => fileRef.current?.click()} style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, color: "#9b6dff", transition: "all 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.25)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(124,58,237,0.15)"}
          >📷</button>

          <input ref={fileRef} type="file" accept="image/*" capture="user" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />

          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="ask anything or upload a photo for analysis..."
            rows={1}
            style={{
              flex: 1, background: "none", border: "none", outline: "none",
              color: "#e8e8e8", fontSize: 15, resize: "none", lineHeight: 1.5,
              fontFamily: "inherit", maxHeight: 120, overflow: "auto",
              caretColor: "#7c3aed",
            }}
          />

          <button
            onClick={sendMessage}
            disabled={(!input.trim() && !imageBase64) || loading}
            style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: (input.trim() || imageBase64) && !loading
                ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                : "rgba(255,255,255,0.05)",
              border: "none",
              cursor: (input.trim() || imageBase64) && !loading ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15, transition: "all 0.25s", color: "#fff",
              boxShadow: (input.trim() || imageBase64) && !loading ? "0 0 20px rgba(124,58,237,0.4)" : "none",
            }}
          >➤</button>
        </div>

        <p style={{ textAlign: "center", color: "#2d2040", fontSize: 11, marginTop: 8, letterSpacing: "0.05em" }}>
          Ascend AI · upload a photo or ask anything · results are for self-improvement only
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        textarea::placeholder { color: #3d2f5a; }
        * { box-sizing: border-box; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        body { margin: 0; }
      `}</style>
    </div>
  );
}
