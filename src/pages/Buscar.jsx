import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SERVICOS, PROFISSIONAIS, SALOES, CATEGORIAS } from '../utils/storage';
import { Stars, Avatar } from '../components/UI';
import BottomNav from '../components/BottomNav';

export default function Buscar() {
  const [query, setQuery] = useState('');
  const [catAtiva, setCatAtiva] = useState('todos');
  const navigate = useNavigate();

  const q = query.toLowerCase();
  const saloes = SALOES.filter(s =>
    !q || s.nome.toLowerCase().includes(q) || s.bairro.toLowerCase().includes(q)
  );
  const servicos = SERVICOS.filter(s =>
    (catAtiva === 'todos' || s.categoria === catAtiva) &&
    (!q || s.nome.toLowerCase().includes(q) || s.categoria.toLowerCase().includes(q))
  );
  const profissionais = PROFISSIONAIS.filter(p =>
    !q || p.nome.toLowerCase().includes(q) || p.especialidade.toLowerCase().includes(q)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <div style={{ padding: '52px 20px 16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>Buscar</h2>
          <div className="search-bar">
            <span style={{ color: 'var(--gray-dark)' }}>🔍</span>
            <input
              autoFocus
              placeholder="Salões, serviços..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-dark)', fontSize: '1rem' }}>✕</button>
            )}
          </div>
        </div>

        {/* Categorias */}
        <div style={{ padding: '0 20px 16px' }}>
          <div className="h-scroll">
            {CATEGORIAS.map(c => (
              <button key={c.id} className={`chip ${catAtiva === c.id ? 'chip-active' : 'chip-inactive'}`}
                onClick={() => setCatAtiva(c.id)}>
                {c.icone} {c.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Salões */}
          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Salões</p>
            {saloes.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Nenhum salão encontrado</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {saloes.map(s => (
                  <div key={s.id} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}
                    onClick={() => navigate(`/salao/${s.id}`)}>  
                    <div style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                      {s.icone}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{s.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>📍 {s.bairro}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <Stars nota={s.nota} />
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({s.avaliacoes})</span>
                      </div>
                    </div>
                    <span style={{ color: 'var(--gray-dark)', fontSize: '1rem' }}>›</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profissionais */}
          {(!q || profissionais.length > 0) && (
            <div>
              <p className="section-title" style={{ marginBottom: 12 }}>Profissionais</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(q ? profissionais : PROFISSIONAIS).map(p => (
                  <div key={p.id} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}
                    onClick={() => navigate(`/profissional/${p.id}`)}>
                    <Avatar nome={p.nome} size={48} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{p.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{p.especialidade}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <Stars nota={p.nota} />
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({p.avaliacoes})</span>
                      </div>
                    </div>
                    <span style={{ color: 'var(--gray-dark)', fontSize: '1rem' }}>›</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Serviços */}
          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Serviços</p>
            {servicos.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '2rem', marginBottom: 8 }}>🔍</p>
                <p className="text-sm">Nenhum resultado encontrado</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {servicos.map(s => (
                  <div key={s.id} className="card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
                    onClick={() => navigate(`/servico/${s.id}`)}>
                    <div style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--lilac-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                      {s.icone}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text)' }}>{s.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{s.tempo} · ⭐ {s.nota}</p>
                    </div>
                    <p style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--lilac-dark)' }}>R$ {s.preco}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
