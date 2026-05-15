import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '60px 0 40px', backgroundColor: 'var(--bg-accent)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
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
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem', fontFamily: 'Outfit, sans-serif' }}>UXPilot Lite</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              The ultimate AI-powered UX audit tool for modern product teams. Improve your user experience in seconds.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '1rem' }}>Product</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Features</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pricing</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>API Reference</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '1rem' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>About Us</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Privacy Policy</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '20px', fontSize: '1rem' }}>Connect</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Twitter</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Discord</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>LinkedIn</a></li>
            </ul>
          </div>
        </div>
        
        <div style={{ marginTop: '60px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} UXPilot Lite. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
