/* ====== EDITA AQUÍ TUS DATOS ====== */
const CONFIG = {
  nombre: 'Angel Asaff',
  descripcion: 'Hola soy un estudiante de prepa, apenas estoy aprendiendo a como programar si me quieres conocer mas mandame un mensaje aqui.',
  intereses: ['Programación', 'Tecnología', 'Avances tecnologicos de la humanidad'],
  telefono: '525613782416', /* código de país + 10 dígitos, sin +, espacios ni guiones. Ej. México: 525512345678 */
  mensaje: 'Hola, vi tu página sobre memoria histórica y me gustaría conversar.'
};

/* ====== DATOS ====== */
const ETAPAS = [
  {y:'1889–1913', t:'Infancia y juventud', p:'Adolf Hitler nació el 20 de abril de 1889 en Braunau am Inn, entonces parte de Austria-Hungría. Tuvo una relación difícil con su padre, Alois. Soñaba con ser artista, pero la Academia de Bellas Artes de Viena lo rechazó en 1907 y 1908. Vivió en Viena con pocos recursos, donde absorbió ideas nacionalistas y antisemitas muy extendidas en la política de la época. En 1913 se mudó a Múnich.', f:['Nació en Braunau am Inn, Austria','Fue rechazado dos veces por la Academia de Bellas Artes de Viena','Se instaló en Múnich en 1913']},
  {y:'1914–1923', t:'Guerra y primeros pasos políticos', p:'Durante la Primera Guerra Mundial sirvió en el ejército alemán como mensajero y recibió la Cruz de Hierro. La derrota de Alemania y el Tratado de Versalles alimentaron su resentimiento. En 1919 entró a un pequeño partido que luego sería el Partido Nazi (NSDAP), y en 1921 ya lo dirigía. En noviembre de 1923 intentó un golpe de Estado en Múnich, el Putsch de la Cervecería, que fracasó.', f:['Combatió en la Primera Guerra Mundial','Asumió el liderazgo del Partido Nazi en 1921','El golpe de Múnich de 1923 fracasó']},
  {y:'1924–1932', t:'Prisión, Mein Kampf y ascenso', p:'Fue condenado a cinco años por alta traición, pero salió en menos de uno. En la cárcel de Landsberg dictó Mein Kampf, un libro lleno de odio racial y antisemitismo. Al salir decidió buscar el poder por vías legales. La crisis económica de 1929 y el desempleo masivo hicieron crecer al partido, que en julio de 1932 se convirtió en la fuerza más votada de Alemania.', f:['Escribió Mein Kampf en prisión','La Gran Depresión impulsó al partido','En 1932 el NSDAP obtuvo cerca del 37 % de los votos']},
  {y:'1933–1938', t:'De canciller a dictador', p:'El 30 de enero de 1933 el presidente Hindenburg lo nombró canciller. Tras el incendio del Reichstag y la Ley Habilitante, eliminó a la oposición, a los sindicatos y a los demás partidos. En 1934, a la muerte de Hindenburg, se proclamó Führer. Las Leyes de Núremberg (1935) quitaron derechos a los judíos, y la Noche de los Cristales Rotos (noviembre de 1938) mostró la violencia abierta contra ellos.', f:['Canciller desde el 30 de enero de 1933','Dictadura de partido único y censura','Leyes de Núremberg en 1935']},
  {y:'1939–1945', t:'Guerra, genocidio y final', p:'El 1 de septiembre de 1939 Alemania invadió Polonia y comenzó la Segunda Guerra Mundial. En 1941 atacó a la Unión Soviética. Mientras tanto, su régimen organizó el asesinato de los judíos de Europa. Con la derrota a las puertas de Berlín, Hitler se suicidó el 30 de abril de 1945 en su búnker. Alemania se rindió el 8 de mayo. La guerra dejó decenas de millones de muertos.', f:['Invasión de Polonia: 1 de septiembre de 1939','Genocidio de los judíos europeos','Se suicidó en Berlín el 30 de abril de 1945']}
];

