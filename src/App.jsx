import React from 'react';
import MainLayout from './layout/MainLayout';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const dadosSemanais = [
  { dia: 'Seg', valor: 4200000 }, { dia: 'Ter', valor: 3100000 }, { dia: 'Qua', valor: 2500000 },
  { dia: 'Qui', valor: 2900000 }, { dia: 'Sex', valor: 4800000 }, { dia: 'Sab', valor: 5100000 },
];

const dadosPizza = [
  { name: 'Segurança', value: 35 },
  { name: 'Redes', value: 25 },
  { name: 'Energia', value: 20 },
  { name: 'Cabos', value: 20 },
];

const topRepresentantes = [
  { nome: 'Andre Moraes', valor: 'R$ 4.184.448', meta: '165%' },
  { nome: 'Thaynara Silva', valor: 'R$ 2.479.101', meta: '148%' },
  { nome: 'Hermindo Marques', valor: 'R$ 2.072.795', meta: '146%' },
  { nome: 'Rodnei Rodrigo', valor: 'R$ 1.663.254', meta: '132%' },
  { nome: 'Bianca Marcela', valor: 'R$ 1.490.854', meta: '159%' },
];

const COLORS = ['#D4AF37', '#b89628', '#8a701e', '#5c4b14']; // Tons de Dourado

function App() {
  return (
    <MainLayout>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', color: '#fff', margin: '0 0 8px 0' }}>Dashboard Executivo</h1>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Visão Geral - Dezembro 2025</p>
      </header>

      {/* 1. CARDS COM VALORES REAIS DO POWER BI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <Card titulo="Vendas Totais" valor="R$ 31.864.250" variacao="+12% vs. meta" />
        <Card titulo="Devoluções" valor="R$ 448.462" variacao="-5% (Positivo)" corTexto="#f75a68" />
        <Card titulo="Valor Final (Líquido)" valor="R$ 31.415.788" variacao="Resultado Excelente" corDestaque />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* COLUNA DA ESQUERDA (Tabela + Gráfico Principal) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* GRÁFICO DE ÁREA (Evolução) */}
          <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '12px', border: '1px solid #333', height: '350px' }}>
            <h3 style={{ color: '#fff', marginBottom: '20px' }}>Evolução Diária (Vendas)</h3>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={dadosSemanais}>
                <defs>
                  <linearGradient id="corOuro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--gold-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--gold-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="dia" stroke="#666" axisLine={false} tickLine={false} />
                <YAxis stroke="#666" axisLine={false} tickLine={false} tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip contentStyle={{ backgroundColor: '#121214', borderColor: '#333', color: '#fff' }} itemStyle={{ color: 'var(--gold-primary)' }} />
                <Area type="monotone" dataKey="valor" stroke="var(--gold-primary)" fill="url(#corOuro)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* TABELA DE REPRESENTANTES (Estilo Power BI) */}
          <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ color: '#fff', marginBottom: '20px' }}>Top Representantes (Caratinga)</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-secondary)' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333', textAlign: 'left' }}>
                  <th style={{ padding: '12px', color: '#fff' }}>Representante</th>
                  <th style={{ padding: '12px', color: '#fff' }}>Valor Vendido</th>
                  <th style={{ padding: '12px', color: '#fff' }}>Meta Atingida</th>
                </tr>
              </thead>
              <tbody>
                {topRepresentantes.map((rep, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #2a2a2a' }}>
                    <td style={{ padding: '12px' }}>{rep.nome}</td>
                    <td style={{ padding: '12px', color: '#fff', fontWeight: 'bold' }}>{rep.valor}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ backgroundColor: 'rgba(0, 200, 81, 0.2)', color: '#00c851', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>
                        {rep.meta}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* COLUNA DA DIREITA (Pizza + Resumo) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* GRÁFICO DE PIZZA */}
          <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '12px', border: '1px solid #333', height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ color: '#fff', width: '100%', marginBottom: '10px' }}>Mix de Produtos</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dadosPizza}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {dadosPizza.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#121214', borderColor: '#333', color: '#fff' }} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* CARD EXTRA */}
          <div style={{ backgroundColor: 'var(--gold-primary)', padding: '24px', borderRadius: '12px', color: '#000' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>Meta Anual</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>92%</div>
            <p style={{ margin: 0, opacity: 0.8 }}>Faltam apenas 8% para bater a meta global da empresa.</p>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}

const Card = ({ titulo, valor, variacao, corTexto, corDestaque }) => (
  <div style={{ 
    backgroundColor: corDestaque ? 'rgba(212, 175, 55, 0.1)' : 'var(--bg-card)', 
    padding: '24px', 
    borderRadius: '12px', 
    border: corDestaque ? '1px solid var(--gold-primary)' : '1px solid #333' 
  }}>
    <span style={{ color: 'var(--text-secondary)' }}>{titulo}</span>
    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '8px 0', color: corTexto || '#fff' }}>{valor}</div>
    <span style={{ color: variacao.includes('-') && !variacao.includes('Positivo') ? '#ff4444' : '#00c851', fontSize: '0.9rem' }}>{variacao}</span>
  </div>
);

export default App;