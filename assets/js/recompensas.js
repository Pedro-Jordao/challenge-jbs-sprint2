const recompensas = [
  { nivel:'Vendedor iniciante', beneficios:['3% cashback na compra','Medalha Vendedor'], extras:['Ofertas exclusivas'] },
  { nivel:'Vendedor Hábil', beneficios:['5% cashback on purchases','Medalha Hábil'], extras:['Ofertas exclusivas'] },
  { nivel:'Vendedor Experiente', beneficios:['8% cashback na compra','Frete Gratis','Medalha Vendedor Experiente'], extras:['24H Suporte VIP','Ofertas exclusivas'] },
  { nivel:'Vendedor Nato', beneficios:['10% cashback na compra','Acesso a eventos exclusivos','Frete prioritário','Medalha Vendedor Nato'], extras:['Gerente exclusivo','Ofertas exclusivas'] }
];

const container = document.getElementById('listaRecompensas');
if(container){
  recompensas.forEach(r=>{
    const card = document.createElement('div');
    card.className='p-4 bg-white shadow-sm rounded-4 recompensa-card';
    card.innerHTML = `
      <div class='d-flex flex-column flex-md-row justify-content-between gap-3'>
        <div>
          <h6 class='mb-2'>${r.nivel}</h6>
          <ul class='small mb-0 ps-3'>
            ${r.beneficios.map(b=>`<li>${b}</li>`).join('')}
          </ul>
        </div>
        <div>
          <ul class='small mb-3 ps-3'>
            ${r.extras.map(e=>`<li>${e}</li>`).join('')}
          </ul>
          <button class='btn btn-outline-orange btn-sm'>Resgate sua recompensa</button>
        </div>
      </div>`;
    container.appendChild(card);
  });
}
