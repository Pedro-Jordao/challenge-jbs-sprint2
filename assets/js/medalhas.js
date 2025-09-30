const medalhas = [
  { nome:'Venda de suínos', progresso:75, icon:'🐷' },
  { nome:'Venda de aves', progresso:45, icon:'🐔' },
  { nome:'Venda de bovinos', progresso:90, icon:'🐮' },
  { nome:'Venda de pescados', progresso:60, icon:'🐟' }
];

const grid = document.getElementById('medalhasGrid');
if(grid){
  medalhas.forEach(m=>{
    const col = document.createElement('div');
    col.className='col-md-6 col-  xl-3';
    col.innerHTML = `
      <div class='card medal-progress-card shadow-sm border-0 rounded-4 h-100'>
        <div class='card-body'>
          <div class='d-flex align-items-center mb-2'>
            <span class='me-2 fs-4'>${m.icon}</span>
            <h6 class='mb-0'>${m.nome}</h6>
          </div>
          <div class='progress mb-1'><div class='progress-bar bg-orange' style='width:${m.progresso}%' aria-valuenow='${m.progresso}' aria-valuemin='0' aria-valuemax='100'></div></div>
          <small class='text-secondary'>${m.progresso}% Completo</small>
        </div>
      </div>`;
    grid.appendChild(col);
  });
}
