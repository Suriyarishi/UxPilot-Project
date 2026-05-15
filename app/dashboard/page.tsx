"use client";

import { useState } from "react";
import { 
  LayoutDashboard, 
  Upload, 
  History, 
  CreditCard, 
  Settings, 
  LogOut, 
  Plus, 
  Zap,
  ChevronRight,
  FileText
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalysis = async (file: File) => {
    setIsLoading(true);
    try {
      const base64 = await fileToBase64(file);
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64 }),
      });

      if (!response.ok) throw new Error("Analysis failed");

      const data = await response.json();
      // Store result in local storage for demo purposes (or use a real database)
      localStorage.setItem("lastAuditResult", JSON.stringify(data));
      router.push("/audit/new-audit");
    } catch (error) {
      console.error(error);
      alert("Error analyzing image. Please check console.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleAnalysis(e.dataTransfer.files[0]);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ 
        width: '280px', 
        height: 'calc(100vh - 40px)', 
        margin: '20px', 
        display: 'flex', 
        flexDirection: 'column',
        padding: '24px',
        position: 'fixed'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}>
          <div style={{
            background: 'var(--gradient-primary)',
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Zap size={16} fill="white" />
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem', fontFamily: 'Outfit, sans-serif' }}>UXPilot <span style={{fontWeight: 400}}>Lite</span></span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { icon: <LayoutDashboard size={18} />, label: "Overview", active: true },
            { icon: <History size={18} />, label: "Audit History" },
            { icon: <CreditCard size={18} />, label: "Billing & Plans" },
            { icon: <Settings size={18} />, label: "Settings" },
          ].map((item, i) => (
            <div key={i} className={item.active ? "btn-primary" : "btn-secondary"} style={{ 
              justifyContent: 'flex-start', 
              padding: '12px 16px',
              border: item.active ? 'none' : '1px solid transparent',
              background: item.active ? 'var(--gradient-primary)' : 'transparent',
              opacity: item.active ? 1 : 0.7
            }}>
              {item.icon} <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="glass" style={{ padding: '16px', marginTop: 'auto', marginBottom: '24px', backgroundColor: 'rgba(139, 92, 246, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Credits</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>8 / 10</span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: '80%', height: '100%', background: 'var(--gradient-primary)' }}></div>
          </div>
          <p style={{ fontSize: '0.7rem', marginTop: '8px', opacity: 0.5 }}>Resets in 12 days</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', cursor: 'pointer' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>JD</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>John Doe</p>
            <p style={{ fontSize: '0.75rem', opacity: 0.5 }}>Pro Plan</p>
          </div>
          <LogOut size={16} opacity={0.5} />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: '320px', flex: 1, padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>Welcome back, John!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Run a new UX audit or check your history.</p>
          </div>
          <button className="btn-primary">
            <Plus size={18} /> New Audit
          </button>
        </header>

        {/* Upload Section */}
        <section 
          className="glass" 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          style={{ 
            padding: '60px', 
            textAlign: 'center', 
            border: dragActive ? '2px dashed var(--accent-purple)' : '1px dashed var(--glass-border)',
            backgroundColor: dragActive ? 'rgba(139, 92, 246, 0.05)' : 'var(--glass-bg)',
            marginBottom: '40px',
            transition: 'var(--transition-smooth)'
          }}
        >
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '16px', 
            backgroundColor: 'rgba(139, 92, 246, 0.1)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 24px',
            color: 'var(--accent-purple)'
          }}>
            <Upload size={32} />
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
            {isLoading ? "Analyzing UI..." : "Upload a Screenshot"}
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            {isLoading ? "Our AI is scanning your design for UX issues. This takes about 10-15 seconds." : "Drag & drop your UI design (PNG, JPG) or click to browse"}
          </p>
          <input 
            type="file" 
            id="file-upload" 
            style={{ display: 'none' }} 
            onChange={(e) => e.target.files?.[0] && handleAnalysis(e.target.files[0])} 
            disabled={isLoading}
          />
          <label htmlFor="file-upload" className="btn-secondary" style={{ cursor: 'pointer', opacity: isLoading ? 0.5 : 1 }}>
            {isLoading ? "Processing..." : "Browse Files"}
          </label>
        </section>

        {/* Recent Audits */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Recent Audits</h2>
            <Link href="#" style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', fontWeight: 500 }}>View All</Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { title: "Landing Page V2", date: "2 hours ago", score: 84, status: "Completed" },
              { title: "Dashboard Redesign", date: "Yesterday", score: 72, status: "Completed" },
              { title: "Onboarding Flow", date: "3 days ago", score: 91, status: "Completed" },
            ].map((audit, i) => (
              <div key={i} className="glass" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '20px', transition: 'var(--transition-smooth)', cursor: 'pointer' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={20} opacity={0.7} />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', marginBottom: '2px' }}>{audit.title}</h4>
                  <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>{audit.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: audit.score > 80 ? '#27c93f' : audit.score > 60 ? '#ffbd2e' : '#ff5f56' }}>{audit.score}</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.5 }}>Score</span>
                  </div>
                </div>
                <ChevronRight size={16} opacity={0.3} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
