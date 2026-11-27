/* GUION NARRADO (copia simulador-kennedy-guion): el audio de la autora, sin silencios, con subtítulos
   y el simulador que cambia solo de simulación y de escenario (sin / con propuesta) según lo que dice.
   Tiempos: inicio de cada bloque medido en las pausas largas del audio; dentro del bloque, cada frase
   ocupa un tiempo proporcional a su largo. */
const AUDIO = 'data3d/guion_narrado.mp3?v=1';
export const BLOQUES = [
  { t: 0, sim: 13, f: [
    'El simulador evalúa las consecuencias del modelo urbano-arquitectónico a partir de los tres macromodelos que orientaron la propuesta.',
    'El principal es el ecocéntrico, que analiza las poblaciones de especies, sus interacciones, la conectividad ecológica y el índice de biodiversidad de Shannon.',
    'El segundo es la circularidad de recursos, que evalúa la generación, acumulación y aprovechamiento de residuos orgánicos.',
    'Y el tercero es el comercio ecológico, que analiza la producción local, el abastecimiento y la capacidad de los mercados.',
    'Mediante sus gráficas se comparan seis escenarios con y sin propuesta durante quince años.'] },
  { t: 42.56, par: 1, f: [
    'Simulación 1. Crecimiento poblacional y abastecimiento.',
    'En la primera simulación se evalúa qué pasaría si aumenta la población de Kennedy y, por ende, la demanda de alimentos.',
    'Se parte de datos de población, consumo por habitante, alimentos que ingresan a Corabastos y capacidad de sus bodegas.',
    'Al aumentar la población, aumentan los camiones, los residuos y los déficits alimentarios.',
    'Los Game Over ocurren cuando se saturan las capacidades de almacenamiento o no se logra cubrir la demanda alimentaria.',
    'Sin propuesta, el simulador alcanza un Game Over en el sexto año por exceso de residuos.',
    'Con propuesta, aparecen huertas hidropónicas en edificios y parques. Los mercados barriales se distribuyen según la producción cercana y la población de cada sector.',
    'Cada mercado tiene un límite de almacenamiento e incorpora centros de compostaje, que tratan los residuos y recuperan nutrientes para las huertas. También se reduce un 50 % la capacidad de las bodegas de Corabastos, destinando a la ampliación del humedal.',
    'Con propuesta no se alcanza ningún Game Over durante los quince años. La red logra abastecer la demanda alimentaria, disminuye la dependencia de Corabastos y evita la saturación de residuos.',
    'Así, la propuesta responde al comercio ecológico y la circularidad de recursos.'] },
  { t: 120.09, par: 2, f: [
    'Simulación 2. Cierre vial y abastecimiento.',
    'En la segunda simulación se presenta el escenario de qué pasaría si se cierra la avenida de Las Américas.',
    'Sin propuesta, los vehículos se desvían y la cobertura alimentaria del sector más afectado llega al 68,6 %. Se alcanza un Game Over en el año catorce por deterioro de los humedales, al perder más del 30 % de su capacidad funcional.',
    'Con propuesta, los mercados barriales, las huertas y las conexiones peatonales reducen la dependencia de esta vía.',
    'No se alcanza ningún Game Over y el abastecimiento del sector más afectado se mantiene en el 96,1 %.',
    'Así se evalúa la respuesta del comercio ecológico y las conexiones urbanas.'] },
  { t: 160.38, par: 3, f: [
    'Simulación 3. Aumento de residuos orgánicos.',
    'En la tercera simulación se evalúa qué pasaría si aumenta la generación de residuos orgánicos.',
    'Sin propuesta, aumenta la presión sobre los humedales y se alcanza un Game Over en el año catorce por pérdida de su capacidad funcional.',
    'Con propuesta, las Estaciones Circulares y centros de compostaje permiten recibir y tratar los residuos cerca de donde se generan.',
    'No se alcanza ningún Game Over y las estaciones llegan solamente al 22 % de saturación, por debajo del límite del 100 %.',
    'Esto muestra cómo las infraestructuras distribuidas permiten responder al macromodelo de circularidad de recursos.'] },
  { t: 199.67, par: 4, f: [
    'Simulación 4. Migración de aves y biodiversidad.',
    'En la cuarta simulación se evalúa qué pasaría si aumenta masivamente la llegada de aves migratorias a los humedales de Kennedy.',
    'Sin propuesta, las aves deben atravesar la avenida que divide los hábitats para desplazarse entre sus zonas de alimentación y descanso. Esto aumenta los atropellamientos y afecta su bienestar.',
    'Se establece un Game Over cuando más del 20 % de los intentos de cruce termina en atropellamiento. Para este escenario se plantea un colapso en el sexto año al superar ese límite.',
    'Con propuesta, un puente elevado de fauna conecta los dos lados del humedal, permitiendo que los animales crucen sin exponerse a los vehículos.',
    'Además, los corredores vegetales conducen hacia el puente, mientras los árboles y refugios ofrecen espacios de alimentación y descanso.',
    'Así se evalúa cómo estas intervenciones pueden reducir los atropellamientos y conservar las especies, respondiendo al macromodelo ecocéntrico.'] },
  { t: 256.56, par: 5, f: [
    'Simulación 5. Presión inmobiliaria y transformación del suelo.',
    'En la quinta simulación se evalúa qué pasaría si aumentan los precios del suelo y la presión inmobiliaria en Kennedy.',
    'Sin propuesta, la valorización puede desplazar habitantes y transformar espacios verdes en nuevas construcciones, reduciendo la biodiversidad y fragmentando los hábitats.',
    'Se plantean Game Over cuando el desplazamiento de hogares supera el límite establecido, se pierde más del 20 % del suelo ecológico o disminuye demasiado la conectividad de las áreas verdes.',
    'Con propuesta, Bavaria Común reutiliza edificios industriales para incorporar equipamientos y servicios cercanos. También se protegen espacios productivos y se crean corredores vegetales que conectan los hábitats.',
    'La simulación compara los precios del suelo, el desplazamiento, la biodiversidad y la conectividad ecológica.',
    'Sin embargo, con propuesta se alcanza un Game Over en el año quince, cuando el tráfico llega al 130,1 %, superando el límite del 130 %.',
    'Esto muestra que todavía es necesario controlar el crecimiento del tráfico.'] },
  { t: 326.11, par: 6, f: [
    'Simulación 6. Participación comunitaria y gobernanza policéntrica.',
    'Finalmente, se evalúa qué pasaría si se implementa una red de huertas comunitarias cuyo funcionamiento depende de la participación y coordinación de los habitantes.',
    'Sin propuesta, las decisiones centralizadas dificultan la organización entre barrios y pueden dejar necesidades sin atender.',
    'Se plantean Game Over cuando la participación cae por debajo del mínimo establecido, una necesidad urgente permanece desatendida más de cuatro semanas o las huertas dejan de funcionar por falta de mantenimiento.',
    'Con propuesta, las juntas de acción comunal forman una federación policéntrica, donde los habitantes participan en las decisiones y los representantes rotan periódicamente.',
    'Los espacios comunitarios de Bavaria Común permiten coordinar las huertas, organizar su mantenimiento y distribuir los recursos según las necesidades de cada barrio.',
    'Se comparan la participación, las necesidades atendidas y la continuidad de las huertas para comprobar si la federación permite mantener estas iniciativas.',
    'Con propuesta no se alcanza ningún Game Over durante los quince años.',
    'Así se evalúa cómo la participación comunitaria puede sostener las intervenciones de los tres macromodelos.'] },
  { t: 396.69, sim: 14, f: [
    'Conclusión. Hallazgos y sostenibilidad.',
    'Los resultados muestran que los mercados y centros de compostaje permiten mantener el abastecimiento y gestionar los residuos, respondiendo al comercio ecológico y la circularidad de recursos.',
    'Desde el ecocentrismo, el puente de fauna y los corredores vegetales buscan conservar los hábitats y sus especies.',
    'Sin embargo, la quinta simulación muestra que todavía existen límites frente al crecimiento del tráfico.',
    'El principal hallazgo es que la arquitectura puede modificar las dinámicas del territorio, pero necesita funcionar como una red que conecte el abastecimiento, los residuos, las comunidades y los ecosistemas.'] }
];
const FIN = 487.95;

