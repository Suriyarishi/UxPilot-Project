"use client";

import { useState } from "react";
import { Zap, Github, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="glow-purple" style={{ top: '-10%', left: '-10%' }}></div>
      <div className="glow-blue" style={{ bottom: '-10%', right: '-10%' }}></div>

      <div className="glass" style={{ 
        width: '100%', 
        maxWidth: '450px', 
        padding: '48px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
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
            <Zap size={20} fill="white" />
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>UXPilot <span style={{fontWeight: 400}}>Lite</span></span>
        </div>

        <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '32px' }}>
          {isLogin ? "Sign in to continue to your dashboard" : "Start your 7-day free trial today"}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          <button className="btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '12px' }}>
            <Github size={20} /> Continue with GitHub
          </button>
          <button className="btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '12px' }}>
            <Mail size={20} /> Continue with Google
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--glass-border)' }}></div>
          <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>OR</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--glass-border)' }}></div>
        </div>

        <form style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '8px', opacity: 0.8 }}>Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', outline: 'none' }}
              />
            </div>
          )}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '8px', opacity: 0.8 }}>Email Address</label>
            <input 
              type="email" 
              placeholder="john@example.com"
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', outline: 'none' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '8px', opacity: 0.8 }}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', outline: 'none' }}
            />
          </div>
          <button className="btn-primary" style={{ marginTop: '12px' }} onClick={() => window.location.href='/dashboard'}>
            {isLogin ? "Sign In" : "Get Started"} <ArrowRight size={18} />
          </button>
        </form>

        <p style={{ marginTop: '32px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"} {" "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'none', border: 'none', color: 'var(--accent-purple)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  );
}
