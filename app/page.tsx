'use client';

import { useEffect, useRef, useState } from 'react';

const services = [
  { title: 'Comunicazione', text: 'La comunicazione non è dire tutto. È capire cosa dire, a chi dirlo e come farlo arrivare nel modo giusto. Perché ogni attività ha qualcosa da raccontare, ma non tutte riescono a farlo percepire.', glyph: 'eye' },
  { title: 'Posizionamento', text: 'In un mercato pieno di alternative, essere presenti non basta. Troviamo ciò che rende la tua attività diversa e lo trasformiamo in qualcosa di riconoscibile.', glyph: 'rings' },
  { title: 'Strategia', text: 'Ogni risultato nasce da una direzione chiara. Costruiamo strategie digitali pensate per dare coerenza alle azioni, continuità alla comunicazione e valore nel tempo.', glyph: 'wave' },
  { title: 'Contenuti', text: 'Ogni attività ha qualcosa da raccontare. Il nostro compito è trasformarlo in contenuti capaci di attirare attenzione, trasmettere valore e rendere riconoscibile ciò che fai.', glyph: 'eye' },
  { title: 'Crescita', text: 'La crescita non si misura soltanto nei numeri. Si vede nelle richieste che arrivano, nelle opportunità che si creano e nel modo in cui le persone iniziano a percepire la tua attività.', glyph: 'rings' },
];

const competencies = ['Gestione social', 'Branding', 'Shooting', 'Video', 'Advertising', 'Siti web', 'Consulenze', 'Progetti speciali'];

const projectImages = [
  { src: '/projects/project-spa-suite.webp', alt: 'Fotocamera su treppiede durante uno shooting in una suite spa con vasca in legno' },
  { src: '/projects/project-02.webp', alt: 'Backstage di uno shooting in studio con il team Flabber' },
  { src: '/projects/project-03.webp', alt: 'Team Flabber al lavoro su un set fotografico' },
  { src: '/projects/project-evento-gimbal.webp', alt: 'Ripresa video con gimbal durante un evento serale all\'aperto' },
  { src: '/projects/project-04.webp', alt: 'Studio fotografico allestito per una produzione automotive' },
  { src: '/projects/project-05.webp', alt: 'Produzione video durante il detailing di una Ferrari' },
  { src: '/projects/project-spa-piscina.webp', alt: 'Fotocamera su treppiede davanti alla piscina idromassaggio di una spa' },
  { src: '/projects/project-06.webp', alt: 'Set creativo con macchina da cucire, luci e fumo scenico' },
  { src: '/projects/project-07.webp', alt: 'Ripresa video di una lavorazione industriale' },
];

const kineticWords = ['Made to move', 'Branding', 'Shooting', 'Video', 'Social', 'Advertising', 'Siti web', 'Strategia'];

