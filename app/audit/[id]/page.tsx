"use client";

import { 
  ArrowLeft, 
  Download, 
  Share2, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Type,
  Layout,
  MousePointer2,
  Eye,
  Palette,
  Layers
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function AuditResult() {
  const router = useRouter();
  const params = useParams();
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (params.id === "new-audit") {
      const stored = localStorage.getItem("lastAuditResult");
      if (stored) {
        setResult(JSON.parse(stored));
      }
    } else {
      // Mock data for demo purposes
      setResult({
        score: 84,
        hierarchy: [
          "The primary headline is well-positioned but lacks sufficient weight.",
          "Secondary information competes too much with the main hero section.",
          "The user's eye is drawn to the image before the value proposition."
        ],
        cta: [
          "The 'Get Started' button has good contrast but could be larger.",
          "Secondary CTAs in the header are distracting from the main conversion goal.",
          "Lack of hover state feedback makes the button feel non-interactive."
        ],
        typography: [
          "Font pairings are modern and professional.",
          "Line height in body text is slightly tight, affecting readability.",
          "H2 headings are too similar in size to H1."
        ],
        accessibility: [
          "Button text contrast is within AAA standards.",
          "Form inputs lack explicit labels (rely on placeholders).",
          "Focus states are missing for keyboard navigation."
        ],
        suggestions: [
          "Increase font size of the main CTA by 2px.",
          "Add a subtle drop shadow to the primary button for better depth.",
          "Use more white space between the hero and features section."
        ]
      });
    }
  }, [params.id]);

  if (!result) return <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', paddingBottom: '80px' }}>
      <header className="glass" style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 100, 
        padding: '16px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 0,
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => router.back()} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            <ArrowLeft size={20} />
          </button>
          <h2 style={{ fontSize: '1.1rem' }}>Audit: Landing Page V2</h2>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <Share2 size={16} /> Share
          </button>
          <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <Download size={16} /> Export PDF
          </button>
        </div>
      </header>

      <main className="container" style={{ marginTop: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px' }}>
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {/* Score Overview */}
            <section className="glass" style={{ padding: '40px', display: 'flex', alignItems: 'center', gap: '40px', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))' }}>
              <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="120" height="120" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle 
                    cx="50" cy="50" r="45" fill="none" 
                    stroke="url(#grad)" strokeWidth="8" 
                    strokeDasharray="283" 
                    strokeDashoffset={283 - (283 * result.score) / 100}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--accent-purple)" />
                      <stop offset="100%" stopColor="var(--accent-blue)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800 }}>{result.score}</span>
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Great Job!</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  Your UI is performant and follows most UX best practices. There are a few minor optimizations that could boost your conversion rate.
                </p>
              </div>
            </section>

            {/* Detailed Analysis */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {[
                { icon: <Layout />, title: "Visual Hierarchy", items: result.hierarchy, color: "#8b5cf6" },
                { icon: <MousePointer2 />, title: "CTA Visibility", items: result.cta, color: "#3b82f6" },
                { icon: <Type />, title: "Typography", items: result.typography, color: "#ec4899" },
                { icon: <Eye />, title: "Accessibility", items: result.accessibility, color: "#10b981" },
              ].map((section, i) => (
                <div key={i} className="glass" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ color: section.color }}>{section.icon}</div>
                    <h4 style={{ fontSize: '1.1rem' }}>{section.title}</h4>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {section.items.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        <div style={{ marginTop: '4px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: section.color }}></div>
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Improvement Suggestions */}
            <section className="glass" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <CheckCircle2 color="#27c93f" />
                <h4 style={{ fontSize: '1.25rem' }}>Actionable Suggestions</h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {result.suggestions.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: '16px', padding: '16px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(39, 201, 63, 0.1)', color: '#27c93f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>{i + 1}</div>
                    <p style={{ fontSize: '0.95rem' }}>{s}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar / Image Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass" style={{ padding: '12px', overflow: 'hidden' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '12px', opacity: 0.7 }}>Analyzed Screenshot</h4>
              <div style={{ 
                width: '100%', 
                height: '400px', 
                backgroundColor: 'rgba(255,255,255,0.02)', 
                borderRadius: '8px',
                backgroundImage: 'url("https://via.placeholder.com/400x800")',
                backgroundSize: 'cover',
                backgroundPosition: 'top'
              }}></div>
            </div>

            <div className="glass" style={{ padding: '24px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '16px' }}>Quick Stats</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ opacity: 0.6 }}>Clutter Level</span>
                  <span style={{ color: '#ffbd2e' }}>Medium</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ opacity: 0.6 }}>Contrast Ratio</span>
                  <span style={{ color: '#27c93f' }}>Passed</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ opacity: 0.6 }}>Mobile Responsive</span>
                  <span style={{ color: '#27c93f' }}>Yes</span>
                </div>
              </div>
            </div>

            <div className="glass" style={{ padding: '24px', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '12px' }}>Need a deep dive?</h4>
              <p style={{ fontSize: '0.85rem', opacity: 0.7, lineHeight: '1.5', marginBottom: '16px' }}>
                Our Pro plan includes full accessibility audits and heatmaps.
              </p>
              <button className="btn-primary" style={{ width: '100%', fontSize: '0.85rem' }}>Upgrade to Pro</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
