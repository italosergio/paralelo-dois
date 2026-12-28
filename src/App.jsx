import { useEffect, useState } from 'react'
import { rotas, perguntas, incluso, naoIncluso, servePara, naoServePara, protocolo, estacoes, WHATS } from './data/rotas.js'

const zap = (texto) => `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`

function WhatsIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7.1L4 29l7.3-2.3c1.4.8 3 1.2 4.7 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3c-.9-1.4-1.4-3-1.4-4.7C7.6 11.1 11.4 7.4 16 7.4s8.4 3.7 8.4 8.2-3.8 9.1-8.4 9.1zm4.6-6.8c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-2.3-1.1-3.8-2-5.3-4.5-.4-.7.4-.6 1.1-2.1.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1 1.1 2.4 2.6 4 4.4 5.2 1.7 1.2 2.4 1.3 3.2 1.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"/>
    </svg>
  )
}

function useClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now.toLocaleTimeString('pt-BR', { timeZone: 'America/Fortaleza', hour12: false })
}

export default function App() {
  const [ativa, setAtiva] = useState(0)
  const [aberta, setAberta] = useState(null)
  const [form, setForm] = useState({ nome: '', data: '', pessoas: '2' })
  const [registro, setRegistro] = useState(null)
  useEffect(() => {
    if (registro === null) return
    const tecla = (e) => {
      if (e.key === 'Escape') setRegistro(null)
      if (e.key === 'ArrowRight') setRegistro((r) => (r + 1) % rotas.length)
      if (e.key === 'ArrowLeft') setRegistro((r) => (r + rotas.length - 1) % rotas.length)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [registro])
  const hora = useClock()
  const rota = rotas[ativa]

  const mover = (d) => setAtiva((a) => (a + d + rotas.length) % rotas.length)
  const plotar = (i) => { setAtiva(i); document.getElementById('topo')?.scrollIntoView({ behavior: 'smooth' }) }

  const enviar = (e) => {
    e.preventDefault()
    const msg = `Olá! Sou ${form.nome || '—'}. Quero plotar o ponto ${rota.id} (${rota.nome}) para ${form.pessoas} pessoa(s)${form.data ? ` no dia ${form.data.split('-').reverse().join('/')}` : ''}. Podem me passar o valor?`
    window.open(zap(msg), '_blank')
  }

  return (
    <div className="console">
      <header className="barra">
        <a className="marca" href="#topo" aria-label="Paralelo Dois — início">
          <svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M32 6v52M6 32h52" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="32" r="5" fill="currentColor"/></svg>
          <span>PARALELO<strong>DOIS</strong></span>
        </a>
        <p className="barra-coord">02°45′S · 42°49′W — BARREIRINHAS/MA</p>
        <nav className="barra-nav" aria-label="Seções">
          <a href="#carta">Carta</a><a href="#pontos">Pontos</a><a href="#protocolo">Protocolo</a><a href="#registros">Registros</a>
        </nav>
        <p className="barra-relogio" aria-label="Hora local">HORA LOCAL <strong>{hora}</strong></p>
        <a className="btn btn-mini" href={zap('Olá! Quero plotar um ponto nos Lençóis.')} target="_blank" rel="noreferrer">Plotar ponto ↗</a>
      </header>

      <main id="topo" className="palco">
        <section className="carta" aria-label="Carta de navegação com os pontos de expedição">
          <img className="carta-foto" src="/images/carta-aerea.webp" alt="" />
          <svg className="carta-grade" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i}>
                <line x1={(i + 1) * 10} y1="0" x2={(i + 1) * 10} y2="100" />
                <line x1="0" y1={(i + 1) * 10} x2="100" y2={(i + 1) * 10} />
              </g>
            ))}
            <polyline points={rotas.map((r) => `${r.x},${r.y}`).join(' ')} className="rota-linha" />
          </svg>
          <span className="carta-eixo carta-eixo-topo">42°56′W</span>
          <span className="carta-eixo carta-eixo-dir">02°41′S</span>
          <span className="carta-eixo carta-eixo-base">42°42′W</span>
          <div className="bussola" aria-hidden="true"><span>N</span><i /></div>
          {rotas.map((r, i) => (
            <button
              key={r.id}
              type="button"
              className={`ponto${i === ativa ? ' ponto-ativo' : ''}`}
              style={{ left: `${r.x}%`, top: `${r.y}%` }}
              onClick={() => setAtiva(i)}
              aria-pressed={i === ativa}
              aria-label={`Ponto ${r.id}: ${r.nome}`}
            >
              <span className="ponto-mira" aria-hidden="true" />
              <span className="ponto-rotulo">{r.id}</span>
            </button>
          ))}
          <p className="carta-legenda">CARTA 01 — TOQUE NUM PONTO PARA LER A ROTA</p>
          <div className="escala" aria-hidden="true"><i /><i /><i /><span>0 ——— 5 KM</span></div>
        </section>

        <section className="leitura" aria-live="polite">
          <p className="leitura-kicker">EXPEDIÇÕES POR COORDENADA · LENÇÓIS MARANHENSES</p>
          <h1>Você não escolhe um passeio.<br /><em>Você plota um ponto.</em></h1>

          <article key={rota.id} className="ficha">
            <div className="ficha-topo">
              <span className="ficha-id">{rota.id}</span>
              <span className="ficha-coord">{rota.coord}</span>
              <span className="ficha-nav">
                <button type="button" onClick={() => mover(-1)} aria-label="Ponto anterior">←</button>
                <button type="button" onClick={() => mover(1)} aria-label="Próximo ponto">→</button>
              </span>
            </div>
            <h2>{rota.nome}</h2>
            <figure className="ficha-foto">
              <img src={rota.img} alt={rota.alt} />
              <figcaption>{rota.id} · REGISTRO DE CAMPO</figcaption>
            </figure>
            <p className="ficha-texto">{rota.leitura}</p>
            <dl className="ficha-dados">
              {rota.dados.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="ficha-notas">
              <p><span>PARA QUEM</span>{rota.perfil}</p>
              <p><span>LEVE NA MOCHILA</span>{rota.levar}</p>
            </div>
            <a className="btn btn-grande" href={zap(`Olá! Quero plotar o ponto ${rota.id} (${rota.nome}). Podem me passar datas e valor?`)} target="_blank" rel="noreferrer">
              Reservar este ponto ↗
            </a>
          </article>

          <nav className="indice" aria-label="Índice de pontos">
            {rotas.map((r, i) => (
              <button key={r.id} type="button" className={i === ativa ? 'indice-ativo' : ''} onClick={() => setAtiva(i)}>
                <span>{r.id}</span>{r.nome}
              </button>
            ))}
          </nav>
        </section>
      </main>


      <section className="legenda" id="carta" aria-label="O que é a Paralelo Dois">
        <div className="legenda-texto">
          <p className="diario-titulo">LEGENDA DA CARTA — QUEM PLOTA</p>
          <h2>Uma operadora pequena<br />com <em>obsessão por leitura.</em></h2>
          <p>A Paralelo Dois nasceu de uma implicância simples: nos Lençóis, quase todo mundo vende o mesmo roteiro com o mesmo nome, na mesma hora, para a mesma lagoa cheia. A gente trabalha ao contrário. Cada saída começa numa carta — nível da água, vento, maré e luz — e só vira passeio depois que o ponto faz sentido naquele dia.</p>
          <p>Não temos frota enorme nem pressa de encher veículo. Temos guia local, rota traçada na véspera e a honestidade de dizer quando um ponto não vale a sua manhã. Se a lagoa do folheto estiver baixa, a gente plota outra. Se o vento fechar a crista, a gente muda a hora antes de mudar a promessa.</p>
          <a className="btn btn-mini" href={zap('Olá! Quero entender qual ponto combina com a minha data.')} target="_blank" rel="noreferrer">Pedir leitura da minha data ↗</a>
        </div>
        <dl className="legenda-ficha">
          <div><dt>BASE</dt><dd>Barreirinhas · Maranhão</dd></div>
          <div><dt>TERRITÓRIO</dt><dd>Parque Nacional dos Lençóis Maranhenses e Rio Preguiças</dd></div>
          <div><dt>MÉTODO</dt><dd>Rota lida na véspera, ponto confirmado no dia</dd></div>
          <div><dt>GRUPO</dt><dd>Pequeno, fechado ou compartilhado — você escolhe</dd></div>
          <div><dt>RETORNO</dt><dd>Na luz combinada: cedo, dourada ou escura</dd></div>
          <div><dt>VALOR</dt><dd>Sob consulta, fechado no WhatsApp com data e grupo</dd></div>
        </dl>
      </section>

      <section className="tabela" id="pontos" aria-label="Tabela de pontos">
        <p className="diario-titulo">TABELA DE PONTOS — COMPARE E PLOTE</p>
        <div className="tabela-grade" role="table" aria-label="Comparativo dos quatro pontos">
          <div className="tabela-linha tabela-cab" role="row">
            <span>PONTO</span><span>COORDENADA</span><span>SAÍDA</span><span>DURAÇÃO</span><span>DESLOCAMENTO</span><span>ESFORÇO</span><span aria-hidden="true" />
          </div>
          {rotas.map((r, i) => (
            <button key={r.id} type="button" role="row" className={`tabela-linha${i === ativa ? ' tabela-ativa' : ''}`} onClick={() => plotar(i)} aria-pressed={i === ativa}>
              <span className="tabela-nome"><strong>{r.id}</strong>{r.nome}</span>
              <span>{r.coord}</span>
              <span>{r.dados[0][1]}</span>
              <span>{r.dados[1][1]}</span>
              <span>{r.dados[2][1]}</span>
              <span>{r.dados[3][1]}</span>
              <span className="tabela-seta">{i === ativa ? '●' : '↗'}</span>
            </button>
          ))}
        </div>
        <p className="tabela-nota">Toque numa linha para ver o ponto plotado na carta. Horários são a referência da estação — a leitura da véspera pode adiantar ou atrasar a saída.</p>
      </section>

      <section className="manifesto" aria-label="O que está incluso e para quem é">
        <div className="manifesto-col">
          <p className="diario-titulo">MANIFESTO DE CARGA — INCLUSO</p>
          <ul className="lista-check">
            {incluso.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
          </ul>
          <p className="diario-titulo manifesto-sub">FORA DA CARGA</p>
          <ul className="lista-check lista-fora">
            {naoIncluso.map((item) => <li key={item}><span aria-hidden="true">—</span>{item}</li>)}
          </ul>
        </div>
        <div className="manifesto-col">
          <p className="diario-titulo">SERVE PARA</p>
          <ul className="lista-check">
            {servePara.map((item) => <li key={item}><span aria-hidden="true">◎</span>{item}</li>)}
          </ul>
          <p className="diario-titulo manifesto-sub">NÃO SERVE PARA</p>
          <ul className="lista-check lista-fora">
            {naoServePara.map((item) => <li key={item}><span aria-hidden="true">✕</span>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="diario" aria-label="Como funciona">
        <p className="diario-titulo">DIÁRIO DE BORDO — COMO FUNCIONA</p>
        <ol>
          <li><span>01</span><h3>Plote</h3><p>Escolha o ponto na carta ou mande a coordenada que você viu numa foto. Se existe, a gente chega.</p></li>
          <li><span>02</span><h3>Traçamos</h3><p>Na véspera, lemos nível da lagoa, vento e maré e fechamos a rota real — não a do folheto.</p></li>
          <li><span>03</span><h3>Partimos</h3><p>Busca na hospedagem, guia local no comando e retorno com a luz que você pediu: cedo, tarde ou escuro.</p></li>
        </ol>
      </section>


      <section className="protocolo" id="protocolo" aria-label="Protocolo de campo e estações">
        <div className="protocolo-col">
          <p className="diario-titulo">PROTOCOLO DE CAMPO — SEGURANÇA E PREPARO</p>
          {protocolo.map(([titulo, texto], i) => (
            <article key={titulo} className="protocolo-item">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{titulo}</h3><p>{texto}</p></div>
            </article>
          ))}
        </div>
        <div className="protocolo-col">
          <p className="diario-titulo">LEITURA DAS ESTAÇÕES — QUANDO PLOTAR</p>
          {estacoes.map(([quando, titulo, texto]) => (
            <article key={quando} className="estacao">
              <p className="estacao-quando">{quando}</p>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
          <p className="protocolo-nota">Fora da estação ideal, o ponto muda — a promessa não. Chama no WhatsApp com a sua data que a gente lê a carta com você.</p>
        </div>
      </section>

      <section className="registros" id="registros" aria-label="Registros de campo">
        <p className="diario-titulo">REGISTROS DE CAMPO — TOQUE PARA AMPLIAR</p>
        <div className="registros-grade">
          {rotas.map((r, i) => (
            <button key={r.id} type="button" className={`registro registro-${i}`} onClick={() => setRegistro(i)} aria-label={`Ampliar registro ${r.id}: ${r.nome}`}>
              <img src={r.img} alt={r.alt} loading="lazy" />
              <span className="registro-legenda"><strong>{r.id}</strong>{r.nome} · {r.coord}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="fecho">
        <div className="perguntas">
          <p className="diario-titulo">PERGUNTAS DE QUEM PLOTA</p>
          {perguntas.map(([q, a], i) => (
            <div key={q} className="pergunta">
              <button type="button" onClick={() => setAberta(aberta === i ? null : i)} aria-expanded={aberta === i}>
                {q}<span>{aberta === i ? '−' : '+'}</span>
              </button>
              {aberta === i && <p>{a}</p>}
            </div>
          ))}
        </div>
        <form className="reserva" onSubmit={enviar}>
          <p className="diario-titulo">PLOTAR AGORA — PONTO {rota.id}</p>
          <label>Seu nome<input required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Como te chamamos no rádio" /></label>
          <div className="reserva-linha">
            <label>Data<input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} /></label>
            <label>Pessoas<input type="number" min="1" max="30" value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: e.target.value })} /></label>
          </div>
          <button className="btn btn-grande" type="submit">Enviar coordenada no WhatsApp ↗</button>
          <p className="reserva-nota">Resposta de gente, não de robô. (98) 97001-2213</p>
        </form>
      </section>


      {registro !== null && (
        <div className="ampliado" role="dialog" aria-modal="true" aria-label={`Registro ${rotas[registro].id}: ${rotas[registro].nome}`} onClick={() => setRegistro(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={rotas[registro].img} alt={rotas[registro].alt} />
            <figcaption>
              <span><strong>{rotas[registro].id}</strong> {rotas[registro].nome} · {rotas[registro].coord}</span>
              <button type="button" className="btn btn-mini" onClick={() => { setAtiva(registro); setRegistro(null); document.getElementById('topo')?.scrollIntoView({ behavior: 'smooth' }) }}>Plotar este ponto ↗</button>
            </figcaption>
          </figure>
          <button type="button" className="ampliado-fechar" onClick={() => setRegistro(null)} aria-label="Fechar registro ampliado">✕</button>
          <button type="button" className="ampliado-seta ampliado-ant" onClick={(e) => { e.stopPropagation(); setRegistro((registro + rotas.length - 1) % rotas.length) }} aria-label="Registro anterior">←</button>
          <button type="button" className="ampliado-seta ampliado-prox" onClick={(e) => { e.stopPropagation(); setRegistro((registro + 1) % rotas.length) }} aria-label="Próximo registro">→</button>
        </div>
      )}

      <footer className="rodape">
        <div className="rodape-marca">
          <span className="rodape-nome">PARALELO<strong>DOIS</strong></span>
          <span>Expedições por coordenada · conceito fictício</span>
        </div>
        <nav className="rodape-pontos" aria-label="Pontos">
          {rotas.map((r, i) => <button key={r.id} type="button" onClick={() => plotar(i)}>{r.id} · {r.nome}</button>)}
        </nav>
        <div className="rodape-contato">
          <a href={zap('Olá! Quero plotar um ponto nos Lençóis.')} target="_blank" rel="noreferrer">WhatsApp (98) 97001-2213 ↗</a>
          <span>02°45′S · 42°49′W — Barreirinhas · Maranhão</span>
        </div>
      </footer>

      <a className="zap-bola" href={zap('Olá! Quero plotar um ponto nos Lençóis.')} target="_blank" rel="noreferrer" aria-label="Chamar no WhatsApp (98) 97001-2213">
        <WhatsIcon />
      </a>
    </div>
  )
}
