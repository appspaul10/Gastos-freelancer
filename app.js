const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista');
const porcentajeInput = document.getElementById('porcentaje');

let movimientos = JSON.parse(localStorage.getItem('movimientos') || '[]');
porcentajeInput.value = localStorage.getItem('porcentaje') || 20;

function guardar() {
  localStorage.setItem('movimientos', JSON.stringify(movimientos));
  localStorage.setItem('porcentaje', porcentajeInput.value);
}

function dinero(n) {
  return n.toFixed(2);
}

function pintar() {
  lista.innerHTML = '';
  let ingresos = 0;
  let gastos = 0;

  movimientos.forEach((m, i) => {
    if (m.tipo === 'ingreso') ingresos += m.monto; else gastos += m.monto;
    const li = document.createElement('li');
    li.innerHTML = `<span>${m.descripcion}</span><span class="${m.tipo}">${m.tipo === 'gasto' ? '-' : '+'}${dinero(m.monto)}</span>`;
    const b = document.createElement('button');
    b.textContent = '✕';
    b.className = 'borrar';
    b.onclick = () => { movimientos.splice(i, 1); guardar(); pintar(); };
    li.appendChild(b);
    lista.appendChild(li);
  });

  const neto = ingresos - gastos;
  const pct = Number(porcentajeInput.value) || 0;
  const impuestos = Math.max(neto, 0) * pct / 100;

  document.getElementById('totalIngresos').textContent = dinero(ingresos);
  document.getElementById('totalGastos').textContent = dinero(gastos);
  document.getElementById('neto').textContent = dinero(neto);
  document.getElementById('impuestos').textContent = dinero(impuestos);
}

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  movimientos.unshift({
    tipo: document.getElementById('tipo').value,
    descripcion: document.getElementById('descripcion').value.trim(),
    monto: parseFloat(document.getElementById('monto').value)
  });
  formulario.reset();
  guardar();
  pintar();
});

porcentajeInput.addEventListener('input', () => { guardar(); pintar(); });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

pintar();