/* frases con su tiempo y la simulación que se muestra (sin propuesta = 2n-1, con propuesta = 2n) */
const F = [];
BLOQUES.forEach((b, i) => {
  const t1 = i + 1 < BLOQUES.length ? BLOQUES[i + 1].t : FIN, tot = b.f.reduce((a, s) => a + s.length, 0);
  let t = b.t, esc = b.sim || (b.par * 2 - 1);
  for (const s of b.f) {
    if (b.par) { if (/^(Sin embargo, )?con propuesta/i.test(s)) esc = b.par * 2; else if (/^sin propuesta/i.test(s)) esc = b.par * 2 - 1; }
    F.push({ t, s, sim: esc, tit: b.par ? `Simulación ${b.par} · ${esc % 2 ? 'sin' : 'con'} propuesta` : (b.sim === 14 ? 'Conclusión' : 'Introducción') });
    t += (t1 - b.t) * s.length / tot;
  }
});

const css = document.createElement('style');
css.textContent = `
#gn-btn{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:9000;display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(12,16,20,.78);backdrop-filter:blur(10px);color:#fff;font:600 14px/1 system-ui,sans-serif;cursor:pointer}
#gn-btn:hover{background:rgba(30,40,48,.9)}
#gn-sub{position:fixed;left:50%;transform:translateX(-50%);bottom:66px;z-index:9000;width:min(820px,calc(100vw - 32px));padding:12px 18px 14px;border-radius:14px;background:rgba(10,14,18,.8);backdrop-filter:blur(10px);color:#fff;font:400 17px/1.45 system-ui,sans-serif;text-align:center;display:none;overflow:hidden}
#gn-sub.on{display:block}
#gn-sub b{display:block;font:700 11px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9f27a;margin-bottom:6px}
#gn-bar{position:absolute;left:0;bottom:0;height:3px;background:#c9f27a}
@media (max-width:640px){#gn-sub{font-size:15px;bottom:60px}}`;
document.head.appendChild(css);

