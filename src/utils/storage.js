// ── Mock data ──────────────────────────────────────────────
export const SALOES = [
  { id: 1, nome: 'Studio Ana Lima', endereco: 'Rua das Flores, 123 - Centro', bairro: 'Centro', cidade: 'São Paulo', nota: 4.9, avaliacoes: 312, icone: '💇‍♀️', descricao: 'Especializado em cortes femininos, coloração e tratamentos capilares.', profissionais: [1], servicos: [1, 2, 5], horario: 'Seg–Sáb 9h–19h' },
  { id: 2, nome: 'Barbearia Mendes', endereco: 'Av. Paulista, 456 - Bela Vista', bairro: 'Bela Vista', cidade: 'São Paulo', nota: 4.8, avaliacoes: 198, icone: '💈', descricao: 'Barbearia moderna com foco em cortes masculinos e degradê.', profissionais: [2, 5], servicos: [3, 4, 11], horario: 'Seg–Sáb 8h–20h' },
  { id: 3, nome: 'Espaço Beleza Beatriz', endereco: 'Rua Augusta, 789 - Consolação', bairro: 'Consolação', cidade: 'São Paulo', nota: 4.9, avaliacoes: 276, icone: '💅', descricao: 'Manicure, pedicure e estética com atendimento personalizado.', profissionais: [3], servicos: [6, 7, 8], horario: 'Ter–Dom 9h–18h' },
  { id: 4, nome: 'Studio Fernanda', endereco: 'Rua Oscar Freire, 321 - Jardins', bairro: 'Jardins', cidade: 'São Paulo', nota: 4.7, avaliacoes: 154, icone: '✨', descricao: 'Design de sobrancelhas e maquiagem profissional para eventos.', profissionais: [4], servicos: [9, 10], horario: 'Seg–Sex 10h–19h' },
];

export const PROFISSIONAIS = [
  { id: 1, nome: 'Ana Lima', especialidade: 'Cabelo & Coloração', nota: 4.9, avaliacoes: 312, bio: 'Especialista em coloração e cortes modernos com 8 anos de experiência.', avatar: null, servicos: [1,2,5], horarios: ['09:00','09:30','10:00','11:00','14:00','15:00','16:00'] },
  { id: 2, nome: 'Carlos Mendes', especialidade: 'Barba & Corte', nota: 4.8, avaliacoes: 198, bio: 'Barbeiro profissional especializado em degradê e barba modelada.', avatar: null, servicos: [3,4], horarios: ['08:00','08:30','09:00','10:30','13:00','14:30','17:00'] },
  { id: 3, nome: 'Beatriz Santos', especialidade: 'Manicure & Estética', nota: 4.9, avaliacoes: 276, bio: 'Nail designer e esteticista com foco em nail art e cuidados da pele.', avatar: null, servicos: [6,7,8], horarios: ['09:00','10:00','11:00','13:00','14:00','15:30','16:30'] },
  { id: 4, nome: 'Fernanda Costa', especialidade: 'Sobrancelha & Maquiagem', nota: 4.7, avaliacoes: 154, bio: 'Designer de sobrancelhas e maquiadora profissional para eventos.', avatar: null, servicos: [9,10], horarios: ['10:00','10:30','11:30','14:00','15:00','16:00','17:30'] },
  { id: 5, nome: 'Rafael Oliveira', especialidade: 'Corte Masculino', nota: 4.8, avaliacoes: 221, bio: 'Especialista em cortes masculinos modernos e clássicos.', avatar: null, servicos: [3,4,11], horarios: ['08:00','09:00','10:00','11:00','13:00','14:00','15:00'] },
];

export const SERVICOS = [
  { id: 1, nome: 'Corte Feminino', categoria: 'Cabelo', icone: '✂️', tempo: '45 min', preco: 80, nota: 4.9, descricao: 'Corte personalizado com lavagem, hidratação e finalização profissional.' },
  { id: 2, nome: 'Coloração', categoria: 'Coloração', icone: '🎨', tempo: '2h', preco: 180, nota: 4.8, descricao: 'Coloração completa com produtos de alta qualidade e proteção dos fios.' },
  { id: 5, nome: 'Escova Progressiva', categoria: 'Cabelo', icone: '💆', tempo: '3h', preco: 250, nota: 4.7, descricao: 'Alisamento progressivo com fórmula exclusiva e sem formol.' },
  { id: 6, nome: 'Manicure', categoria: 'Manicure', icone: '💅', tempo: '45 min', preco: 40, nota: 4.9, descricao: 'Cuidado completo das unhas com esmaltação e hidratação das mãos.' },
  { id: 7, nome: 'Pedicure', categoria: 'Manicure', icone: '🦶', tempo: '50 min', preco: 45, nota: 4.8, descricao: 'Tratamento completo dos pés com esfoliação e hidratação.' },
  { id: 8, nome: 'Limpeza de Pele', categoria: 'Estética', icone: '✨', tempo: '1h', preco: 120, nota: 4.8, descricao: 'Limpeza profunda com extração, tonificação e hidratação facial.' },
  { id: 9, nome: 'Design de Sobrancelha', categoria: 'Sobrancelha', icone: '👁️', tempo: '30 min', preco: 50, nota: 4.9, descricao: 'Modelagem personalizada com henna ou micropigmentação.' },
  { id: 10, nome: 'Maquiagem', categoria: 'Estética', icone: '💄', tempo: '1h', preco: 150, nota: 4.7, descricao: 'Maquiagem profissional para eventos, festas e ocasiões especiais.' },
];

