import { useState, useRef, useEffect } from "react";
import { Library, Plus, Search, Heart, Send, X, ChevronRight, Sparkles, Code, FileText, MessageSquare, Lightbulb, Zap, Star, ArrowRight, BookOpen } from "lucide-react";

/* ── Claude Light Mode palette ── */
const PALETTE = {
  accent: "#C45B28",
  accentLight: "#D4723F",
  accentSubtle: "#C45B2812",
  warmRed: "#C4453A",
  teal: "#2A8C7A",
  slate: "#5B6A79",
  amber: "#B8860B",
  indigo: "#5C6BC0",
  bg: "#FAFAF8",
  surface: "#FFFFFF",
  surfaceAlt: "#F5F4F0",
  border: "rgba(0,0,0,0.08)",
  borderHover: "rgba(0,0,0,0.14)",
  textPrimary: "#1a1a1a",
  textSecondary: "rgba(26,26,26,0.6)",
  textMuted: "rgba(26,26,26,0.35)",
  shadow: "rgba(0,0,0,0.06)",
};

const CATEGORIES = [
  { id: "all", label: "All Prompts", icon: Sparkles, color: PALETTE.accent },
  { id: "coding", label: "Coding", icon: Code, color: PALETTE.teal },
  { id: "writing", label: "Writing", icon: FileText, color: PALETTE.warmRed },
  { id: "analysis", label: "Analysis", icon: Lightbulb, color: PALETTE.amber },
  { id: "chat", label: "Conversation", icon: MessageSquare, color: PALETTE.indigo },
  { id: "productivity", label: "Productivity", icon: Zap, color: PALETTE.accent },
];

const PROMPTS_DATA = [
  {
    id: 1, category: "coding", title: "Debug My Code",
    preview: "Analyze this code for bugs, performance issues, and suggest improvements with explanations.",
    fullPrompt: "Please analyze the following code for potential bugs, performance bottlenecks, and areas for improvement. For each issue found, explain: 1) What the problem is, 2) Why it's problematic, 3) A suggested fix with code example. Code:\n\n[paste your code here]",
    saves: 2847, isFavorite: false
  },
  {
    id: 2, category: "writing", title: "Blog Post Outline",
    preview: "Generate a structured blog post outline with SEO-friendly headings and key talking points.",
    fullPrompt: "Create a detailed blog post outline for the topic: [your topic]. Include: an engaging title, meta description (under 160 chars), H2/H3 heading structure, 3-5 key points per section, a compelling intro hook, and a call-to-action conclusion. Target audience: [describe audience]. Tone: [casual/professional/technical].",
    saves: 1923, isFavorite: true
  },
  {
    id: 3, category: "analysis", title: "Data Interpreter",
    preview: "Break down complex datasets into clear insights, trends, and actionable recommendations.",
    fullPrompt: "Analyze the following dataset and provide: 1) A summary of key findings, 2) Notable trends or patterns, 3) Any anomalies or outliers, 4) Actionable recommendations based on the data, 5) Suggested visualizations that would best represent these findings. Data:\n\n[paste your data here]",
    saves: 1456, isFavorite: false
  },
  {
    id: 4, category: "coding", title: "Code Reviewer",
    preview: "Perform a thorough code review focusing on best practices, security, and maintainability.",
    fullPrompt: "Conduct a comprehensive code review of the following code. Evaluate: 1) Code quality and readability, 2) Security vulnerabilities, 3) Performance optimizations, 4) Adherence to best practices for [language/framework], 5) Test coverage suggestions. Provide severity ratings (critical/warning/suggestion) for each finding.\n\n[paste code here]",
    saves: 3102, isFavorite: true
  },
  {
    id: 5, category: "chat", title: "Meeting Summarizer",
    preview: "Transform meeting notes into structured summaries with action items and owners.",
    fullPrompt: "Summarize the following meeting notes into a structured format: 1) Meeting overview (2-3 sentences), 2) Key decisions made, 3) Action items with assigned owners and deadlines, 4) Open questions/parking lot items, 5) Next steps. Meeting notes:\n\n[paste notes here]",
    saves: 4210, isFavorite: false
  },
  {
    id: 6, category: "writing", title: "Email Rewriter",
    preview: "Rewrite emails to be clearer, more professional, and appropriately toned.",
    fullPrompt: "Rewrite the following email to be more [professional/friendly/concise/persuasive]. Maintain the core message but improve: clarity, tone, structure, and impact. Suggest a strong subject line. Original email:\n\n[paste email here]",
    saves: 2156, isFavorite: true
  },
  {
    id: 7, category: "productivity", title: "Weekly Planner",
    preview: "Create a structured weekly plan with prioritized tasks and time blocks.",
    fullPrompt: "Help me plan my week. Based on these tasks and priorities, create a day-by-day schedule with time blocks. Consider energy levels (hard tasks in the morning), buffer time, and breaks. My tasks:\n\n[list your tasks]\n\nConstraints: [meetings, deadlines, etc.]",
    saves: 1789, isFavorite: false
  },
  {
    id: 8, category: "analysis", title: "Competitor Analysis",
    preview: "Create a comprehensive competitive analysis framework with strengths and gaps.",
    fullPrompt: "Perform a competitive analysis comparing [your product/company] with [competitors]. Cover: 1) Feature comparison matrix, 2) Pricing analysis, 3) Strengths and weaknesses of each, 4) Market positioning, 5) Opportunities and threats, 6) Recommended strategic actions.",
    saves: 967, isFavorite: false
  },
  {
    id: 9, category: "coding", title: "API Design Helper",
    preview: "Design RESTful API endpoints with proper naming, methods, and response structures.",
    fullPrompt: "Help me design a RESTful API for [describe your application]. For each endpoint provide: 1) HTTP method and URL pattern, 2) Request body/params schema, 3) Response schema with status codes, 4) Authentication requirements, 5) Rate limiting suggestions. Follow REST best practices and include example requests/responses.",
    saves: 1334, isFavorite: false
  },
  {
    id: 10, category: "productivity", title: "Decision Matrix",
    preview: "Build a weighted decision matrix to evaluate options objectively.",
    fullPrompt: "Help me make a decision between these options: [list options]. Create a weighted decision matrix using these criteria: [list criteria]. For each criterion, assign importance weights (1-5), then score each option (1-10). Calculate weighted totals and provide a recommendation with reasoning.",
    saves: 823, isFavorite: true
  },
];