const LUGARES = [
  {n:'Braunau am Inn', c:'Austria', t:'Aquí nació Hitler en 1889, en una pequeña ciudad fronteriza sobre el río Inn. Solo vivió allí sus primeros años de infancia.', h:'Su casa natal ha sido un tema delicado: Austria busca evitar que se convierta en un lugar de peregrinación neonazi.'},
  {n:'Viena', c:'Austria', t:'Capital del Imperio Austro-Húngaro. Hitler vivió aquí entre 1908 y 1913, sin éxito como artista y en condiciones modestas, y se empapó de la política nacionalista de la ciudad.', h:'Hoy Viena es una ciudad que recuerda y documenta ese pasado, con museos y memoriales dedicados a las víctimas.'},
  {n:'Múnich', c:'Alemania', t:'Cuna del Partido Nazi. Aquí Hitler se unió al partido, intentó el golpe de 1923 y construyó su movimiento. Cerca de la ciudad se abrió Dachau en marzo de 1933, uno de los primeros campos de concentración.', h:'Dachau es hoy un memorial y museo que se puede visitar.'},
  {n:'Berlín', c:'Alemania', t:'Capital del Tercer Reich. Desde aquí se gobernó la dictadura. En enero de 1942, en una villa del barrio de Wannsee, altos funcionarios coordinaron la deportación y el asesinato de los judíos. Hitler murió en su búnker en abril de 1945.', h:'La ciudad alberga el Memorial a los Judíos Asesinados de Europa y el museo de la Topografía del Terror.'},
  {n:'Núremberg', c:'Alemania', t:'Sede de los grandes mítines nazis y lugar donde se aprobaron en 1935 las leyes que despojaron de derechos a los judíos.', h:'Entre 1945 y 1946 se celebraron aquí los Juicios de Núremberg, donde fueron juzgados altos dirigentes nazis.'},
  {n:'Polonia ocupada', c:'Europa del Este', t:'Los nazis construyeron en Polonia ocupada los campos de exterminio: Auschwitz-Birkenau, Treblinka, Sobibor, Belzec y Chelmno. Allí también se encerró a los judíos en guetos como el de Varsovia.', h:'Auschwitz-Birkenau es hoy memorial y museo; fue liberado por tropas soviéticas el 27 de enero de 1945.'}
];

const FASES = [
  {t:'Discriminación y exclusión (1933–1939)', p:'Los judíos fueron excluidos de empleos y escuelas, se boicotearon sus negocios y las Leyes de Núremberg les quitaron la ciudadanía. En la Noche de los Cristales Rotos, en 1938, se incendiaron sinagogas y se detuvo a miles de personas.'},
  {t:'Guetos y deportaciones (1939–1941)', p:'Tras invadir Polonia, los nazis encerraron a comunidades judías en guetos superpoblados, como los de Varsovia y Łódź. El hambre y las enfermedades mataron a decenas de miles de personas.'},
  {t:'Fusilamientos masivos (1941)', p:'Al invadir la Unión Soviética, unidades especiales llamadas Einsatzgruppen asesinaron a comunidades enteras a tiros. En Babi Yar, cerca de Kiev, más de 33 000 judíos fueron asesinados en dos días.'},
  {t:'La “Solución Final” (1942–1944)', p:'Tras la Conferencia de Wannsee, el régimen organizó la deportación en tren de judíos de toda Europa hacia campos de exterminio, donde la mayoría era asesinada en cámaras de gas. En Auschwitz-Birkenau murieron alrededor de 1,1 millones de personas.'},
  {t:'Otras víctimas del nazismo', p:'También fueron perseguidos y asesinados romaníes (gitanos), personas con discapacidad, prisioneros de guerra soviéticos, civiles polacos, opositores políticos, Testigos de Jehová y hombres homosexuales.'},
  {t:'Liberación, justicia y memoria (1945 en adelante)', p:'Los campos fueron liberados en 1945. Los Juicios de Núremberg juzgaron a dirigentes nazis. Hubo resistencia, como el levantamiento del gueto de Varsovia en 1943, y personas que arriesgaron su vida para salvar a otras. Desde 2005, la ONU recuerda cada 27 de enero el Día Internacional de Conmemoración de las Víctimas del Holocausto.'}
];

const $ = s => document.querySelector(s);

/* ====== BIOGRAFÍA ====== */
let actual = 0;
const tabsEl = $('#tabs'), panel = $('#panel');
ETAPAS.forEach((e, i) => {
  const b = document.createElement('button');
  b.className = 'tab'; b.type = 'button'; b.setAttribute('role', 'tab');
  b.innerHTML = '<b>' + e.y + '</b>' + e.t;
  b.addEventListener('click', () => mostrarEtapa(i));
  tabsEl.appendChild(b);
});
function mostrarEtapa(i) {
  actual = i;
  const e = ETAPAS[i];
  [...tabsEl.children].forEach((b, k) => b.setAttribute('aria-selected', k === i));
  panel.classList.remove('fade'); void panel.offsetWidth; panel.classList.add('fade');
  panel.innerHTML = '<span class="anio">' + e.y + '</span><h3>' + e.t + '</h3><p>' + e.p + '</p><ul>' +
    e.f.map(x => '<li>' + x + '</li>').join('') + '</ul>' +
    '<div class="nav2"><button type="button" id="ant"' + (i === 0 ? ' disabled' : '') + '>Anterior</button>' +
    '<button type="button" id="sig"' + (i === ETAPAS.length - 1 ? ' disabled' : '') + '>Siguiente</button></div>';
  $('#ant').onclick = () => mostrarEtapa(actual - 1);
  $('#sig').onclick = () => mostrarEtapa(actual + 1);
}
mostrarEtapa(0);