const audio = new Audio(AUDIO); audio.preload = 'auto';
const btn = document.createElement('button'); btn.id = 'gn-btn'; btn.type = 'button';
const sub = document.createElement('div'); sub.id = 'gn-sub'; sub.setAttribute('aria-live', 'polite');
document.body.append(btn, sub);
const pinta = () => { btn.innerHTML = audio.paused ? '▶&nbsp; Guion narrado' : '❚❚&nbsp; Pausar guion'; };
pinta();

let simAct = null, iAct = -1;
const escoger = (id) => {
  if (id === simAct) return; simAct = id;
  const ir = () => { if (window.KEN_ESCOGER) window.KEN_ESCOGER(id); else setTimeout(ir, 500); }; ir();
};
const tic = () => {
  const t = audio.currentTime; let i = 0; while (i + 1 < F.length && F[i + 1].t <= t) i++;
  if (i !== iAct) { iAct = i; sub.innerHTML = `<b>${F[i].tit}</b>${F[i].s}<i id="gn-bar"></i>`; escoger(F[i].sim); }
  const bar = document.getElementById('gn-bar'); if (bar) bar.style.width = (100 * t / (audio.duration || FIN)) + '%';
};
btn.onclick = () => { if (audio.paused) { sub.classList.add('on'); audio.play().catch(e => console.warn('guion:', e)); } else audio.pause(); };
audio.addEventListener('play', pinta); audio.addEventListener('pause', pinta); audio.addEventListener('timeupdate', tic);
audio.addEventListener('ended', () => { pinta(); setTimeout(() => sub.classList.remove('on'), 4000); });
window.KEN_GUION = { audio, frases: F };
