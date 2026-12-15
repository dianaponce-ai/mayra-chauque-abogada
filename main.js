/* =========================================================
   Mayra Chauque · Abogada — interacciones
   ========================================================= */

/* ⚙️ CONFIGURACIÓN — cambiá el número de WhatsApp acá
   Formato internacional sin "+", sin espacios ni guiones.
   Argentina celular: 549 + código de área sin 0 + número sin 15
   Ej: 11 2345-6789  →  5491123456789                        */
const CONFIG = {
  whatsapp: '5491158794027',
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
  if (header && !document.body.classList.contains('thanks-page')) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Menú mobile */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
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
  }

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
  if (!form) return;
  const tema = document.getElementById('tema');
  const extra = document.getElementById('extra');
  const errorBox = document.getElementById('formError');

  // Preguntas específicas por tema
  const PREGUNTAS = {
    sucesion: {
      titulo: 'Sobre la sucesión',
      campos: [
        { name: 'suc_vinculo', label: '¿Qué vínculo tenías con la persona fallecida?', type: 'select', options: ['Padre / madre', 'Cónyuge o pareja', 'Hermano/a', 'Abuelo/a', 'Otro'] },
        { name: 'suc_fecha', label: '¿Hace cuánto falleció?', type: 'select', options: ['Menos de 1 año', 'Entre 1 y 5 años', 'Más de 5 años'] },
        { name: 'suc_bienes', label: '¿Qué bienes hay?', type: 'select', options: ['Inmueble', 'Inmueble y otros bienes', 'Auto', 'Cuentas bancarias', 'No sé'] },
        { name: 'suc_ubicacion', label: '¿Dónde están los inmuebles?', type: 'select', options: ['CABA', 'Provincia de Buenos Aires', 'Otra provincia', 'No hay inmuebles'] },
        { name: 'suc_acuerdo', label: '¿Hay acuerdo entre los herederos?', type: 'select', options: ['Sí', 'No', 'En parte', 'Soy único/a heredero/a'] }
      ]
    },
    civil: {
      titulo: 'Sobre el inmueble o el conflicto',
      campos: [
        { name: 'civ_tipo', label: '¿De qué se trata?', type: 'select', options: ['Conflicto sobre un inmueble', 'Condominio / copropiedad', 'Alquiler', 'Contrato', 'Deuda o reclamo de dinero', 'Otro'] },
        { name: 'civ_ubicacion', label: '¿Dónde está el inmueble (si aplica)?', type: 'select', options: ['CABA', 'Provincia de Buenos Aires', 'Otra provincia', 'No aplica'] },
        { name: 'civ_docs', label: '¿Tenés documentación (escritura, contrato)?', type: 'select', options: ['Sí', 'No', 'Parcial'] }
      ]
    },
    laboral: {
      titulo: 'Sobre tu situación laboral',
      campos: [
        { name: 'lab_situacion', label: '¿Qué pasó?', type: 'select', options: ['Me despidieron', 'Accidente de trabajo / ART', 'Enfermedad laboral', 'Trabajo no registrado', 'Me deben sueldos o diferencias', 'Otro'] },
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
    familia: {
      titulo: 'Sobre el tema de familia',
      campos: [
        { name: 'fam_tema', label: '¿Qué necesitás?', type: 'select', options: ['Fijar o aumentar cuota alimentaria', 'Reclamar cuotas atrasadas', 'Régimen de comunicación', 'Cuidado personal de hijos', 'Unión convivencial', 'Otro'] },
        { name: 'fam_hijos', label: '¿Cuántos hijos y de qué edades?', type: 'text' }
      ]
    },
    previsional: {
      titulo: 'Sobre el trámite previsional',
      campos: [
        { name: 'prev_tema', label: '¿Qué necesitás?', type: 'select', options: ['Jubilación', 'Pensión', 'Reajuste de haberes', 'Otro'] },
        { name: 'prev_aportes', label: '¿Tenés los años de aportes?', type: 'select', options: ['Sí', 'No', 'No sé'] }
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
    if (d.get('modalidad')) lines.push(`*Modalidad:* ${d.get('modalidad')}`);
    extra.querySelectorAll('input, select').forEach((el) => {
      if (el.value.trim()) lines.push(`*${el.dataset.label}* ${el.value.trim()}`);
    });
    const msg = (d.get('mensaje') || '').trim();
    if (msg) lines.push('', `*Detalle:* ${msg}`);

    const url = waLink(lines.join('\n'));
    try { sessionStorage.setItem('mc_wa_url', url); } catch (err) {}
    // Abre WhatsApp en otra pestaña y lleva esta a la página de gracias
    window.open(url, '_blank', 'noopener');
    window.location.href = 'gracias.html';
  });
});

/* ---------- Servicios: carrusel, WhatsApp por tema y tema por URL ---------- */
document.addEventListener('DOMContentLoaded', () => {
  /* Links de WhatsApp con mensaje propio */
  document.querySelectorAll('[data-wa-text]').forEach((a) => {
    a.href = waLink(a.dataset.waText);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ?tema=sucesion preselecciona el tema del formulario */
  const tema = document.getElementById('tema');
  const param = new URLSearchParams(location.search).get('tema');
  if (tema && param && [...tema.options].some((o) => o.value === param)) {
    tema.value = param;
    tema.dispatchEvent(new Event('change'));
  }

  /* Carrusel */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach((car) => {
    const track = car.querySelector('.carousel__track');
    const slides = [...track.children];
    const dotsBox = car.querySelector('[data-dots]');
    const step = () => slides[0].getBoundingClientRect().width +
      parseFloat(getComputedStyle(track).columnGap || 0);
    const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
    const pages = () => Math.max(1, slides.length - perView() + 1);
    const current = () => Math.round(track.scrollLeft / step());
    const go = (i) => {
      const n = pages();
      const target = ((i % n) + n) % n;
      track.scrollTo({ left: target * step(), behavior: reduce ? 'auto' : 'smooth' });
    };

    const renderDots = () => {
      dotsBox.innerHTML = '';
      for (let i = 0; i < pages(); i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel__dot';
        b.setAttribute('aria-label', `Ir al servicio ${i + 1}`);
        b.addEventListener('click', () => go(i));
        dotsBox.appendChild(b);
      }
      update();
    };
    const update = () => {
      const c = current();
      dotsBox.querySelectorAll('.carousel__dot').forEach((d, i) =>
        d.setAttribute('aria-current', String(i === c)));
    };

    car.querySelector('[data-prev]').addEventListener('click', () => go(current() - 1));
    car.querySelector('[data-next]').addEventListener('click', () => go(current() + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    window.addEventListener('resize', renderDots);
    renderDots();

    /* Avance automático suave; se pausa al pasar el mouse, tocar o enfocar */
    if (!reduce) {
      let paused = false;
      ['mouseenter', 'focusin', 'touchstart'].forEach((ev) =>
        car.addEventListener(ev, () => { paused = true; }, { passive: true }));
      ['mouseleave', 'focusout'].forEach((ev) =>
        car.addEventListener(ev, () => { paused = false; }));
      setInterval(() => {
        if (!paused && !document.hidden && pages() > 1) go(current() + 1);
      }, 5500);
    }
  });
});
