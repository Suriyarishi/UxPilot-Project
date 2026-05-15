"use client";

import { useState } from "react";
import { Check, HelpCircle, ShieldCheck, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "FREE",
      price: "0",
      description: "Perfect for exploring",
      features: [
        "2 UX audits per day",
        "Screenshot upload",
        "Basic UX score",
        "Limited AI suggestions",
        "Community support"
      ],
      cta: "Start Free",
      style: "minimal"
    },
    {
      name: "BASIC",
      price: isYearly ? "39" : "49",
      description: "Most Popular",
      features: [
        "Unlimited UX audits",
        "Advanced UX suggestions",
        "CTA analysis",
        "Accessibility insights",
        "Export PDF reports",
        "Faster AI processing"
      ],
      cta: "Upgrade Now",
      style: "highlighted",
      badge: "Most Popular"
    },
    {
      name: "PRO",
      price: isYearly ? "159" : "199",
      description: "For teams & power users",
      features: [
        "Everything in Basic",
        "Competitor UX comparison",
        "AI redesign suggestions",
        "Priority support",
        "Team workspace",
        "Advanced UX analytics"
      ],
      cta: "Go Pro",
      style: "futuristic"
    }
  ];

  const faqs = [
    { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time from your billing settings. You will continue to have access until the end of your billing period." },
    { q: "Is the free plan really free?", a: "Absolutely! Our free plan is free forever and gives you 2 high-quality AI audits every single day." },
    { q: "Which AI model powers the analysis?", a: "We use a fine-tuned version of Google's Gemini 1.5 Pro Vision, specifically optimized for UX and UI analysis." },
    { q: "Can I upgrade later?", a: "Yes, you can upgrade or downgrade your plan at any time. The changes will be reflected in your next billing cycle." }
  ];

  return (
    <section id="pricing" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="glow-purple" style={{ top: '20%', left: '-10%', opacity: 0.1 }}></div>
      <div className="glow-blue" style={{ bottom: '20%', right: '-10%', opacity: 0.1 }}></div>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Simple Pricing for <span className="gradient-text">Every Creator</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Start free and upgrade when you need deeper UX insights.
          </p>

          {/* Toggle Switch */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '16px', 
            marginTop: '40px' 
          }}>
            <span style={{ fontSize: '0.9rem', color: !isYearly ? 'white' : 'var(--text-secondary)', fontWeight: !isYearly ? 600 : 400 }}>Monthly</span>
            <div 
              onClick={() => setIsYearly(!isYearly)}
              style={{ 
                width: '56px', 
                height: '28px', 
                backgroundColor: 'rgba(255,255,255,0.1)', 
                borderRadius: '100px', 
                padding: '4px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'var(--transition-smooth)'
              }}
            >
              <motion.div 
                animate={{ x: isYearly ? 28 : 0 }}
                style={{ width: '20px', height: '20px', backgroundColor: 'var(--accent-purple)', borderRadius: '50%' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.9rem', color: isYearly ? 'white' : 'var(--text-secondary)', fontWeight: isYearly ? 600 : 400 }}>Yearly</span>
              <span style={{ 
                fontSize: '0.7rem', 
                padding: '2px 8px', 
                backgroundColor: 'rgba(39, 201, 63, 0.1)', 
                color: '#27c93f', 
                borderRadius: '10px',
                fontWeight: 600
              }}>-20%</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px', 
          alignItems: 'stretch',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass"
              style={{ 
                padding: '40px', 
                display: 'flex', 
                flexDirection: 'column',
                position: 'relative',
                border: plan.style === 'highlighted' ? 'none' : '1px solid var(--glass-border)',
                background: plan.style === 'futuristic' ? 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)' : 'var(--glass-bg)',
                boxShadow: plan.style === 'highlighted' ? '0 0 40px rgba(124, 58, 237, 0.2)' : 'none'
              }}
            >
              {plan.style === 'highlighted' && (
                <div style={{ 
                  position: 'absolute', 
                  inset: '-2px', 
                  background: 'linear-gradient(135deg, #7c3aed, #2563eb)', 
                  zIndex: -1, 
                  borderRadius: '22px',
                  opacity: 0.8
                }} />
              )}
              
              {plan.badge && (
                <div style={{ 
                  position: 'absolute', 
                  top: '-14px', 
                  left: '50%', 
                  transform: 'translateX(-50%)', 
                  backgroundColor: 'var(--accent-purple)', 
                  padding: '4px 16px', 
                  borderRadius: '20px', 
                  fontSize: '0.8rem', 
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(124, 58, 237, 0.4)'
                }}>
                  {plan.badge}
                </div>
              )}

              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: plan.style === 'highlighted' ? 'white' : 'var(--text-secondary)' }}>{plan.name}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
                <span style={{ fontSize: '3rem', fontWeight: 800 }}>₹{plan.price}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>/month</span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, marginBottom: '40px' }}>
                {plan.features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                    <div style={{ 
                      backgroundColor: plan.style === 'highlighted' ? 'rgba(255,255,255,0.1)' : 'rgba(124, 58, 237, 0.1)',
                      borderRadius: '50%',
                      padding: '2px',
                      marginTop: '2px'
                    }}>
                      <Check size={14} color={plan.style === 'highlighted' ? 'white' : 'var(--accent-purple)'} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={plan.style === 'highlighted' ? 'btn-primary' : 'btn-secondary'} style={{ 
                width: '100%', 
                padding: '16px',
                backgroundColor: plan.style === 'minimal' ? 'transparent' : undefined,
                border: plan.style === 'minimal' ? '1px solid var(--glass-border)' : undefined
              }}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust Section */}
        <div style={{ 
          marginTop: '80px', 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '48px', 
          flexWrap: 'wrap',
          opacity: 0.6
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={20} />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Secure payments</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={20} />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Powered by AI</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star size={20} />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Loved by designers & founders</span>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: '120px', maxWidth: '800px', margin: '120px auto 0' }}>
          <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '48px' }}>Frequently Asked <span className="gradient-text">Questions</span></h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="glass" style={{ padding: '24px', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <HelpCircle size={20} color="var(--accent-purple)" style={{ marginTop: '4px' }} />
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{faq.q}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .gradient-border {
          position: relative;
        }
        .gradient-border::before {
          content: "";
          position: absolute;
          inset: -1px;
          background: linear-gradient(135deg, var(--accent-purple), var(--accent-blue));
          z-index: -1;
          border-radius: inherit;
          opacity: 0.5;
        }
      `}</style>
    </section>
  );
}
