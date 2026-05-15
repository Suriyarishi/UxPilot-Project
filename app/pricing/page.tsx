import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Zap } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  return (
    <main>
      <Navbar />
      
      <section style={{ padding: '160px 0 100px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Choose your <span className="gradient-text">Plan</span></h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              Scale your UX audits with our flexible pricing. No hidden fees, just pure AI power.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '1100px', margin: '0 auto' }}>
            {/* Free Plan */}
            <div className="glass" style={{ padding: '48px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Starter</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>Perfect for side projects</p>
              <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '32px' }}>$0 <span style={{ fontSize: '1.1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span></div>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, marginBottom: '48px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> 3 AI Audits per month</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Basic visual hierarchy</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Community support</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', opacity: 0.3 }}><CheckCircle2 size={20} /> PDF Export</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', opacity: 0.3 }}><CheckCircle2 size={20} /> Priority processing</li>
              </ul>
              
              <Link href="/login" className="btn-secondary" style={{ width: '100%' }}>Get Started Free</Link>
            </div>

            {/* Pro Plan */}
            <div className="glass" style={{ padding: '48px', border: '2px solid var(--accent-purple)', position: 'relative', display: 'flex', flexDirection: 'column', transform: 'scale(1.05)', zIndex: 1, backgroundColor: 'rgba(139, 92, 246, 0.05)' }}>
              <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--accent-purple)', padding: '4px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>MOST POPULAR</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Pro Professional</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>For active designers & teams</p>
              <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '32px' }}>$29 <span style={{ fontSize: '1.1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span></div>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, marginBottom: '48px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Unlimited AI Audits</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Advanced accessibility audit</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Priority processing</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> PDF Export & Sharing</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Custom Branding</li>
              </ul>
              
              <button className="btn-primary" style={{ width: '100%' }}>Upgrade to Pro</button>
            </div>

            {/* Business Plan */}
            <div className="glass" style={{ padding: '48px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Enterprise</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>Custom solutions for agencies</p>
              <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '32px' }}>$99 <span style={{ fontSize: '1.1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span></div>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, marginBottom: '48px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Everything in Pro</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Team collaboration (5 seats)</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> API Access</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Dedicated Account Manager</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#27c93f" /> Custom AI Training</li>
              </ul>
              
              <button className="btn-secondary" style={{ width: '100%' }}>Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
