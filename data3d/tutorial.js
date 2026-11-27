/* Guía breve de la vista principal. No pausa el reloj ni bloquea el lienzo 3D. */
const PASOS = [
  {
    titulo: 'Explora Kennedy',
    texto: 'Arrastra la maqueta para girar. Usa la rueda del ratón o pellizca la pantalla para acercarte y alejarte.',
    destino: null
  },
  {
    titulo: 'Compara dos escenarios',
    texto: 'Alterna entre “Kennedy sin propuesta” y “Kennedy con propuesta” para ver cómo cambia el territorio.',
    destino: '#lp-esc'
  },
  {
    titulo: 'Elige una simulación',
    texto: 'Abre Simulaciones y selecciona una de las seis tarjetas. Cada una muestra un tema y sus datos.',
    destino: () => matchMedia('(max-width:1099px)').matches ? '#lp-izq-tog' : '#lp-seis'
  },
  {
    titulo: 'Controla el tiempo',
    texto: 'En la barra de años puedes reproducir, pausar, volver al año 1 y cambiar la velocidad de la simulación.',
    destino: '#lp-anos'
  },
  {
    titulo: 'Consulta el tablero',
    texto: 'El tablero muestra los indicadores mientras avanza la simulación. En celular, ábrelo con el botón “Tablero”.',
    destino: () => matchMedia('(max-width:1099px)').matches ? '#lp-tab-tog' : '#lp-tablero'
  },
  {
    titulo: 'Escucha el recorrido',
    texto: '“Guion narrado” reproduce la explicación con subtítulos y cambia de simulación en cada parte del relato.',
    destino: '#gn-btn'
  },
  {
    titulo: 'Regresa a la vista principal',
    texto: 'Pulsa “Vista principal” cuando quieras volver a la cámara inicial. Puedes abrir esta guía otra vez con “Ayuda”.',
    destino: '#lp-home'
  }
];

export function iniciarTutorial() {
  if (document.getElementById('kt-help')) return;
  const css = document.createElement('style');
  css.textContent = `
    #kt-help{position:fixed;z-index:2147482001;top:14px;right:14px;padding:8px 13px;border:1px solid rgba(201,242,122,.55);border-radius:999px;background:rgba(14,20,24,.92);color:#f1f6ea;font:600 12px system-ui,sans-serif;cursor:pointer}
    #kt-help:hover,#kt-help:focus-visible{background:#293723;outline:2px solid #c9f27a;outline-offset:2px}
    #kt-ring{position:fixed;z-index:2147481999;pointer-events:none;border:2px solid #c9f27a;border-radius:14px;box-shadow:0 0 0 5px rgba(201,242,122,.22),0 0 28px rgba(201,242,122,.45);transition:top .25s,left .25s,width .25s,height .25s;display:none}
    #kt-card{position:fixed;z-index:2147482000;left:50%;bottom:84px;transform:translateX(-50%);width:min(370px,calc(100vw - 24px));max-height:calc(100dvh - 110px);overflow:auto;box-sizing:border-box;padding:20px;border:1px solid rgba(201,242,122,.5);border-radius:18px;background:rgba(12,18,22,.96);box-shadow:0 20px 60px rgba(0,0,0,.55);color:#f1f6ea;font:400 14px/1.5 system-ui,sans-serif}
    #kt-card[hidden]{display:none}
    #kt-card .kt-count{color:#c9f27a;font:700 10px system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
    #kt-card h2{margin:7px 0 8px;font:650 21px/1.15 system-ui,sans-serif}
    #kt-card p{margin:0;color:#d3dbd0}
    #kt-card .kt-actions{display:flex;align-items:center;gap:8px;margin-top:18px}
    #kt-card button{border:1px solid rgba(255,255,255,.2);border-radius:9px;padding:8px 12px;background:rgba(255,255,255,.08);color:#fff;font:600 12px system-ui,sans-serif;cursor:pointer}
    #kt-card button:hover,#kt-card button:focus-visible{outline:2px solid #c9f27a;outline-offset:2px}
    #kt-card .kt-next{background:#c9f27a;color:#182014;border-color:#c9f27a}
    #kt-card .kt-skip{margin-left:auto;border-color:transparent;background:transparent;color:#b8c2b5}
    @media(max-width:1099px){#kt-card{bottom:174px;max-height:calc(100dvh - 190px);padding:16px}#kt-help{top:auto;right:10px;bottom:174px}}
  `;
  document.head.appendChild(css);

  const help = document.createElement('button');
  help.id = 'kt-help'; help.type = 'button'; help.textContent = 'Ayuda'; help.setAttribute('aria-label', 'Abrir tutorial de la plataforma');
  const ring = document.createElement('div'); ring.id = 'kt-ring'; ring.setAttribute('aria-hidden', 'true');
  const card = document.createElement('section'); card.id = 'kt-card'; card.hidden = true;
  card.setAttribute('role', 'region'); card.setAttribute('aria-label', 'Tutorial de la plataforma');
  card.innerHTML = '<span class="kt-count"></span><h2></h2><p></p><div class="kt-actions"><button type="button" class="kt-prev">Atrás</button><button type="button" class="kt-next">Siguiente</button><button type="button" class="kt-skip">Cerrar</button></div>';
  document.body.append(help, ring, card);

  let paso = 0, abierto = false, timer = null;
  const destino = () => {
    const selector = PASOS[paso].destino;
    return selector ? document.querySelector(typeof selector === 'function' ? selector() : selector) : null;
  };
  const ubicar = () => {
    const el = destino(), r = el?.getBoundingClientRect();
    if (!r || r.width < 1 || r.height < 1 || r.bottom < 0 || r.top > innerHeight) { ring.style.display = 'none'; return; }
    ring.style.display = 'block';
    const left = Math.max(4, r.left - 4), top = Math.max(4, r.top - 4);
    ring.style.left = left + 'px';
    ring.style.top = top + 'px';
    ring.style.width = Math.max(0, Math.min(innerWidth - left - 4, r.width + 8)) + 'px';
    ring.style.height = Math.max(0, Math.min(innerHeight - top - 4, r.height + 8)) + 'px';
  };
  const mostrar = () => {
    const p = PASOS[paso];
    card.querySelector('.kt-count').textContent = `PASO ${paso + 1} DE ${PASOS.length}`;
    card.querySelector('h2').textContent = p.titulo;
    card.querySelector('p').textContent = p.texto;
    card.querySelector('.kt-prev').hidden = paso === 0;
    card.querySelector('.kt-next').textContent = paso === PASOS.length - 1 ? 'Terminar' : 'Siguiente';
    ubicar();
  };
  const cerrar = () => {
    abierto = false; card.hidden = true; help.hidden = false; ring.style.display = 'none';
    clearInterval(timer); timer = null;
    localStorage.setItem('kennedy-tutorial-v1', 'visto');
    help.focus();
  };
  const abrir = () => {
    paso = 0; abierto = true; help.hidden = true; card.hidden = false; mostrar();
    timer = setInterval(ubicar, 700);
  };
  help.onclick = () => abierto ? cerrar() : abrir();
  card.querySelector('.kt-prev').onclick = () => { if (paso > 0) { paso--; mostrar(); } };
  card.querySelector('.kt-next').onclick = () => { if (paso < PASOS.length - 1) { paso++; mostrar(); } else cerrar(); };
  card.querySelector('.kt-skip').onclick = cerrar;
  addEventListener('resize', () => { if (abierto) ubicar(); });
  addEventListener('keydown', e => { if (abierto && e.key === 'Escape') cerrar(); });
  if (!localStorage.getItem('kennedy-tutorial-v1')) abrir();
}

