const conquistas = [
  { titulo: 'Vendedor Iniciante', desc: 'Venda 100 unidades de produtos', status: 'Concluído' },
  { titulo: 'Vendedor Hábil', desc: 'Venda 500 unidades de produtos', status: 'Concluído' },
  { titulo: 'Vendedor Experiente', desc: 'Venda 1000 unidades de produtos', status: 'Faltam 500 pontos' },
  { titulo: 'Vendedor Nato', desc: 'Venda 5000 unidades de produtos', status: 'Faltam 1000 pontos' }
];

const ul = document.getElementById('conquistasSemana');
if(ul){
  conquistas.forEach(c=>{
    const li = document.createElement('li');
    li.className='list-group-item d-flex justify-content-between align-items-start';
    li.innerHTML = `<div><div class='fw-semibold'>${c.titulo}</div><small class='text-secondary d-block'>${c.desc}</small></div><span class='small fw-semibold ${c.status.includes('Faltam') ? 'text-secondary' : 'text-orange'}'>${c.status}</span>`;
    ul.appendChild(li);
  });
}
