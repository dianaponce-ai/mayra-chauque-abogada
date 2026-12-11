/* =========================================================
   Mayra Chauque · Abogada — interacciones
   ========================================================= */

/* ⚙️ CONFIGURACIÓN — cambiá el número de WhatsApp acá
   Formato internacional sin "+", sin espacios ni guiones.
   Argentina celular: 549 + código de área sin 0 + número sin 15
   Ej: 11 2345-6789  →  5491123456789                        */
const CONFIG = {
  whatsapp: '5491100000000',
  saludo: 'Hola Dra. Mayra, quiero hacer una consulta.'
};

const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

document.addEventListener('DOMContentLoaded', () => {
  /* Año en el footer */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Links de WhatsApp genéricos */
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(CONFIG.saludo);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* Header al hacer scroll */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menú mobile */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const closeNav = () => {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeNav());

  /* Animaciones de entrada */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;
  document.querySelectorAll('.reveal').forEach((el) =>
    io ? io.observe(el) : el.classList.add('is-visible')
  );

  /* ---------- Formulario ---------- */
  const form = document.getElementById('form');
  const tema = document.getElementById('tema');
  const extra = document.getElementById('extra');
  const errorBox = document.getElementById('formError');

  // Preguntas específicas por tema
  const PREGUNTAS = {
    art: {
      titulo: 'Sobre el accidente de trabajo',
      campos: [
        { name: 'art_aseguradora', label: '¿Cuál es tu ART?', type: 'text' },
        { name: 'art_lesion', label: '¿Qué lesión tuviste?', type: 'text' },
        { name: 'art_denuncia', label: '¿Se hizo la denuncia a la ART?', type: 'select', options: ['Sí', 'No', 'No sé'] },
        { name: 'art_alta', label: '¿Ya te dieron el alta?', type: 'select', options: ['Sí', 'No', 'Todavía en tratamiento'] }
      ]
    },
    transito: {
      titulo: 'Sobre el accidente de tránsito',
      campos: [
        { name: 'tr_fecha', label: '¿Cuándo fue el accidente?', type: 'text', placeholder: 'Fecha aproximada' },
        { name: 'tr_rol', label: '¿Cómo ibas?', type: 'select', options: ['Conduciendo auto', 'En moto', 'En bicicleta', 'Como peatón', 'Como acompañante', 'En transporte público'] },
        { name: 'tr_lesiones', label: '¿Tuviste lesiones?', type: 'select', options: ['Sí', 'No, solo daños materiales'] },
        { name: 'tr_denuncia', label: '¿Hiciste la denuncia policial o al seguro?', type: 'select', options: ['Sí', 'No', 'No sé'] }
      ]
    },
    despido: {
      titulo: 'Sobre tu situación laboral',
      campos: [
        { name: 'lab_situacion', label: '¿Qué pasó?', type: 'select', options: ['Me despidieron', 'Trabajo no registrado / en negro', 'Me deben sueldos o diferencias', 'Otro'] },
        { name: 'lab_antiguedad', label: '¿Cuánto tiempo trabajaste ahí?', type: 'text' },
        { name: 'lab_registrado', label: '¿Estabas registrado/a?', type: 'select', options: ['Sí', 'No', 'Parcialmente'] }
      ]
    },
    divorcio: {
      titulo: 'Sobre el divorcio',
      campos: [
        { name: 'div_acuerdo', label: '¿Hay acuerdo con tu ex pareja?', type: 'select', options: ['Sí, de común acuerdo', 'No', 'En parte'] },
        { name: 'div_hijos', label: '¿Tienen hijos menores?', type: 'select', options: ['Sí', 'No'] },
        { name: 'div_bienes', label: '¿Hay bienes para dividir?', type: 'select', options: ['Sí', 'No', 'No sé'] }
      ]
    },
    alimentos: {
      titulo: 'Sobre la cuota alimentaria',
      campos: [
        { name: 'al_hijos', label: '¿Cuántos hijos y de qué edades?', type: 'text' },
        { name: 'al_situacion', label: '¿Qué necesitás?', type: 'select', options: ['Fijar una cuota', 'Aumentar la cuota', 'Reclamar cuotas atrasadas', 'Bajar la cuota que pago'] },
        { name: 'al_trabajo', label: '¿El otro progenitor trabaja registrado?', type: 'select', options: ['Sí', 'No', 'No sé'] }
      ]
    },
    comunicacion: {
      titulo: 'Sobre el régimen de comunicación',
      campos: [
        { name: 'rc_hijos', label: '¿Cuántos hijos y de qué edades?', type: 'text' },
        { name: 'rc_situacion', label: '¿Cuál es la situación actual?', type: 'select', options: ['No me deja ver a mis hijos', 'Queremos acordar un régimen', 'Hay incumplimientos', 'Quiero mudarme con mis hijos'] }
      ]
    },
    adopcion: {
      titulo: 'Sobre la adopción por integración',
      campos: [
        { name: 'ad_edad', label: '¿Qué edad tiene la niña/el niño?', type: 'text' },
        { name: 'ad_vinculo', label: '¿Están casados o en unión convivencial?', type: 'select', options: ['Casados', 'Unión convivencial', 'Ninguna'] },
        { name: 'ad_otro', label: '¿El otro progenitor biológico está presente?', type: 'select', options: ['Sí', 'No', 'Falleció', 'No figura'] }
      ]
    },
    sucesion: {
      titulo: 'Sobre la sucesión',
      campos: [
        { name: 'suc_fallecido', label: '¿Quién falleció? (vínculo con vos)', type: 'text' },
        { name: 'suc_herederos', label: '¿Cuántos herederos hay?', type: 'text' },
        { name: 'suc_bienes', label: '¿Qué bienes hay?', type: 'select', options: ['Inmueble', 'Auto', 'Cuentas bancarias', 'Varios', 'No sé'] }
      ]
    }
  };

  const renderExtra = (key) => {
    const cfg = PREGUNTAS[key];
    extra.innerHTML = '';
    if (!cfg) { extra.hidden = true; return; }
    const title = document.createElement('p');
    title.className = 'form__extra-title';
    title.textContent = cfg.titulo;
    extra.appendChild(title);
    cfg.campos.forEach((c) => {
      const label = document.createElement('label');
      label.className = 'field';
      const span = document.createElement('span');
      span.textContent = c.label;
      label.appendChild(span);
      let input;
      if (c.type === 'select') {
        input = document.createElement('select');
        input.appendChild(new Option('Elegí una opción', ''));
        c.options.forEach((o) => input.appendChild(new Option(o, o)));
      } else {
        input = document.createElement('input');
        input.type = 'text';
        if (c.placeholder) input.placeholder = c.placeholder;
      }
      input.name = c.name;
      input.dataset.label = c.label;
      label.appendChild(input);
      extra.appendChild(label);
    });
    extra.hidden = false;
  };

  tema.addEventListener('change', () => renderExtra(tema.value));

  // Botones "Consultar por este tema" preseleccionan el tema
  document.querySelectorAll('[data-select]').forEach((a) =>
    a.addEventListener('click', () => {
      tema.value = a.dataset.select;
      renderExtra(tema.value);
    })
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    let ok = true;
    form.querySelectorAll('[required]').forEach((el) => {
      const field = el.closest('.field');
      const valid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
      if (field) field.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      errorBox.textContent = 'Completá los campos obligatorios y aceptá el contacto por WhatsApp.';
      errorBox.hidden = false;
      return;
    }

    const d = new FormData(form);
    const temaTxt = tema.options[tema.selectedIndex].text;
    const lines = [
      'Hola Dra. Mayra, quiero hacer una consulta.',
      '',
      `*Nombre:* ${d.get('nombre')} ${d.get('apellido')}`,
      `*WhatsApp:* ${d.get('telefono')}`,
      `*Localidad:* ${d.get('localidad')}`,
      `*Tema:* ${temaTxt}`
    ];
    extra.querySelectorAll('input, select').forEach((el) => {
      if (el.value.trim()) lines.push(`*${el.dataset.label}* ${el.value.trim()}`);
    });
    const msg = (d.get('mensaje') || '').trim();
    if (msg) lines.push('', `*Detalle:* ${msg}`);

    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  });
});
