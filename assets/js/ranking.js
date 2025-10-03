const ranking = [
  { nome: 'Jane Doe', pontos: 158420 },
  { nome: 'Michael Rodrigues', pontos: 142850 },
  { nome: 'Emma Lima', pontos: 137200 },
  { nome: 'David Pinto', pontos: 125600 },
  { nome: 'Lisa Silva', pontos: 118900 }
];

function formatPts(v){ return v.toLocaleString('pt-BR') + ' pts'; }

const ol = document.getElementById('rankingList');
if(ol){
  ranking.forEach((p,idx)=>{
    const medal = idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':'';
    const li = document.createElement('li');
    li.className='list-group-item d-flex justify-content-between align-items-center py-3';
    li.innerHTML = `
  <div class='d-flex flex-row'>
    <span class='me-2 ranking-medal'>${medal}</span>
    <div class='d-flex flex-column align-items-end'>
      <strong>${p.nome}</strong>
      <div class='small text-secondary'>${formatPts(p.pontos)}</div>
    </div>
  </div>
`;
    ol.appendChild(li);
  });
}