export const CATEGORIAS = [
  { id: 'todos', label: 'Todos', icone: '⚡' },
  { id: 'Cabelo', label: 'Cabelo', icone: '✂️' },
  { id: 'Coloração', label: 'Coloração', icone: '🎨' },
  { id: 'Estética', label: 'Estética', icone: '✨' },
  { id: 'Manicure', label: 'Manicure', icone: '💅' },
  { id: 'Sobrancelha', label: 'Sobrancelha', icone: '👁️' },
];

export const HORARIOS_DISPONIVEIS = [
  '08:00','08:30','09:00','09:30','10:00','10:30',
  '11:00','11:30','13:00','13:30','14:00','14:30',
  '15:00','15:30','16:00','16:30','17:00','17:30',
];

export const NOTIFICACOES_MOCK = [
  { id: 1, tipo: 'confirmacao', titulo: 'Agendamento confirmado!', msg: 'Seu corte com Ana Lima está confirmado para amanhã às 09:00.', tempo: '2 min', lida: false },
  { id: 2, tipo: 'lembrete', titulo: 'Lembrete de amanhã', msg: 'Não esqueça: Manicure com Beatriz Santos às 10:00.', tempo: '1h', lida: false },
  { id: 3, tipo: 'promocao', titulo: '20% OFF em coloração 🎉', msg: 'Aproveite o desconto especial de segunda a quarta-feira.', tempo: '3h', lida: true },
  { id: 4, tipo: 'cancelamento', titulo: 'Agendamento cancelado', msg: 'Seu agendamento de Escova foi cancelado. Reagende quando quiser.', tempo: '1d', lida: true },
  { id: 5, tipo: 'promocao', titulo: 'Novo profissional disponível', msg: 'Rafael Oliveira agora atende na sua região. Confira!', tempo: '2d', lida: true },
];

export const AVALIACOES_MOCK = [
  { id: 1, autor: 'Mariana S.', nota: 5, comentario: 'Atendimento incrível! Amei o resultado do corte.', data: '15/01/2025' },
  { id: 2, autor: 'Juliana P.', nota: 5, comentario: 'Profissional muito atenciosa e caprichosa. Super recomendo!', data: '10/01/2025' },
  { id: 3, autor: 'Camila R.', nota: 4, comentario: 'Ótimo serviço, ambiente agradável. Voltarei com certeza.', data: '05/01/2025' },
];

// ── LocalStorage helpers ────────────────────────────────────
function seedClientes() {
  if (localStorage.getItem('clientes')) return;
  localStorage.setItem('clientes', JSON.stringify([
    { nome: 'Demo User', email: 'demo@demo.com', telefone: '(11) 99999-9999', senha: '123456' }
  ]));
}

function seedAgendamentos() {
  if (localStorage.getItem('agendamentos')) return;
  const hoje = new Date();
  const fmt = d => d.toISOString().split('T')[0];
  const d1 = new Date(hoje); d1.setDate(hoje.getDate() + 1);
  const d2 = new Date(hoje); d2.setDate(hoje.getDate() + 3);
  const d3 = new Date(hoje); d3.setDate(hoje.getDate() - 5);
  const d4 = new Date(hoje); d4.setDate(hoje.getDate() - 10);
  localStorage.setItem('agendamentos', JSON.stringify([
    { id: 1, clienteEmail: 'demo@demo.com', profissionalId: 1, servicoId: 1, data: fmt(d1), hora: '09:00', status: 'proximo', valor: 80 },
    { id: 2, clienteEmail: 'demo@demo.com', profissionalId: 3, servicoId: 6, data: fmt(d2), hora: '10:00', status: 'proximo', valor: 40 },
    { id: 3, clienteEmail: 'demo@demo.com', profissionalId: 2, servicoId: 3, data: fmt(d3), hora: '14:00', status: 'concluido', valor: 45 },
    { id: 4, clienteEmail: 'demo@demo.com', profissionalId: 4, servicoId: 9, data: fmt(d4), hora: '11:00', status: 'cancelado', valor: 50 },
  ]));
}

export function initSeed() {
  seedClientes();
  seedAgendamentos();
}

export function getClientes() { return JSON.parse(localStorage.getItem('clientes') || '[]'); }
export function saveCliente(c) {
  const lista = getClientes();
  lista.push(c);
  localStorage.setItem('clientes', JSON.stringify(lista));
}

export function getAgendamentos() { return JSON.parse(localStorage.getItem('agendamentos') || '[]'); }
export function saveAgendamento(a) {
  const lista = getAgendamentos();
  a.id = Date.now();
  lista.push(a);
  localStorage.setItem('agendamentos', JSON.stringify(lista));
}
export function cancelarAgendamento(id) {
  const lista = getAgendamentos().map(a => a.id === id ? { ...a, status: 'cancelado' } : a);
  localStorage.setItem('agendamentos', JSON.stringify(lista));
}
export function getAgendamentosByCliente(email) {
  return getAgendamentos().filter(a => a.clienteEmail === email);
}

export function getFavoritos(email) {
  return JSON.parse(localStorage.getItem(`favoritos_${email}`) || '[]');
}
export function toggleFavorito(email, profId) {
  const lista = getFavoritos(email);
  const idx = lista.indexOf(profId);
  if (idx >= 0) lista.splice(idx, 1); else lista.push(profId);
  localStorage.setItem(`favoritos_${email}`, JSON.stringify(lista));
  return lista;
}

export function updateCliente(email, dados) {
  const lista = getClientes().map(c => c.email === email ? { ...c, ...dados } : c);
  localStorage.setItem('clientes', JSON.stringify(lista));
  const logado = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
  if (logado) localStorage.setItem('usuarioLogado', JSON.stringify({ ...logado, ...dados }));
}