/* ====== LUGARES ====== */
const lugEl = $('#lugares'), det = $('#detalle');
LUGARES.forEach((l, i) => {
  const b = document.createElement('button');
  b.className = 'lug'; b.type = 'button';
  b.innerHTML = l.n + '<small>' + l.c + '</small>';
  b.addEventListener('click', () => mostrarLugar(i));
  lugEl.appendChild(b);
});
function mostrarLugar(i) {
  const l = LUGARES[i];
  [...lugEl.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  det.classList.remove('fade'); void det.offsetWidth; det.classList.add('fade');
  det.innerHTML = '<h3>' + l.n + ', ' + l.c + '</h3><p>' + l.t + '</p><p class="hoy"><b>Hoy:</b> ' + l.h + '</p>';
}
mostrarLugar(0);

/* ====== HOLOCAUSTO ====== */
const fasesEl = $('#fases');
FASES.forEach(f => {
  const d = document.createElement('details');
  d.innerHTML = '<summary>' + f.t + '</summary><p>' + f.p + '</p>';
  d.addEventListener('toggle', () => {
    if (d.open) fasesEl.querySelectorAll('details').forEach(o => { if (o !== d) o.open = false; });
  });
  fasesEl.appendChild(d);
});

// Contador animado al entrar en pantalla
let contado = false;
new IntersectionObserver((en, ob) => {
  if (en[0].isIntersecting && !contado) {
    contado = true; ob.disconnect();
    const meta = 6000000, dur = 2200, ini = performance.now();
    (function paso(t) {
      const p = Math.min((t - ini) / dur, 1), v = Math.round(meta * (1 - Math.pow(1 - p, 3)));
      $('#contador').textContent = v.toLocaleString('es-MX');
      if (p < 1) requestAnimationFrame(paso);
    })(ini);
  }
}, {threshold: .6}).observe($('#contador'));

// Velas
let velas = 0;
$('#btn-vela').addEventListener('click', () => {
  if (velas < 60) { const v = document.createElement('span'); v.className = 'vela'; $('#velas').appendChild(v); }
  velas++;
  $('#conteo').textContent = velas === 1 ? 'Hay 1 vela encendida en su memoria.' : 'Hay ' + velas + ' velas encendidas en su memoria.';
});

/* ====== SOBRE MÍ + WHATSAPP ====== */
$('#yo-nombre').textContent = CONFIG.nombre;
$('#yo-desc').textContent = CONFIG.descripcion;
$('#avatar').textContent = CONFIG.nombre.trim().charAt(0).toUpperCase();
$('#yo-chips').innerHTML = CONFIG.intereses.map(i => '<span>' + i + '</span>').join('');
$('#btn-wa').addEventListener('click', () => {
  const tel = CONFIG.telefono.replace(/\D/g, '');
  if (!/^\d{10,15}$/.test(CONFIG.telefono.replace(/\s/g, '')) || /X/i.test(CONFIG.telefono)) {
    $('#aviso-wa').textContent = 'Falta tu número: edita CONFIG.telefono al inicio del script.';
    return;
  }
  $('#aviso-wa').textContent = '';
  window.open('https://wa.me/' + tel + '?text=' + encodeURIComponent(CONFIG.mensaje), '_blank', 'noopener');
});

/* ====== BARRA DE PROGRESO Y MENÚ ACTIVO ====== */
const links = [...document.querySelectorAll('.nav a')];
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progreso').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, {passive: true});
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
document.querySelectorAll('header[id],section[id]').forEach(s => obs.observe(s));

/* ====== AMBIENTE: BRASAS EN LA PORTADA ====== */
const brasas = $('#ascuas');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 22; i++) {
    const a = document.createElement('span');
    a.className = 'ascua';
    a.style.left = Math.random() * 100 + '%';
    a.style.animationDuration = (6 + Math.random() * 8) + 's';
    a.style.animationDelay = (-Math.random() * 12) + 's';
    a.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
    brasas.appendChild(a);
  }
}