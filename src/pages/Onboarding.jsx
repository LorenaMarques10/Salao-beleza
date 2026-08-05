import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SLIDES = [
  {
    emoji: '📅',
    title: 'Agende facilmente',
    desc: 'Marque seu horário em segundos, sem ligações e sem espera.',
    bg: 'linear-gradient(160deg, #ffe0ea 0%, #fff8fa 100%)',
  },
  {
    emoji: '💇',
    title: 'Escolha seu profissional',
    desc: 'Veja avaliações, portfólio e disponibilidade em tempo real.',
    bg: 'linear-gradient(160deg, #ffd6e0 0%, #fff8fa 100%)',
  },
  {
    emoji: '⏰',
    title: 'Controle seus horários',
    desc: 'Acompanhe, cancele ou reagende com total praticidade.',
    bg: 'linear-gradient(160deg, #ffe8ee 0%, #fff8fa 100%)',
  },
];

export default function Onboarding() {
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();

  function avancar() {
    if (idx < SLIDES.length - 1) setIdx(idx + 1);
    else comecar();
  }

  function comecar() {
    localStorage.setItem('onboarding_done', '1');
    navigate('/login', { replace: true });
  }

  const slide = SLIDES[idx];

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: slide.bg, transition: 'background 0.4s ease',
    }}>
      {/* Skip */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px 24px 0' }}>
        <button className="btn btn-ghost" onClick={comecar} style={{ fontSize: '0.8rem' }}>
          Pular
        </button>
      </div>

      {/* Illustration */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '0 40px',
        gap: 32,
      }}>
        <div style={{
          width: 140, height: 140, borderRadius: '50%',
          background: 'rgba(255,161,186,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '4rem',
          animation: 'fadeSlide 0.35s ease',
          key: idx,
        }}>
          {slide.emoji}
        </div>

        <div style={{ textAlign: 'center', animation: 'fadeSlide 0.35s ease' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>
            {slide.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
            {slide.desc}
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ padding: '0 24px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          {SLIDES.map((_, i) => (
            <div key={i} style={{
              height: 8,
              width: i === idx ? 24 : 8,
              borderRadius: 4,
              background: i === idx ? 'var(--pink-dark)' : 'var(--gray)',
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>

        <button className="btn btn-primary btn-full" onClick={avancar}>
          {idx < SLIDES.length - 1 ? 'Próximo' : 'Começar'}
        </button>
      </div>
    </div>
  );
}
