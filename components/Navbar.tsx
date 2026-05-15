"use client";

import Link from "next/link";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1200px',
      zIndex: 1000,
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '0 auto'
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '1.2rem' }}>
        <div style={{
          background: 'var(--gradient-primary)',
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <Zap size={18} fill="white" />
        </div>
        <span className="gradient-text" style={{ fontFamily: 'Outfit, sans-serif' }}>UXPilot <span style={{ fontWeight: 400, opacity: 0.8 }}>Lite</span></span>
      </Link>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }} className="nav-links">
        <Link href="#features" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Features</Link>
        <Link href="#pricing" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Pricing</Link>
        <Link href="/login" className="btn-secondary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Log in</Link>
        <Link href="/dashboard" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Get Started</Link>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