const splitChars = (text: string, start: number) =>
  Array.from(text).map((char, index) => (
    <i className="ch" aria-hidden="true" key={index} style={{ '--i': start + index } as React.CSSProperties}>
      {char === ' ' ? ' ' : char}
    </i>
  ));

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const count = countRef.current;
    if (!count || !document.documentElement.classList.contains('welcome-active')) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { count.textContent = '100'; return; }
    // Stessa curva e durata della barra .intro-line (0.2s di ritardo, 3.1s)
    const start = performance.now() + 200;
    const duration = 3100;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      count.textContent = String(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const resetTop = () => window.scrollTo(0, 0);
    resetTop();
    requestAnimationFrame(resetTop);
    addEventListener('beforeunload', resetTop);
    return () => removeEventListener('beforeunload', resetTop);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-active', menuOpen);
    return () => document.documentElement.classList.remove('menu-active');
  }, [menuOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    const vertex = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
    const fragment = `
      precision highp float;
      uniform vec2 r;uniform vec2 m;uniform float t;
      mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
      float sp(vec3 p,float s){return length(p)-s;}
      float to(vec3 p,vec2 q){vec2 d=vec2(length(p.xz)-q.x,p.y);return length(d)-q.y;}
      float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
      float map(vec3 p){float z=t*.22;p.xy*=R(z+m.x*.24);p.yz*=R(-z*.7+m.y*.18);vec3 q=p;q.xz*=R(t*.28);float d=to(q,vec2(.7,.22));d=sm(d,sp(p-vec3(.5*sin(t*.31),.34*cos(t*.25),.14),.45),.3);d=sm(d,sp(p-vec3(-.46*cos(t*.22),-.32*sin(t*.3),-.1),.37),.27);return d;}
      vec3 nor(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
      void main(){vec2 u=(2.*gl_FragCoord.xy-r.xy)/r.y;vec3 ro=vec3(m.x*.18,m.y*.14,3.15),rd=normalize(vec3(u,-1.82));float d=0.,g=0.;vec3 p;bool h=false;for(int i=0;i<90;i++){p=ro+rd*d;float x=map(p);g+=.003/(.025+abs(x));if(x<.0015){h=true;break;}d+=x*.8;if(d>7.)break;}vec3 c=vec3(.012);c+=vec3(.14,.06,.3)*min(g*.06,.4);if(h){vec3 n=nor(p),l=normalize(vec3(-.6,.8,1.2));float di=max(dot(n,l),0.),ri=pow(1.-max(dot(n,-rd),0.),2.1),s=pow(max(dot(reflect(-l,n),-rd),0.),38.);vec3 ir=.55+.45*cos(6.283*(vec3(.02,.28,.58)+ri*.75+n.y*.12+t*.008));c=mix(vec3(.012,.01,.02),ir,ri*.9+.06)*(.12+di*.9)+ir*ri*1.25+s*1.5;}c*=1.-smoothstep(.55,1.5,length(u))*.7;c=c/(1.+c);c=pow(c,vec3(.82));gl_FragColor=vec4(c,1.);}`;

    const shader = (type: number, source: string) => {
      const item = gl.createShader(type)!;
      gl.shaderSource(item, source);
      gl.compileShader(item);
      return item;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const res = gl.getUniformLocation(program, 'r');
    const mouse = gl.getUniformLocation(program, 'm');
    const time = gl.getUniformLocation(program, 't');
    let mx = 0, my = 0, tx = 0, ty = 0, frame = 0;
    const move = (event: PointerEvent) => {
      tx = (event.clientX / innerWidth - .5) * 2;
      ty = (.5 - event.clientY / innerHeight) * 2;
    };
    const render = (now: number) => {
      const scale = Math.min(devicePixelRatio, innerWidth < 700 ? 1.1 : 1.45);
      const width = Math.floor(canvas.clientWidth * scale);
      const height = Math.floor(canvas.clientHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width; canvas.height = height; gl.viewport(0, 0, width, height);
      }
      mx += (tx - mx) * .035; my += (ty - my) * .035;
      gl.uniform2f(res, width, height); gl.uniform2f(mouse, mx, my); gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(render);
    };
    addEventListener('pointermove', move, { passive: true });
    frame = requestAnimationFrame(render);
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = document.querySelector<HTMLElement>('.progress');
    const hero = document.querySelector<HTMLElement>('.hero');
    const headerBlur = document.querySelector<HTMLElement>('.header-blur');
    const lightSections = Array.from(document.querySelectorAll<HTMLElement>('.teaser, .process, .work'));
    const band = document.querySelector<HTMLElement>('.kinetic-band');
    let lastY = scrollY;
    let skew = 0;
    let skewFrame = 0;
    const settleSkew = () => {
      skew *= .88;
      band?.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      skewFrame = Math.abs(skew) > .05 ? requestAnimationFrame(settleSkew) : 0;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.transform = `scaleX(${max ? scrollY / max : 0})`;
      headerBlur?.classList.toggle('on', scrollY > 40);
      headerBlur?.classList.toggle('light', lightSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 45 && rect.bottom > 45;
      }));
      if (reduced) return;
      if (hero) hero.style.setProperty('--hp', Math.min(scrollY / innerHeight, 1).toFixed(3));
      const velocity = scrollY - lastY;
      lastY = scrollY;
      skew = Math.max(-8, Math.min(8, skew + velocity * .08));
      if (!skewFrame) skewFrame = requestAnimationFrame(settleSkew);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (reduced) {
      document.querySelectorAll('.reveal').forEach((node) => node.classList.add('visible'));
      return () => removeEventListener('scroll', onScroll);
    }
    document.querySelectorAll<HTMLElement>('.competency').forEach((node, index) => node.style.setProperty('--stagger', `${(index % 2) * 90 + Math.floor(index / 2) * 70}ms`));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14 });
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    return () => { observer.disconnect(); removeEventListener('scroll', onScroll); cancelAnimationFrame(skewFrame); };
  }, []);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cursor = document.querySelector<HTMLElement>('.cursor-ring');
    if (reduced || !canHover || !cursor) return;

    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, frame = 0;
    const interactive = 'a, button, .competency, .project-frame, .studio-gallery figure, .service';
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY;
      cursor.classList.add('on');
      const target = event.target as Element | null;
      cursor.classList.toggle('hover', !!target?.closest(interactive));
    };
    const leave = () => cursor.classList.remove('on');
    const tick = () => {
      cx += (x - cx) * .2; cy += (y - cy) * .2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    frame = requestAnimationFrame(tick);

    const magnets = Array.from(document.querySelectorAll<HTMLElement>('.talk, .mail, .welcome-skip'));
    const magnetCleanups = magnets.map((item) => {
      const pull = (event: PointerEvent) => {
        const rect = item.getBoundingClientRect();
        item.style.translate = `${((event.clientX - rect.left - rect.width / 2) * .25).toFixed(1)}px ${((event.clientY - rect.top - rect.height / 2) * .35).toFixed(1)}px`;
      };
      const release = () => { item.style.translate = ''; };
      item.addEventListener('pointermove', pull);
      item.addEventListener('pointerleave', release);
      return () => { item.removeEventListener('pointermove', pull); item.removeEventListener('pointerleave', release); };
    });

    return () => {
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
      magnetCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !canHover) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-frame, .studio-gallery figure, .competency'));
    const cleanups = cards.map((card) => {
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - .5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - .5) * 2;
        card.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
        card.style.setProperty('--light-x', `${((x + 1) * 50).toFixed(1)}%`);
        card.style.setProperty('--light-y', `${((y + 1) * 50).toFixed(1)}%`);
      };
      const leave = () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--light-x', '50%');
        card.style.setProperty('--light-y', '50%');
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      return () => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    const carousel = document.querySelector<HTMLElement>('.project-carousel');
    const track = carousel?.querySelector<HTMLElement>('.project-track');
    if (!carousel || !track) return;

    const mobile = matchMedia('(max-width: 760px)');
    let animationFrame = 0;
    let loopDistance = 0;
    let offset = 0;
    let previousTime = 0;
    let running = false;

    const measure = () => {
      const frames = track.querySelectorAll<HTMLElement>('.project-frame');
      const first = frames[0];
      const repeatedFirst = frames[projectImages.length];
      if (!first || !repeatedFirst) return;
      loopDistance = repeatedFirst.offsetLeft - first.offsetLeft;
      if (loopDistance > 0) offset %= loopDistance;
    };

    const move = (time: number) => {
      if (!running) return;
      if (!previousTime) previousTime = time;
      const elapsed = Math.min(time - previousTime, 64);
      previousTime = time;
      if (loopDistance > 0) {
        offset = (offset + elapsed * .085) % loopDistance;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      animationFrame = requestAnimationFrame(move);
    };

    const start = () => {
      if (running || !mobile.matches) return;
      running = true;
      previousTime = 0;
      carousel.classList.add('mobile-ticker-active');
      track.dataset.mobileTicker = 'true';
      measure();
      animationFrame = requestAnimationFrame(move);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      previousTime = 0;
      carousel.classList.remove('mobile-ticker-active');
      delete track.dataset.mobileTicker;
      track.style.removeProperty('transform');
    };

    const updateMode = () => {
      if (mobile.matches) start();
      else stop();
    };
    const resume = () => { previousTime = 0; };
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    mobile.addEventListener('change', updateMode);
    document.addEventListener('visibilitychange', resume);
    updateMode();

    return () => {
      stop();
      resizeObserver.disconnect();
      mobile.removeEventListener('change', updateMode);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const dismissWelcome = () => {
    const root = document.documentElement;
    if (!root.classList.contains('welcome-active') || root.classList.contains('welcome-leaving')) return;
    root.classList.add('welcome-leaving');
    setTimeout(() => root.classList.remove('welcome-active', 'welcome-leaving'), 650);
  };

  return (
    <main>
      <div className="progress" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <div className="welcome-gate" role="dialog" aria-label="Benvenuto in Flabber Studio">
        <div className="intro-glow" aria-hidden="true" />
        <div className="intro-top">
          <span>Flabber Studio — Digital Agency</span>
          <button className="welcome-skip" type="button" onClick={dismissWelcome}>Entra <span>↗</span></button>
        </div>
        <div className="intro-center">
          <div className="intro-coin" aria-hidden="true">
            <i className="intro-ring" />
            <i className="intro-ring intro-ring-b" />
            <div className="intro-coin-face"><img src="/branding/flabber-symbol.png" alt="" /></div>
          </div>
          <p className="intro-word" aria-label="Flabber Studio">
            {Array.from('FLABBER').map((letter, index) => (
              <span key={index} aria-hidden="true"><i style={{ '--i': index } as React.CSSProperties}>{letter}</i></span>
            ))}
          </p>
          <p className="intro-sub" aria-hidden="true">STUDIO</p>
        </div>
        <div className="intro-bottom" aria-hidden="true">
          <p className="intro-tagline"><span><i>Made to</i></span> <span><em>move.</em></span></p>
          <p className="intro-count"><b ref={countRef}>0</b><span>%</span></p>
        </div>
        <div className="intro-line" aria-hidden="true"><span /></div>
        <div className="intro-wipe" aria-hidden="true"><span>Made to <em>move.</em></span></div>
      </div>
      <a className="floating-home-logo" href="#top" aria-label="Torna all'inizio della pagina">
        <img src="/branding/flabber-symbol.png" alt="" />
      </a>
      <div className="header-blur" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Flabber Studio - torna all'inizio"><span className="brand-lockup"><img src="/branding/flabber-lockup.png" alt="Flabber Studio" /></span></a>
        <nav aria-label="Navigazione principale"><a href="#top">Home</a><a href="#servizi">Servizi</a><a href="#progetti">Progetti</a><a href="#contatti">Contatti</a></nav>
        <a className="talk" href="#contatti">Parliamone <span>↗</span></a>
        <button className="menu-button" aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
      </header>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-navigation" aria-hidden={!menuOpen}>
        <a href="#top" onClick={closeMenu}>Home</a><a href="#servizi" onClick={closeMenu}>Servizi</a><a href="#progetti" onClick={closeMenu}>Progetti</a><a href="#contatti" onClick={closeMenu}>Contatti</a>
      </div>

      <section className="hero" id="top">
        <canvas ref={canvasRef} aria-label="Forma tridimensionale astratta animata" />
        <div className="vignette" />
        <p className="eyebrow">Flabber Studio · Digital Agency</p>
        <h1 aria-label="We make ideas move"><span>{splitChars('WE MAKE', 0)}</span><span>{splitChars('IDEAS ', 7)}<em>{splitChars('MOVE', 13)}</em></span></h1>
      </section>

      <section className="teaser" id="manifesto">
        <p><span>01</span> Manifesto</p>
        <div className="manifesto-stage">
          <div className="manifesto-heading">
            <h2 className="reveal">Non facciamo<br />solo <em>contenuti.</em></h2>
            <p className="manifesto-note reveal">Costruiamo identità riconoscibili, contenuti che parlano e strategie capaci di lasciare il segno.</p>
          </div>
          <figure className="manifesto-visual reveal">
            <div className="manifesto-card"><img src="/manifesto/human-machine.jpg" alt="Una mano umana e una mano robotica si avvicinano attraverso un cerchio luminoso" /></div>
            <figcaption><span>Human × Technology</span><span>Flabber Studio</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="kinetic-band" aria-hidden="true">
        {[0, 1].map((row) => (
          <div className={`kinetic-row kinetic-row-${row}`} key={row}>
            <div className="kinetic-track">
              {[...kineticWords, ...kineticWords].map((word, index) => <span key={index}>{word}<b>✦</b></span>)}
            </div>
          </div>
        ))}
      </div>

      <section className="services section" id="servizi">
        <div className="label reveal"><span>02</span>Cosa facciamo</div>
        <div className="services-title reveal"><h2>Tutto quello<br />che <em>ti serve.</em></h2><p>Dalla gestione dei social alla produzione di contenuti, dai siti web alla strategia digitale: coinvolgiamo le competenze necessarie per trasformare le idee in risultati concreti.</p></div>
        <div className="service-list">
          {services.map((service, index) => <article className="service reveal" key={service.title}><b>{String(index + 1).padStart(2, '0')}</b><h3>{service.title}</h3><p>{service.text}</p><i className={`glyph ${service.glyph}`} aria-hidden="true" /></article>)}
        </div>
      </section>

      <section className="competencies section">
        <div className="label reveal"><span>03</span>Le nostre competenze</div>
        <div className="competencies-head reveal"><h2>Un solo studio.<br /><em>Molte direzioni.</em></h2><p>Mettiamo attorno al progetto le persone e le competenze che servono davvero.</p></div>
        <div className="competency-grid">{competencies.map((item, index) => <div className="competency reveal" key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><i>↗</i></div>)}</div>
      </section>

      <section className="process section" id="metodo">
        <div className="label reveal"><span>04</span>Il nostro metodo</div>
        <div className="process-grid">
          <div className="process-copy">
            <h2 className="reveal">Una direzione.<br /><em>Azioni concrete.</em></h2>
            <p className="method-intro reveal">Ogni progetto parte da una comprensione reale dell&apos;attività che abbiamo davanti. Perché una presenza efficace non nasce da un singolo contenuto.</p>
          </div>
          <div className="method-map reveal" aria-label="Le tre fasi del metodo Flabber">
            <div className="method-orbits" aria-hidden="true"><i /><i /><i /></div>
            <div className="method-core" aria-hidden="true"><span>Idea</span><b>→</b><span>Presenza</span></div>
            <article className="method-node method-node-one">
              <div className="method-card-inner"><b>01</b><div><h3>Comprendiamo</h3><p>Analizziamo il contesto, le persone, il mercato e gli obiettivi reali.</p></div><span aria-hidden="true">↗</span></div>
            </article>
            <article className="method-node method-node-two">
              <div className="method-card-inner"><b>02</b><div><h3>Definiamo</h3><p>Costruiamo una direzione chiara, coerente con ciò che rende l&apos;attività riconoscibile.</p></div><span aria-hidden="true">↗</span></div>
            </article>
            <article className="method-node method-node-three">
              <div className="method-card-inner"><b>03</b><div><h3>Trasformiamo</h3><p>Portiamo la strategia nelle azioni, con costanza, coerenza e valore nel tempo.</p></div><span aria-hidden="true">↗</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="studio section" id="studio">
        <div className="label reveal"><span>05</span>Il team</div>
        <div className="studio-grid"><h2 className="reveal">Una rete.<br />Un obiettivo<br /><em>comune.</em></h2><div className="studio-copy reveal"><p>Flabber Studio è una rete di professionisti che collaborano per costruire progetti di comunicazione efficaci.</p><p>Strategia, contenuti, sviluppo web, produzione foto e video: ogni progetto coinvolge le competenze necessarie per raggiungere l&apos;obiettivo.</p><p>Un approccio flessibile, dinamico e costruito attorno alle reali esigenze delle attività che seguiamo.</p></div></div>
        <div className="studio-gallery reveal" aria-label="Flabber Studio dietro le quinte">
          <figure><img src="/studio/studio-production.webp" alt="Team Flabber al lavoro durante una produzione fotografica in studio" loading="lazy" decoding="async" /><figcaption><span>01</span>Produzione sul set</figcaption></figure>
          <figure><img src="/studio/studio-industry.webp" alt="Videomaker Flabber durante una produzione in un laboratorio industriale" loading="lazy" decoding="async" /><figcaption><span>02</span>Produzione industriale</figcaption></figure>
          <figure><img src="/studio/studio-event.webp" alt="Operatore Flabber durante la copertura video di un evento" loading="lazy" decoding="async" /><figcaption><span>03</span>Event coverage</figcaption></figure>
        </div>
      </section>

      <section className="work" id="progetti">
        <div className="work-head section"><div className="label reveal"><span>06</span>Portfolio</div><h2 className="reveal">Dietro ogni progetto<br />c&apos;è una storia <em>diversa.</em></h2><p className="portfolio-intro reveal">Non lavoriamo con soluzioni preimpostate, ma costruiamo percorsi che si adattano alle persone, alle attività e agli obiettivi che seguiamo.</p></div>
        <div className="project-showcase">
          <div className="project-showcase-head reveal"><span>Selected productions · 2024—2026</span><span>Il lavoro, mentre prende forma</span></div>
          <div className="project-carousel" role="region" aria-label="Carosello continuo dei progetti Flabber Studio" tabIndex={0}>
            <div className="project-track">
              {[...projectImages, ...projectImages].map((project, index) => (
                <figure className="project-frame" key={`${project.src}-${index}`} aria-hidden={index >= projectImages.length ? true : undefined}>
                  <img src={project.src} alt={index < projectImages.length ? project.alt : ''} loading="lazy" decoding="async" />
                  <figcaption><span>{String((index % projectImages.length) + 1).padStart(2, '0')}</span><span>Flabber Studio / Production</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="project-showcase-foot section reveal"><p>Strategia, riprese, fotografia e contenuti: entriamo nei progetti per raccontarli da vicino.</p><span>Scorrimento continuo →</span></div>
        </div>
      </section>

      <section className="contact" id="contatti">
        <div className="contact-orb" aria-hidden="true"><i /><b /></div><div className="label reveal"><span>07</span>Contatti</div>
        <h2 className="contact-title reveal"><span>Se hai un&apos;attività</span><span>che merita di essere <em>vista,</em></span><span>parliamoci.</span></h2><a className="mail reveal" href="mailto:info@flabber.it">info@flabber.it <span>↗</span></a>
          <div className="contact-details reveal">
            <a href="tel:+393349950761">3349950761</a>
            <address>
              Flabber Studio<br />
              Tommaso Merlo<br />
              P. IVA 04521680241<br />
              36013 Piovene Rocchette (VI)
            </address>
          </div>
        <footer><a className="brand footer-brand" href="#top" aria-label="Flabber Studio - torna all'inizio"><span className="brand-lockup"><img src="/branding/flabber-lockup.png" alt="Flabber Studio" /></span></a><p>Digital Agency · Italy<br />© 2026 Flabber Studio</p></footer>
      </section>
    </main>
  );
}