/* ── Codex Logo SVG — standalone symbol ── */
const CodexLogo = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 3C9.5 3 5.5 3.6 3 5.5v14c2.5-1.2 6-1.8 9-1.8s6.5.6 9 1.8v-14C18.5 3.6 14.5 3 12 3z" 
      stroke={PALETTE.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 3v14.7" stroke={PALETTE.accent} strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M7 7.5h3M7 10.5h3M7 13.5h2" stroke={PALETTE.accent} strokeWidth="1.2" strokeLinecap="round" opacity="0.45"/>
    <path d="M14 7.5h3M14 10.5h3M14 13.5h2" stroke={PALETTE.accent} strokeWidth="1.2" strokeLinecap="round" opacity="0.45"/>
  </svg>
);

const PromptCard = ({ prompt, onInsert, onToggleFavorite, isExpanded, onToggleExpand }) => {
  const cat = CATEGORIES.find(c => c.id === prompt.category);
  const CatIcon = cat?.icon || Sparkles;

  return (
    <div
      style={{
        background: isExpanded ? PALETTE.surface : PALETTE.surface,
        border: `1px solid ${isExpanded ? PALETTE.borderHover : PALETTE.border}`,
        borderRadius: 14,
        padding: "16px 18px",
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        boxShadow: isExpanded ? `0 2px 12px ${PALETTE.shadow}` : "none",
      }}
      onClick={onToggleExpand}
      onMouseEnter={e => {
        if (!isExpanded) {
          e.currentTarget.style.borderColor = PALETTE.borderHover;
          e.currentTarget.style.boxShadow = `0 2px 8px ${PALETTE.shadow}`;
        }
      }}
      onMouseLeave={e => {
        if (!isExpanded) {
          e.currentTarget.style.borderColor = PALETTE.border;
          e.currentTarget.style.boxShadow = "none";
        }
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, width: 3, height: "100%",
        background: cat?.color || PALETTE.accent,
        borderRadius: "3px 0 0 3px",
        opacity: isExpanded ? 1 : 0.35,
        transition: "opacity 0.25s ease",
      }} />

      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: `${cat?.color}10`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, marginTop: 1,
        }}>
          <CatIcon size={16} color={cat?.color} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{
              color: PALETTE.textPrimary, fontFamily: "'Cormorant Handgloves', sans-serif", fontWeight: 600,
              fontSize: 14, letterSpacing: "-0.01em",
            }}>{prompt.title}</span>
            <button
              onClick={e => { e.stopPropagation(); onToggleFavorite(prompt.id); }}
              style={{
                background: "none", border: "none", cursor: "pointer", padding: 4,
                display: "flex", alignItems: "center", transition: "transform 0.2s ease",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.2)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <Heart
                size={15}
                color={prompt.isFavorite ? PALETTE.warmRed : PALETTE.textMuted}
                fill={prompt.isFavorite ? PALETTE.warmRed : "none"}
              />
            </button>
          </div>

          <p style={{
            color: PALETTE.textSecondary, fontSize: 12.5, lineHeight: 1.5,
            fontFamily: "'Cormorant Handgloves', sans-serif", margin: 0,
          }}>{prompt.preview}</p>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <span style={{
              fontSize: 11, color: PALETTE.textMuted,
              fontFamily: "'Cormorant Handgloves', sans-serif",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              <Star size={10} fill={PALETTE.textMuted} color={PALETTE.textMuted} />
              {prompt.saves.toLocaleString()} saves
            </span>
            <span style={{
              fontSize: 10, color: cat?.color, background: `${cat?.color}10`,
              padding: "2px 8px", borderRadius: 20,
              fontFamily: "'Cormorant Handgloves', sans-serif", fontWeight: 500,
            }}>{cat?.label}</span>
          </div>

          <div style={{
            maxHeight: isExpanded ? 300 : 0,
            opacity: isExpanded ? 1 : 0,
            overflow: "hidden",
            transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          }}>
            <div style={{
              marginTop: 14, padding: 14,
              background: PALETTE.surfaceAlt,
              borderRadius: 10,
              border: `1px solid ${PALETTE.border}`,
            }}>
              <span style={{
                fontSize: 10, color: PALETTE.textMuted, fontFamily: "'Cormorant Handgloves', sans-serif",
                textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600,
              }}>Full Prompt Preview</span>
              <p style={{
                color: PALETTE.textSecondary, fontSize: 12, lineHeight: 1.6,
                fontFamily: "'Cormorant Handgloves', sans-serif", margin: "8px 0 0 0",
                whiteSpace: "pre-wrap",
                maxHeight: 100, overflowY: "auto",
              }}>{prompt.fullPrompt}</p>
            </div>
            <button
              onClick={e => { e.stopPropagation(); onInsert(prompt.fullPrompt); }}
              style={{
                marginTop: 10, width: "100%", padding: "10px 16px",
                background: cat?.color,
                border: "none", borderRadius: 10, cursor: "pointer",
                color: "#fff", fontFamily: "'Cormorant Handgloves', sans-serif", fontWeight: 700,
                fontSize: 13, letterSpacing: "-0.01em",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Insert into chat <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function PromptLibrary() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [sentMessages, setSentMessages] = useState([]);
  const [prompts, setPrompts] = useState(PROMPTS_DATA);
  const [insertFlash, setInsertFlash] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPrompt, setNewPrompt] = useState({ title: "", preview: "", fullPrompt: "", category: "coding" });
  const inputRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 200) + "px";
    }
  }, [chatInput]);

  const toggleFavorite = (id) => {
    setPrompts(prev => prev.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p));
  };

  const insertPrompt = (text) => {
    setChatInput(text);
    setIsOpen(false);
    setExpandedId(null);
    setInsertFlash(true);
    setTimeout(() => {
      setInsertFlash(false);
      inputRef.current?.focus();
    }, 600);
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setSentMessages(prev => [...prev, chatInput.trim()]);
    setChatInput("");
  };

  const addPrompt = () => {
    if (!newPrompt.title.trim() || !newPrompt.fullPrompt.trim()) return;
    const created = {
      id: Date.now(),
      category: newPrompt.category,
      title: newPrompt.title.trim(),
      preview: newPrompt.preview.trim() || newPrompt.fullPrompt.trim().slice(0, 100) + "...",
      fullPrompt: newPrompt.fullPrompt.trim(),
      saves: 0,
      isFavorite: false,
    };
    setPrompts(prev => [created, ...prev]);
    setNewPrompt({ title: "", preview: "", fullPrompt: "", category: "coding" });
    setShowAddForm(false);
  };

  const filtered = prompts.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.preview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFav = !showFavoritesOnly || p.isFavorite;
    return matchesCategory && matchesSearch && matchesFav;
  });

  const favCount = prompts.filter(p => p.isFavorite).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Handgloves:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; margin: 0; padding: 0; background: ${PALETTE.bg}; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.2); }

        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes inputFlash {
          0% { border-color: ${PALETTE.accent}66; box-shadow: 0 0 20px ${PALETTE.accent}15; }
          100% { border-color: ${PALETTE.border}; box-shadow: none; }
        }
        @keyframes cardStagger {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{
        width: "100%", height: "100vh",
        margin: "0 auto",
        background: PALETTE.bg,
        display: "flex", flexDirection: "column",
        position: "relative", overflow: "hidden",
        fontFamily: "'Cormorant Handgloves', sans-serif",
        borderRadius: 0,
        border: "none",
      }}>
        {/* Header */}
        <div style={{
          padding: "16px 24px",
          borderBottom: `1px solid ${PALETTE.border}`,
          background: PALETTE.surface,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CodexLogo size={26} />
            <span style={{
              fontFamily: "'Cormorant Handgloves', sans-serif", fontWeight: 700,
              fontSize: 17, color: PALETTE.textPrimary, letterSpacing: "-0.03em",
            }}>Nova</span>
          </div>
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 720, margin: "0 auto" }}>
            <div style={{
              alignSelf: "flex-start", maxWidth: "80%",
              padding: "14px 18px", borderRadius: "4px 16px 16px 16px",
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.border}`,
              boxShadow: `0 1px 3px ${PALETTE.shadow}`,
            }}>
              <p style={{
                color: PALETTE.textSecondary, fontSize: 14, lineHeight: 1.6,
                fontFamily: "'Cormorant Handgloves', sans-serif",
              }}>
                Welcome back. How can I help you today? Try opening the <strong style={{ color: PALETTE.accent }}>Prompt Library</strong> to get started with a template.
              </p>
            </div>

            {sentMessages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: "flex-end", maxWidth: "80%",
                padding: "14px 18px", borderRadius: "16px 4px 16px 16px",
                background: PALETTE.surfaceAlt,
                border: `1px solid ${PALETTE.border}`,
                animation: "fadeIn 0.3s ease",
              }}>
                <p style={{
                  color: PALETTE.textPrimary, fontSize: 14, lineHeight: 1.6,
                  fontFamily: "'Cormorant Handgloves', sans-serif",
                  whiteSpace: "pre-wrap",
                }}>{msg}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Input area */}
        <div style={{
          padding: "16px 24px 20px",
          background: PALETTE.bg,
        }}>
          <div style={{
            display: "flex", alignItems: "flex-end", gap: 10,
            background: PALETTE.surface,
            border: `1px solid ${insertFlash ? `${PALETTE.accent}66` : PALETTE.border}`,
            borderRadius: 16, padding: "12px 16px",
            transition: "border-color 0.5s ease, box-shadow 0.5s ease",
            boxShadow: insertFlash ? `0 0 20px ${PALETTE.accent}12` : `0 1px 4px ${PALETTE.shadow}`,
            animation: insertFlash ? "inputFlash 0.6s ease forwards" : "none",
            maxWidth: 720, margin: "0 auto", width: "100%",
          }}>
            <button
              onClick={() => setIsOpen(true)}
              style={{
                width: 34, height: 34, borderRadius: 10,
                background: isOpen ? `${PALETTE.accent}10` : PALETTE.surfaceAlt,
                border: `1px solid ${isOpen ? `${PALETTE.accent}25` : PALETTE.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", flexShrink: 0, transition: "all 0.2s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `${PALETTE.accent}10`;
                e.currentTarget.style.borderColor = `${PALETTE.accent}25`;
              }}
              onMouseLeave={e => {
                if (!isOpen) {
                  e.currentTarget.style.background = PALETTE.surfaceAlt;
                  e.currentTarget.style.borderColor = PALETTE.border;
                }
              }}
              title="Prompt Library"
            >
              <BookOpen size={15} color={isOpen ? PALETTE.accent : PALETTE.textSecondary} />
            </button>

            <textarea
              ref={inputRef}
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Message Nova..."
              rows={1}
              style={{
                flex: 1, background: "none", border: "none", outline: "none",
                color: PALETTE.textPrimary, fontSize: 14, fontFamily: "'Cormorant Handgloves', sans-serif",
                resize: "none", lineHeight: 1.5, maxHeight: 200, overflowY: "auto",
              }}
            />

            <button onClick={sendMessage} style={{
              width: 34, height: 34, borderRadius: 10,
              background: chatInput ? PALETTE.accent : PALETTE.surfaceAlt,
              border: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: chatInput ? "pointer" : "default", flexShrink: 0,
              transition: "all 0.2s ease",
            }}>
              <Send size={15} color={chatInput ? "#fff" : PALETTE.textMuted} />
            </button>
          </div>
          <p style={{
            textAlign: "center", fontSize: 10.5, color: PALETTE.textMuted,
            marginTop: 10, fontFamily: "'Cormorant Handgloves', sans-serif",
            maxWidth: 720, margin: "10px auto 0",
          }}>
            Click the <BookOpen size={10} style={{ display: "inline", verticalAlign: "middle", margin: "0 2px" }} /> icon to browse saved prompts
          </p>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div
            style={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,0.15)",
              backdropFilter: "blur(2px)",
              animation: "fadeIn 0.25s ease",
              zIndex: 10,
            }}
            onClick={() => { setIsOpen(false); setExpandedId(null); setShowAddForm(false); }}
          />
        )}

        {/* Library Panel */}
        {isOpen && (
          <div
            ref={panelRef}
            style={{
              position: "absolute", top: 0, right: 0, bottom: 0,
              width: "min(420px, 85%)",
              background: PALETTE.bg,
              borderLeft: `1px solid ${PALETTE.border}`,
              zIndex: 20,
              display: "flex", flexDirection: "column",
              animation: "slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              boxShadow: `-8px 0 30px rgba(0,0,0,0.08)`,
            }}
          >
            <div style={{
              padding: "20px 22px 16px",
              borderBottom: `1px solid ${PALETTE.border}`,
              background: PALETTE.surface,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: `${PALETTE.accent}10`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px solid ${PALETTE.accent}15`,
                  }}>
                    <Library size={16} color={PALETTE.accent} />
                  </div>
                  <div>
                    <h2 style={{
                      fontFamily: "'Cormorant Handgloves', sans-serif", fontWeight: 700,
                      fontSize: 17, color: PALETTE.textPrimary, letterSpacing: "-0.02em",
                    }}>Prompt Library</h2>
                    <span style={{ fontSize: 11, color: PALETTE.textMuted }}>
                      {filtered.length} prompts available
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    style={{
                      width: 30, height: 30, borderRadius: 8,
                      background: showAddForm ? `${PALETTE.accent}10` : PALETTE.surfaceAlt,
                      border: showAddForm ? `1px solid ${PALETTE.accent}20` : `1px solid ${PALETTE.border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer", transition: "all 0.2s ease",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = showAddForm ? `${PALETTE.accent}15` : "rgba(0,0,0,0.04)"}
                    onMouseLeave={e => e.currentTarget.style.background = showAddForm ? `${PALETTE.accent}10` : PALETTE.surfaceAlt}
                    title="Add new prompt"
                  >
                    <Plus size={15} color={showAddForm ? PALETTE.accent : PALETTE.textSecondary} />
                  </button>
                  <button
                    onClick={() => { setIsOpen(false); setExpandedId(null); setShowAddForm(false); }}
                    style={{
                      width: 30, height: 30, borderRadius: 8,
                      background: PALETTE.surfaceAlt, border: `1px solid ${PALETTE.border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer", transition: "all 0.2s ease",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.04)"}
                    onMouseLeave={e => e.currentTarget.style.background = PALETTE.surfaceAlt}
                  >
                    <X size={15} color={PALETTE.textSecondary} />
                  </button>
                </div>
              </div>

              {/* Add Prompt Form */}
              {showAddForm && (
                <div style={{
                  marginBottom: 14, padding: 16,
                  background: PALETTE.surface,
                  border: `1px solid ${PALETTE.accent}18`,
                  borderRadius: 12,
                  animation: "fadeIn 0.2s ease",
                  boxShadow: `0 2px 8px ${PALETTE.shadow}`,
                }}>
                  <span style={{
                    fontSize: 11, fontWeight: 600, color: PALETTE.accent,
                    fontFamily: "'Cormorant Handgloves', sans-serif",
                    textTransform: "uppercase", letterSpacing: "0.06em",
                    marginBottom: 12, display: "block",
                  }}>New Prompt</span>

                  <input
                    value={newPrompt.title}
                    onChange={e => setNewPrompt(p => ({ ...p, title: e.target.value }))}
                    placeholder="Prompt title"
                    style={{
                      width: "100%", padding: "8px 12px", marginBottom: 8,
                      background: PALETTE.surfaceAlt, border: `1px solid ${PALETTE.border}`,
                      borderRadius: 8, color: PALETTE.textPrimary, fontSize: 13,
                      fontFamily: "'Cormorant Handgloves', sans-serif", outline: "none",
                    }}
                  />

                  <input
                    value={newPrompt.preview}
                    onChange={e => setNewPrompt(p => ({ ...p, preview: e.target.value }))}
                    placeholder="Short description (optional)"
                    style={{
                      width: "100%", padding: "8px 12px", marginBottom: 8,
                      background: PALETTE.surfaceAlt, border: `1px solid ${PALETTE.border}`,
                      borderRadius: 8, color: PALETTE.textPrimary, fontSize: 13,
                      fontFamily: "'Cormorant Handgloves', sans-serif", outline: "none",
                    }}
                  />

                  <textarea
                    value={newPrompt.fullPrompt}
                    onChange={e => setNewPrompt(p => ({ ...p, fullPrompt: e.target.value }))}
                    placeholder="Full prompt text..."
                    rows={3}
                    style={{
                      width: "100%", padding: "8px 12px", marginBottom: 10,
                      background: PALETTE.surfaceAlt, border: `1px solid ${PALETTE.border}`,
                      borderRadius: 8, color: PALETTE.textPrimary, fontSize: 13,
                      fontFamily: "'Cormorant Handgloves', sans-serif", outline: "none",
                      resize: "vertical", lineHeight: 1.5,
                    }}
                  />

                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    {CATEGORIES.filter(c => c.id !== "all").map(cat => {
                      const isSelected = newPrompt.category === cat.id;
                      const CatIcon = cat.icon;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setNewPrompt(p => ({ ...p, category: cat.id }))}
                          style={{
                            display: "flex", alignItems: "center", gap: 5,
                            padding: "5px 10px", borderRadius: 16,
                            background: isSelected ? `${cat.color}10` : PALETTE.surface,
                            border: `1px solid ${isSelected ? `${cat.color}30` : PALETTE.border}`,
                            cursor: "pointer", transition: "all 0.2s ease",
                          }}
                        >
                          <CatIcon size={11} color={isSelected ? cat.color : PALETTE.textMuted} />
                          <span style={{
                            fontSize: 11, fontWeight: 500,
                            color: isSelected ? cat.color : PALETTE.textSecondary,
                            fontFamily: "'Cormorant Handgloves', sans-serif",
                          }}>{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={addPrompt}
                      style={{
                        flex: 1, padding: "9px 16px",
                        background: PALETTE.accent,
                        border: "none", borderRadius: 8, cursor: "pointer",
                        color: "#fff", fontFamily: "'Cormorant Handgloves', sans-serif",
                        fontWeight: 600, fontSize: 12,
                        opacity: newPrompt.title.trim() && newPrompt.fullPrompt.trim() ? 1 : 0.4,
                        transition: "opacity 0.2s ease",
                      }}
                    >
                      Save Prompt
                    </button>
                    <button
                      onClick={() => { setShowAddForm(false); setNewPrompt({ title: "", preview: "", fullPrompt: "", category: "coding" }); }}
                      style={{
                        padding: "9px 16px",
                        background: PALETTE.surfaceAlt,
                        border: `1px solid ${PALETTE.border}`, borderRadius: 8, cursor: "pointer",
                        color: PALETTE.textSecondary, fontFamily: "'Cormorant Handgloves', sans-serif",
                        fontWeight: 500, fontSize: 12,
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                background: PALETTE.surfaceAlt,
                border: `1px solid ${PALETTE.border}`,
                borderRadius: 11, padding: "0 14px", height: 40,
              }}>
                <Search size={15} color={PALETTE.textMuted} />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search prompts..."
                  style={{
                    flex: 1, background: "none", border: "none", outline: "none",
                    color: PALETTE.textPrimary, fontSize: 13, fontFamily: "'Cormorant Handgloves', sans-serif",
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: 2 }}
                  >
                    <X size={13} color={PALETTE.textMuted} />
                  </button>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                <button
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "5px 12px", borderRadius: 20,
                    background: showFavoritesOnly ? `${PALETTE.warmRed}10` : PALETTE.surfaceAlt,
                    border: `1px solid ${showFavoritesOnly ? `${PALETTE.warmRed}25` : PALETTE.border}`,
                    cursor: "pointer", transition: "all 0.2s ease",
                  }}
                >
                  <Heart size={12}
                    color={showFavoritesOnly ? PALETTE.warmRed : PALETTE.textSecondary}
                    fill={showFavoritesOnly ? PALETTE.warmRed : "none"}
                  />
                  <span style={{
                    fontSize: 12, fontWeight: 500,
                    color: showFavoritesOnly ? PALETTE.warmRed : PALETTE.textSecondary,
                    fontFamily: "'Cormorant Handgloves', sans-serif",
                  }}>Favorites ({favCount})</span>
                </button>
              </div>
            </div>

            <div style={{
              padding: "12px 22px",
              display: "flex", gap: 6, flexWrap: "wrap",
              borderBottom: `1px solid ${PALETTE.border}`,
              background: PALETTE.surface,
            }}>
              {CATEGORIES.map(cat => {
                const CatIcon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      padding: "6px 12px", borderRadius: 20, whiteSpace: "nowrap",
                      background: isActive ? `${cat.color}10` : PALETTE.surface,
                      border: `1px solid ${isActive ? `${cat.color}25` : PALETTE.border}`,
                      cursor: "pointer", transition: "all 0.2s ease",
                    }}
                  >
                    <CatIcon size={12} color={isActive ? cat.color : PALETTE.textMuted} />
                    <span style={{
                      fontSize: 12, fontWeight: 500,
                      color: isActive ? cat.color : PALETTE.textSecondary,
                      fontFamily: "'Cormorant Handgloves', sans-serif",
                    }}>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((prompt, i) => (
                <div key={prompt.id} style={{ animation: `cardStagger 0.3s ease ${i * 0.04}s both` }}>
                  <PromptCard
                    prompt={prompt}
                    onInsert={insertPrompt}
                    onToggleFavorite={toggleFavorite}
                    isExpanded={expandedId === prompt.id}
                    onToggleExpand={() => setExpandedId(expandedId === prompt.id ? null : prompt.id)}
                  />
                </div>
              ))}
              {filtered.length === 0 && (
                <div style={{
                  textAlign: "center", padding: "40px 20px",
                  color: PALETTE.textMuted, fontSize: 13,
                }}>
                  <Search size={24} style={{ marginBottom: 10, opacity: 0.4 }} />
                  <p>No prompts found</p>
                  <p style={{ fontSize: 11, marginTop: 4 }}>Try a different search or category</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
