export const SALOES = [
  { id: 1, nome: 'Studio Ana Lima', especialidade: 'Corte & Coloração', avaliacao: '4.9', distancia: '0,3 km' },
  { id: 2, nome: 'Espaço Bella', especialidade: 'Manicure & Pedicure', avaliacao: '4.8', distancia: '0,7 km' },
  { id: 3, nome: 'Salão Glam', especialidade: 'Escova & Tratamentos', avaliacao: '4.7', distancia: '1,2 km' },
  { id: 4, nome: 'Beauty House', especialidade: 'Completo', avaliacao: '4.6', distancia: '1,8 km' },
];

export const PROFISSIONAIS = ['Ana', 'Beatriz', 'Carlos'];
export const SERVICOS = ['Corte', 'Manicure', 'Pedicure', 'Coloração', 'Escova'];
export const HORARIOS = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

function seedAgendamentos() {
  if (localStorage.getItem('agendamentos')) return;
  const hoje = new Date();
  const fmt = (d) => d.toISOString().split('T')[0];
  const amanha = new Date(hoje); amanha.setDate(hoje.getDate() + 1);
  const agendamentos = [
    { id: 1, clienteEmail: 'demo@demo.com', profissional: 'Ana', servico: 'Corte', data: fmt(amanha), hora: '09:00' },
    { id: 2, clienteEmail: 'demo@demo.com', profissional: 'Beatriz', servico: 'Manicure', data: fmt(amanha), hora: '10:00' },
    { id: 3, clienteEmail: 'demo@demo.com', profissional: 'Ana', servico: 'Escova', data: fmt(amanha), hora: '14:00' },
  ];
  localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
}

function seedClientes() {
  if (localStorage.getItem('clientes')) return;
  const clientes = [{ nome: 'Demo', email: 'demo@demo.com', telefone: '11999999999', senha: '123456' }];
  localStorage.setItem('clientes', JSON.stringify(clientes));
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
export function getAgendamentosByCliente(email) {
  return getAgendamentos().filter(a => a.clienteEmail === email);
}
export function isHorarioOcupado(profissional, data, hora) {
  return getAgendamentos().some(a => a.profissional === profissional && a.data === data && a.hora === hora);
}
export function clienteJaAgendouNoDia(email, data) {
  return getAgendamentos().some(a => a.clienteEmail === email && a.data === data);
}
