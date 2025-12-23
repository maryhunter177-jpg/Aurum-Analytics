import React from 'react';
import { LayoutDashboard, TrendingUp, Users, LogOut } from 'lucide-react';

// 👇 Importando a sua logo (tem que ser esse caminho exato)
import logoSemFundo from '../assets/logosemfundo.png';

const MainLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      
      {/* Sidebar (Menu Lateral) */}
      <aside style={{ width: '250px', backgroundColor: 'var(--bg-card)', padding: '24px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #333' }}>
        
        {/* 👇 AQUI QUE A MÁGICA ACONTECE: Trocamos o quadrado pela IMAGEM */}
        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'center' }}>
          <img 
            src={logoSemFundo} 
            alt="Aurum Analytics" 
            style={{ 
              maxWidth: '100%', 
              height: 'auto', 
              maxHeight: '250px' /* Tamanho da logo */
            }} 
          />
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <MenuItem icon={<LayoutDashboard size={20} />} text="Visão Geral" active />
          <MenuItem icon={<TrendingUp size={20} />} text="Vendas" />
          <MenuItem icon={<Users size={20} />} text="Equipe" />
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #333' }}>
           <MenuItem icon={<LogOut size={20} />} text="Sair" color="#f75a68" />
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main style={{ flex: 1, padding: '32px' }}>{children}</main>
    </div>
  );
};

const MenuItem = ({ icon, text, active, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer', backgroundColor: active ? 'var(--gold-glow)' : 'transparent', color: color || (active ? 'var(--gold-primary)' : 'var(--text-secondary)') }}>
    {icon} <span style={{ fontWeight: 500 }}>{text}</span>
  </div>
);

export default MainLayout;