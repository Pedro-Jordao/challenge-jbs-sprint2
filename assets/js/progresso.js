// Dados mockados
const miniRankingData = [
  { nome: 'Alex M.', pontos: 2800 },
  { nome: 'Sarah K.', pontos: 2600 },
  { nome: 'John D.', pontos: 2400 }
];
const missoes = [
  { titulo: 'Conclua o perfil', pts: 50, status: 'active' },
  { titulo: 'Primeira venda do dia', pts: 100, status: 'completed' },
  { titulo: 'Conquiste 1000 pontos', pts: 100, status: 'active' }
];
const ofertas = [
  { titulo: 'Pacote premium', descricao: '25% OFF', expira: '2d' },
  { titulo: 'Combo especial', descricao: '40% OFF', expira: '5d' }
];

function injectMiniRanking(){
  const list = document.getElementById('miniRanking');
  if(!list) return;
  miniRankingData.forEach(p=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${p.nome}</strong> <span class='text-secondary'>${p.pontos} pts</span>`;
    list.appendChild(li);
  });
}

function injectMissoes(){
  const ul = document.getElementById('missoesList');
  if(!ul) return;
  missoes.forEach(m=>{
    const li = document.createElement('li');
    li.className='list-group-item d-flex justify-content-between align-items-start';
    li.innerHTML = `<div><div class='fw-semibold'>${m.titulo}</div><small class='text-secondary'>${m.pts} pts</small></div><span class='badge rounded-pill ${m.status==='completed' ? 'bg-orange-subtle text-orange' : 'text-bg-light'}'>${m.status}</span>`;
    ul.appendChild(li);
  });
}

function injectOfertas(){
  const ul = document.getElementById('ofertasList');
  if(!ul) return;
  ofertas.forEach(o=>{
    const li = document.createElement('li');
    li.className='list-group-item d-flex justify-content-between';
    li.innerHTML = `<div><div class='fw-semibold'>${o.titulo}</div><small class='text-secondary'>${o.descricao}</small></div><small class='text-secondary'>Expira em ${o.expira}</small>`;
    ul.appendChild(li);
  });
}

injectMiniRanking();
injectMissoes();
injectOfertas();
