import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, BarChart3, Layout, MousePointer2 } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main style={{ position: 'relative' }}>
      <Navbar />
      
      {/* Hero Section */}
      <section style={{ 
        padding: '160px 0 100px', 
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        <div className="glow-purple" style={{ top: '10%', left: '10%' }}></div>
        <div className="glow-blue" style={{ bottom: '10%', right: '10%' }}></div>
        
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="animate-fade-in" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: 'rgba(139, 92, 246, 0.1)', borderRadius: '100px', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '32px' }}>
            <span style={{ color: 'var(--accent-purple)', fontSize: '0.85rem', fontWeight: 600 }}>v1.0 is now live</span>
            <div style={{ width: '1px', height: '12px', backgroundColor: 'rgba(139, 92, 246, 0.3)' }}></div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>AI Audits redefined</span>
          </div>
          
          <h1 className="animate-fade-in" style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', lineHeight: '1.1', marginBottom: '24px', maxWidth: '900px', margin: '0 auto 24px' }}>
            Transform your product with <span className="gradient-text">AI UX Audits</span>
          </h1>
          
          <p className="animate-fade-in" style={{ color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6' }}>
            Upload a screenshot and let our advanced Gemini Vision AI identify UX issues, visual hierarchy flaws, and conversion blockers in seconds.
          </p>
          
          <div className="animate-fade-in" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link href="/dashboard" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Analyze for free <ArrowRight size={20} />
            </Link>
            <Link href="#features" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              View Features
            </Link>
          </div>

          {/* Demo Preview Mockup */}
          <div className="animate-fade-in" style={{ 
            marginTop: '80px', 
            perspective: '1000px', 
            display: 'flex', 
            justifyContent: 'center' 
          }}>
            <div className="glass" style={{ 
              width: '100%', 
              maxWidth: '1000px', 
              height: '500px', 
              transform: 'rotateX(5deg)', 
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }}></div>
              </div>
              <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
                <Layout size={48} opacity={0.3} />
                <p style={{ color: 'var(--text-secondary)' }}>Dashboard Preview Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding" style={{ backgroundColor: 'var(--bg-accent)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Everything you need for <span className="gradient-text">Flawless UX</span></h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Our AI engine analyzes every detail of your UI to ensure it meets modern standards.</p>
          </div>
          
          <div className="grid-cols-3">
            {[
              { icon: <BarChart3 color="var(--accent-purple)" />, title: "UX Scoring", desc: "Get an objective score out of 100 based on industry-standard heuristics." },
              { icon: <Layout color="var(--accent-blue)" />, title: "Visual Hierarchy", desc: "Understand how users scan your page and where their attention goes." },
              { icon: <MousePointer2 color="var(--accent-purple)" />, title: "CTA Analysis", desc: "Ensure your primary actions are visible and compelling to users." },
              { icon: <Zap color="var(--accent-blue)" />, title: "Fast Insights", desc: "No more long workshops. Get actionable feedback in under 15 seconds." },
              { icon: <ShieldCheck color="var(--accent-purple)" />, title: "Accessibility Audit", desc: "Check contrast ratios and design patterns for inclusive experiences." },
              { icon: <CheckCircle2 color="var(--accent-blue)" />, title: "Exportable Reports", desc: "Generate premium PDF reports to share with stakeholders or developers." },
            ].map((f, i) => (
              <div key={i} className="glass" style={{ padding: '32px', transition: 'var(--transition-smooth)' }}>
                <div style={{ marginBottom: '20px' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '12px', fontSize: '1.25rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Simple, <span className="gradient-text">Transparent</span> Pricing</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Choose a plan that fits your workflow.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="glass" style={{ padding: '40px', position: 'relative' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Starter</h3>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>$0 <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span></div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> 3 AI Audits per month</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> Basic visual hierarchy</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> Community support</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center', opacity: 0.5 }}><CheckCircle2 size={18} /> PDF Export</li>
              </ul>
              <Link href="/dashboard" className="btn-secondary" style={{ width: '100%' }}>Get Started</Link>
            </div>

            <div className="glass" style={{ padding: '40px', border: '2px solid var(--accent-purple)', transform: 'scale(1.05)', zIndex: 1 }}>
              <div style={{ position: 'absolute', top: '-15px', right: '20px', backgroundColor: 'var(--accent-purple)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>POPULAR</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Pro</h3>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>$29 <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span></div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> Unlimited AI Audits</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> Advanced accessibility audit</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> Priority processing</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle2 size={18} color="#27c93f" /> PDF Export & Sharing</li>
              </ul>
              <Link href="/dashboard" className="btn-primary" style={{ width: '100%' }}>Upgrade Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-accent)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Common <span className="gradient-text">Questions</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { q: "How accurate is the AI UX Audit?", a: "Our system uses Google's Gemini 1.5 Vision model, trained on thousands of high-converting UI designs and UX best practices." },
              { q: "Can I use it for mobile apps?", a: "Yes! Simply upload a mobile screenshot, and the AI will analyze it based on mobile-first UX guidelines." },
              { q: "Is there a free trial?", a: "We offer a Starter plan that gives you 3 free audits per month forever. No credit card required." }
            ].map((item, i) => (
              <div key={i} className="glass" style={{ padding: '24px' }}>
                <h4 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>{item.q}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
