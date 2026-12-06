import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, ArrowRight, BookOpen, Code2, Cpu, Layers, Briefcase, Sun, Moon, Menu, X, MapPin, Mail, Github, Linkedin, Youtube, FileCheck2, Copy, Check } from 'lucide-react'
import { portfolioData as data } from './data/portfolio'

type Theme = 'light' | 'dark'
const navigation = [
  ['valor', 'Por que contratar'],
  ['produtos', 'O que criei'],
  ['servicos', 'Serviços'],
  ['tecnologia', 'Saberes'],
  ['base', 'Credenciais'],
  ['contato', 'Contratar'],
]

function External({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>
}

function Heading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> {label}</p><h2>{title}</h2></div>{children && <p className="section-description">{children}</p>}</div>
}

function Email({ email, label }: { email: string; label: string }) {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), 2500)
    return () => window.clearTimeout(timer)
  }, [status])
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('E-mail copiado') }
    catch { setStatus('Não foi possível copiar. Selecione o endereço ou use o link de e-mail.') }
  }
  return <div className="email-row"><span className="small-label">{label}</span><div><a href={`mailto:${email}`}>{email}</a><button className="icon-button" onClick={copy} aria-label={`Copiar ${label.toLowerCase()}`}>{status === 'E-mail copiado' ? <Check size={18} /> : <Copy size={18} />}</button></div><span className="copy-status" role="status">{status}</span></div>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('inicio')
  const [catFilter, setCatFilter] = useState('Todos')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1018' : '#f6f6fa')
  }, [theme])

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    function followSystem() {
      let saved: string | null = null
      try { saved = localStorage.getItem('portfolio-theme') } catch { /* ignore */ }
      if (saved !== 'light' && saved !== 'dark') setTheme(media.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', followSystem)
    return () => media.removeEventListener('change', followSystem)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    function update() {
      const current = [...sections].reverse().find(section => section.getBoundingClientRect().top <= 180)
      setActive(current?.id ?? 'inicio')
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!menu) return
    function close(event: KeyboardEvent) { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* ignore */ }
  }

  const categories = ['Todos', 'IA & Legal Tech', 'Dados & Território', 'Produtos & Web']
  const filteredProducts = data.products.filter(p => {
    if (catFilter === 'Todos') return true
    if (catFilter === 'IA & Legal Tech') return p.category.includes('IA') || p.category.includes('Legal') || p.category.includes('Segurança')
    if (catFilter === 'Dados & Território') return p.category.includes('Territorial') || p.category.includes('Geointeligência') || p.category.includes('Economia')
    return p.category.includes('Produto') || p.category.includes('Produtividade')
  })

  return <>
    <a className="access-link" href="#conteudo">Ir para o conteúdo</a>
    <header className="site-header"><div className="header-inner">
      <a className="name" href="#inicio" onClick={() => setMenu(false)}>Lucas Alves Pereira<span>Produtos · Tecnologia · Resolução de Problemas</span></a>
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav>
      <div className="header-actions"><button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`} title={`Modo ${theme === 'light' ? 'escuro' : 'claro'}`}>{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</button><button className="icon-button menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Fechar menu' : 'Abrir menu'}>{menu ? <X /> : <Menu />}</button></div>
    </div>{menu && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={active === id ? 'location' : undefined}>{label}<ArrowRight size={16} /></a>)}</nav>}</header>

    <main id="conteudo">
      <section id="inicio" className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Portfólio de Produtos, Saberes &amp; Serviços</p>
            <h1 id="hero-title">Lucas Alves<br /><em>Pereira.</em></h1>
            <p className="hero-subtitle">{data.hero.subtitle}</p>
            <p className="hero-description">{data.hero.presentation}</p>
            <div className="hero-actions">
              <a className="button primary" href="#produtos">Ver o que eu criei <ArrowDown size={18} /></a>
              <a className="text-link" href="#servicos">Serviços que entrego <ArrowRight size={18} /></a>
              <External href={data.contact.cvUrl} className="text-link">Currículo completo</External>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Pilares de entrega">
            <p className="small-label">Por que sou um bom ativo</p>
            <div className="discipline"><span className="discipline-number">01</span><Layers aria-hidden="true" /><div><h2>Pensamento Holístico</h2><p>Cruzo Direito, regra de negócio, dados e UX antes de construir.</p></div></div>
            <div className="discipline"><span className="discipline-number">02</span><Cpu aria-hidden="true" /><div><h2>Produtos Reais</h2><p>Sistemas em TypeScript, Next.js, Python e IA publicados no ar.</p></div></div>
            <div className="discipline"><span className="discipline-number">03</span><Briefcase aria-hidden="true" /><div><h2>Entrega Contratável</h2><p>Pronto para CLT/PJ ou projetos sob demanda via MEI ativo.</p></div></div>
            <div className="aside-footer"><span>{data.contact.mei}</span><strong>Recife / 100% Remoto <ArrowUpRight size={16} /></strong></div>
          </aside>
        </div>
        <div className="hero-bottom">
          <span><MapPin size={15} />{data.contact.location}</span>
          <span>2º Lugar Ideathon P&amp;D 2026 · HackaLab Glina 2026</span>
          <a href="#valor">Entenda meu método <ArrowDown size={15} /></a>
        </div>
      </section>

      <section id="valor" className="section wrap">
        <Heading number="01" label="Proposta de valor" title="Por que vale a pena me contratar." />
        <div className="about-grid">
          <p className="about-lead">Visão sistêmica de quem domina a <em>regra do jogo</em> e sabe construir a <em>ferramenta</em>.</p>
          <div>
            <p>{data.valueProposition.body}</p>
            <div className="value-pillars">
              {data.valueProposition.pillars.map(p => (
                <div key={p.title} className="value-pillar">
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
            <div className="about-tags">{data.valueProposition.tags.map(t => <span key={t}>{t}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="produtos" className="section technical-band">
        <div className="wrap">
          <Heading number="02" label="Portfólio de criação" title="O que eu criei na prática.">
            Produtos, sistemas, automações e protótipos reais — do problema diagnosticado à solução entregue.
          </Heading>
          <div className="filter-row" role="group" aria-label="Filtrar produtos">
            {categories.map(label => <button key={label} onClick={() => setCatFilter(label)} aria-pressed={catFilter === label}>{label}</button>)}
          </div>
          <div className="products-grid">
            {filteredProducts.map((item, index) => (
              <article className="product-card" key={item.id}>
                <div className="product-top">
                  <span className="product-index">0{index + 1} · {item.category}</span>
                  <span className="product-badge">{item.badge}</span>
                </div>
                <h3>{item.name}</h3>
                <p className="product-block"><strong>Problema:</strong> {item.problem}</p>
                <p className="product-block"><strong>Solução criada:</strong> {item.solution}</p>
                <div className="stack-tags">{item.stack.map(s => <span key={s}>{s}</span>)}</div>
                <div className="product-links">
                  {item.liveUrl && <External href={item.liveUrl} className="text-link">Abrir no ar</External>}
                  {item.repoUrl && <External href={item.repoUrl} className="text-link">Código no GitHub</External>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="servicos" className="section wrap">
        <Heading number="03" label="O que eu vendo" title="Serviços e problemas que resolvo.">
          Como posso gerar resultado imediato para sua empresa, escritório ou projeto — via contratação ou MEI.
        </Heading>
        <div className="services-grid">
          {data.services.map((srv, idx) => (
            <article key={srv.id} className="service-card">
              <span className="small-label">0{idx + 1} · Serviço contratável</span>
              <h3>{srv.title}</h3>
              <p>{srv.summary}</p>
              <ul>{srv.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="tecnologia" className="section technical-band">
        <div className="wrap">
          <Heading number="04" label="Saberes & ferramentas" title="Arsenal tecnológico e interdisciplinar.">
            Tecnologias, frameworks, sistemas institucionais e saberes que combinam execução técnica com rigor analítico.
          </Heading>
          <div className="skills-grid">
            {data.techCategories.map((category, index) => (
              <article key={category.title} className="skill-card">
                <span className="small-label">0{index + 1}</span>
                <h3>{category.title}</h3>
                <ul>{category.items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="base" className="section wrap">
        <Heading number="05" label="Credenciais de respaldo" title="Lastro institucional e técnico.">
          Se quiser conferir datas, certidões SIGAA, histórico completo e monitorias, acesse o Currículo Interativo.
        </Heading>
        <div className="services-grid">
          {data.trustPillars.map(pillar => (
            <article key={pillar.title} className="service-card">
              <span className="small-label">{pillar.label}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
        <div className="cv-banner">
          <div>
            <p className="small-label">Documento completo separado</p>
            <h3>Currículo Vitae Interativo &amp; Verificável (SIGAA / UFPE)</h3>
          </div>
          <External href={data.contact.cvUrl} className="button primary">Abrir Currículo Completo</External>
        </div>
      </section>

      <section id="contato" className="section contact-section">
        <div className="wrap">
          <Heading number="06" label="Vamos fechar negócio" title="Contrate ou tire seu projeto do papel.">
            {data.contact.availability}
          </Heading>
          <div className="contact-grid">
            <div>
              <a href={`mailto:${data.contact.personalEmail}`} className="button primary">Enviar proposta por e-mail <Mail size={18} /></a>
              <div className="contact-location"><MapPin size={17} />{data.contact.location} · {data.contact.mei}</div>
              <Email email={data.contact.personalEmail} label="E-mail comercial / pessoal" />
              <Email email={data.contact.institutionalEmail} label="E-mail acadêmico (UFPE)" />
            </div>
            <div className="profile-links">
              <External href={data.contact.linkedinUrl}><span><Linkedin size={20} />LinkedIn</span></External>
              <External href={data.contact.githubUrl}><span><Github size={20} />GitHub</span></External>
              <External href={data.contact.youtubeUrl}><span><Youtube size={20} />YouTube (@lucas_alves_pereira)</span></External>
              <External href={data.contact.cvUrl}><span><FileCheck2 size={20} />Currículo Interativo Verificável</span></External>
              <External href={data.contact.lattesUrl}><span><BookOpen size={20} />Currículo Lattes</span></External>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} Lucas Alves Pereira · {data.contact.mei}</span>
      <span>Produtos · Tecnologia · Direito &amp; Resolução de Problemas</span>
      <a href="#inicio">Voltar ao início <ArrowUpRight size={16} /></a>
    </footer>
  </>
}
