/* ====== ADMIN (lista quemada + modal) ====== */
const LOGO_PATH = 'assets/img/logo-remove.png';

const SERVICES_BASE = [
  { id:"web-app",      name:"Desarrollo de Software a Medida",            price:4800000 },
  { id:"ui-ux",        name:"Diseño UI/UX",                                price:2600000 },
  { id:"api-dev",      name:"APIs & Microservicios",                       price:4200000 },
  { id:"ecommerce",    name:"Inteligencia Artificial y Machine Learning",  price:3500000 },
  { id:"pwa",          name:"Big Data y Analytics",                        price:3000000 },
  { id:"devops",       name:"Infraestructura Cloud y DevOps",              price:2800000 },
  { id:"dashboards",   name:"Dashboards de Datos",                         price:3200000 },
  { id:"seo-perf",     name:"Ciberseguridad y Consultoría de Seguridad",   price:1800000 },
  { id:"soporte",      name:"Soporte & Mantenimiento",                     price:1200000 },
  { id:"capacitacion", name:"Capacitación & Workshops",                    price:1500000 },
];
let SERVICES = [...SERVICES_BASE];

function formatCOP(v){
  try{ return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(v); }
  catch{ return `COP $${v}`; }
}
const $ = s => document.querySelector(s);

let selectedId = null;

/* ===== Lista (nombre + precio) ===== */
function renderList(filter=''){
  const ul = $('#serviceList'); ul.innerHTML = '';
  const q = filter.trim().toLowerCase();
  SERVICES
    .filter(s => s.name.toLowerCase().includes(q))
    .sort((a,b)=>a.name.localeCompare(b.name,'es'))
    .forEach(svc=>{
      const li = document.createElement('li');
      li.className = 'row'; li.dataset.id = svc.id;
      if(svc.id === selectedId) li.classList.add('active');

      const name  = Object.assign(document.createElement('div'), {className:'name',  textContent:svc.name});
      const price = Object.assign(document.createElement('div'), {className:'price', textContent:formatCOP(svc.price)});
      li.append(name, price);
      li.addEventListener('click', ()=>selectService(svc.id));
      ul.appendChild(li);
    });
  if(!ul.children.length) ul.innerHTML = `<li style="color:#6b7280;padding:10px;">Sin resultados…</li>`;
}

/* ===== Detalle (solo nombre + precio para esta versión) ===== */
function selectService(id){
  selectedId = id; renderList($('#search').value);
  const svc = SERVICES.find(s=>s.id===id); if(!svc) return;

  $('#placeholder').classList.add('hide');
  $('#detailCard').classList.remove('hide');

  $('#dName').textContent  = svc.name;
  $('#dPrice').textContent = formatCOP(svc.price);

  // Ocultar lo que no usamos
  const etaItem   = document.getElementById('dEta')?.closest('.meta-item');
  const stockItem = document.getElementById('dStock')?.closest('.meta-item');
  if(etaItem) etaItem.style.display='none';
  if(stockItem) stockItem.style.display='none';
  const desc = $('#dDesc'); if(desc) desc.textContent = '';
  const promo = $('#dPromo'); if(promo) promo.classList.add('hide');
  const btnEdit = $('#btnEdit'); if(btnEdit) btnEdit.style.display='none';
  const btnDelete = $('#btnDelete'); if(btnDelete) btnDelete.style.display='none';
}

/* ===== Modal: abrir/cerrar y vista previa ===== */
function openModal(){
  $('#serviceModal').classList.add('show');
  document.body.style.overflow='hidden';
}
function closeModal(){
  $('#serviceModal').classList.remove('show');
  document.body.style.overflow='';
  $('#modalForm').reset();
  $('#mPreview').style.display='none';
  $('#mPreview').src='';
}
function bindModal(){
  $('#btnAddModal')?.addEventListener('click', openModal);
  $('#modalClose')?.addEventListener('click', closeModal);
  $('#modalCancel')?.addEventListener('click', closeModal);
  $('#modalBackdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

  // Vista previa imagen
  $('#mImg')?.addEventListener('change', (e)=>{
    const file = e.target.files?.[0];
    if(!file) { $('#mPreview').style.display='none'; $('#mPreview').src=''; return; }
    const url = URL.createObjectURL(file);
    $('#mPreview').src = url;
    $('#mPreview').style.display='block';
  });

  // Guardar (solo demo: añade a la lista local y cierra)
  $('#modalForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name  = $('#mName').value.trim();
    const price = Number($('#mPrice').value || 0);
    const eta   = $('#mETA').value.trim();
    const desc  = $('#mDesc').value.trim();
    if(!name || price<=0){ alert('Completa nombre y precio.'); return; }

    const id = name.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9\-]/g,'').slice(0,30)
              || 'svc-'+Math.random().toString(36).slice(2,8);

    SERVICES.push({ id, name, price }); // agregamos solo lo que mostramos en la lista
    closeModal();
    renderList($('#search').value);
    selectService(id); // muestra detalle
    // (eta, desc e imagen quedan listos si luego decides usarlos/persistirlos)
  });
}

/* ===== Búsqueda ===== */
function bindSearch(){
  $('#search')?.addEventListener('input', e=>renderList(e.target.value));
}

/* ===== Init ===== */
(function init(){
  bindSearch();
  bindModal();
  renderList('');
})();
