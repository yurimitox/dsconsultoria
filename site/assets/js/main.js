/* =========================================================
   DS Consultoria — comportamento do site
   Sem bibliotecas. Componentes renderizados a partir dos dados abaixo.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- Dados reais da empresa ---------------- */
  const CONTATO = {
    whatsapp: '5549999127887',
    exibicao: '(49) 99912-7887',
    consultor: 'Dalvano',
    instagram: 'https://www.instagram.com/dalvano07/',
  };
  const UNIDADE = {
    nome: 'Ademicon Chapecó Centro',
    endereco: 'Av. Getúlio Dorneles Vargas, 1487 - sala 02, Centro, Chapecó/SC',
    cep: '89812-900',
    telefone: '(49) 3197-8152',
    mapaBusca: 'Av. Getúlio Dorneles Vargas, 1487 - sala 02, Centro, Chapecó - SC, 89812-900',
  };

  /* Cartas de crédito.
     Imóveis: tabela comercial Ademicon Chapecó (parcela reduzida até a contemplação).
     Demais: estimativa = crédito × (1 + taxa adm. + fundo de reserva) ÷ prazo (valores do site anterior). */
  const BASE = [80e3, 100e3, 150e3, 200e3, 250e3, 300e3, 400e3];
  const CATEGORIAS = [
    {
      id: 'imoveis', nome: 'Imóveis', icone: 'house', descricao: 'Casa, apartamento, terreno, sala',
      tabela: [
        { valor: 80e3, parcela: 269.82 },
        { valor: 100e3, parcela: 337.27 },
        { valor: 200e3, parcela: 674.55 },
        { valor: 400e3, parcela: 1349.09 },
        { valor: 500e3, parcela: 1686.36 },
        { valor: 750e3, parcela: 2529.55 },
        { valor: 1e6, parcela: 3600.00, cotas: true },
        { valor: 1.5e6, parcela: 5400.00, cotas: true },
      ],
    },
    { id: 'veiculos', nome: 'Veículos', icone: 'car', descricao: 'Carros novos e seminovos', taxaAdm: 0.14, fundoReserva: 0.01, prazo: 80, valores: BASE },
    { id: 'servicos', nome: 'Serviços', icone: 'wrench', descricao: 'Reformas, estudos, viagens', taxaAdm: 0.18, fundoReserva: 0.01, prazo: 48, valores: BASE.filter((v) => v <= 200e3) },
    { id: 'outros', nome: 'Outros bens móveis', icone: 'package', descricao: 'Equipamentos e bens permitidos', taxaAdm: 0.16, fundoReserva: 0.01, prazo: 60, valores: BASE.filter((v) => v <= 300e3) },
  ];
  CATEGORIAS.forEach((c) => {
    c.cartas = c.tabela || c.valores.map((valor) => ({ valor, parcela: (valor * (1 + c.taxaAdm + c.fundoReserva)) / c.prazo }));
  });

  const NOTAS = {
    tabela: '*Parcela reduzida até a contemplação. Calculada com base em um fundo comum reduzido até a contemplação, quando será recalculada. Consulte grupos e cotas disponíveis. Os valores podem sofrer alterações sem aviso prévio. **Composição de cotas.',
    estimativa: '*Estimativa = crédito × (1 + taxa de administração + fundo de reserva) ÷ prazo do plano. Não inclui seguro nem reajustes e não é oferta. Contemplação por sorteio ou lance, sem data garantida.',
  };

  const OBJETIVOS = [
    { titulo: 'Consórcio imobiliário', texto: 'Casa, apartamento, terreno ou sala comercial, com cartas de R$ 80 mil a R$ 1,5 milhão.', img: 'obj-imovel', alt: 'Casa contemporânea com piscina ao entardecer', icone: 'house', acao: 'Simular imóvel', preset: 'imoveis' },
    { titulo: 'Consórcio de veículos', texto: 'Carros novos e seminovos, com planejamento da carta à estratégia de lance.', img: 'obj-veiculo', alt: 'Detalhe do farol de um carro preto', icone: 'car', acao: 'Simular veículo', preset: 'veiculos' },
    { titulo: 'Planejamento patrimonial', texto: 'Construa patrimônio aos poucos, com cartas de crédito planejadas para o longo prazo.', img: 'obj-patrimonio', alt: 'Sala de estar minimalista e iluminada', icone: 'landmark', acao: 'Conversar', wa: 'Olá, Dalvano! Vim pelo site da DS Consultoria e quero falar sobre planejamento patrimonial com consórcio.' },
    { titulo: 'Planejamento financeiro', texto: 'Entenda quanto cabe no seu orçamento antes de assumir um compromisso de longo prazo.', img: 'obj-financeiro', alt: 'Recepção de escritório moderno com madeira e vidro', icone: 'trend', acao: 'Conversar', wa: 'Olá, Dalvano! Vim pelo site da DS Consultoria e quero ajuda com planejamento financeiro.' },
  ];

  const ETAPAS = [
    { titulo: 'Primeiro contato', texto: 'Você chama o consultor pelo WhatsApp ou faz a simulação aqui no site, sem compromisso.', icone: 'chat' },
    { titulo: 'Entendimento dos objetivos', texto: 'Conversamos sobre o que você quer conquistar, em quanto tempo e quanto cabe no seu mês.', icone: 'target' },
    { titulo: 'Planejamento da estratégia', texto: 'Definimos juntos a carta, o prazo e a estratégia de lance, com as regras explicadas.', icone: 'map' },
    { titulo: 'Acompanhamento especializado', texto: 'Seguimos com você nas assembleias, na contemplação e no uso do crédito.', icone: 'compass' },
  ];

  const DIFERENCIAIS = [
    { titulo: 'Atendimento personalizado', texto: 'Você fala direto com o consultor, do primeiro contato ao uso do crédito.', icone: 'user' },
    { titulo: 'Planejamento estratégico', texto: 'Carta, prazo e lance definidos a partir do seu objetivo e do seu orçamento.', icone: 'target' },
    { titulo: 'Acompanhamento especializado', texto: 'Orientação nas assembleias, na estratégia de lance e após a contemplação.', icone: 'compass' },
    { titulo: 'Transparência nas informações', texto: 'Taxas, regras e custos explicados com clareza antes da contratação.', icone: 'eye' },
  ];

  const COMPARATIVO = [
    ['Juros', 'Não há juros de financiamento.', 'Há cobrança de juros sobre o valor financiado.'],
    ['Custos', 'Taxa de administração, fundo de reserva e outros custos previstos em contrato.', 'Juros, tarifas, seguros e impostos (como IOF), conforme o contrato.'],
    ['Perfil', 'Ideal para quem pode planejar e aguardar.', 'Indicado para quem precisa do bem imediatamente.'],
    ['Prazo', 'Prazos longos com parcelas planejadas.', 'Prazo definido pelo banco na contratação.'],
    ['Contemplação', 'Por sorteio ou lance, sem data garantida.', 'Não se aplica: o bem é liberado na aprovação do crédito.'],
    ['Uso do crédito', 'Conforme as regras do grupo e do regulamento.', 'Vinculado ao bem financiado.'],
  ];

  const FAQ = [
    ['O que é carta de crédito?', 'É o valor que você recebe ao ser contemplado para comprar o bem ou contratar o serviço escolhido, dentro das regras do grupo.'],
    ['Como funciona a contemplação?', 'Nas assembleias mensais, cotas são contempladas por sorteio ou por lance. Não existe data garantida de contemplação.'],
    ['O que é lance?', 'É uma oferta de antecipação de parcelas para aumentar as chances de contemplação. As modalidades dependem do regulamento do grupo.'],
    ['Consórcio tem juros?', 'Não há juros de financiamento. Existem taxa de administração, fundo de reserva e outros custos previstos em contrato.'],
    ['O que é a parcela reduzida dos imóveis?', 'É uma parcela calculada com base em um fundo comum reduzido até a contemplação. Depois de contemplado, a parcela é recalculada. O consultor mostra os valores antes da contratação.'],
    ['Os valores do simulador são oficiais?', 'Para imóveis, o simulador usa a tabela comercial vigente da Ademicon Chapecó, que pode mudar sem aviso prévio. Para as outras categorias, os valores são estimativas ilustrativas. As condições oficiais são apresentadas pelo consultor antes da contratação.'],
    ['O que acontece se eu cancelar?', 'As regras de cancelamento e devolução estão no contrato e no regulamento do grupo. Fale com o consultor para entender seu caso.'],
  ];

  /* ---------------- Utilitários ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v, cents = false) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  const curto = (v) => (v >= 1e6 ? `${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi` : `${Math.round(v / 1e3)} mil`);
  const digitos = (s) => String(s).replace(/\D/g, '');
  const icon = (id, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = (msg) => `https://wa.me/${CONTATO.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
  const mq = (q) => window.matchMedia(q).matches;
  const reduzMovimento = mq('(prefers-reduced-motion: reduce)');
  const desktopFino = () => mq('(min-width: 960px) and (hover: hover) and (pointer: fine)');

  const mascaraFone = (v) => {
    const d = digitos(v).slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  };
  const mascaraCpf = (v) => digitos(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  const mascaraCep = (v) => digitos(v).slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2');
  const cpfValido = (v) => {
    const d = digitos(v);
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    const dv = (n) => { let s = 0; for (let i = 0; i < n; i++) s += Number(d[i]) * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
    return dv(9) === Number(d[9]) && dv(10) === Number(d[10]);
  };

  /* ---------------- Estado do simulador ---------------- */
  const estado = { cat: 'imoveis', valor: 200e3, modo: 'credito', nome: '' };
  const categoria = () => CATEGORIAS.find((c) => c.id === estado.cat);
  const cartaAtual = () => categoria().cartas.find((c) => c.valor === estado.valor) || categoria().cartas[0];
  const ehTabela = () => Boolean(categoria().tabela);

  const linhasCarta = () => {
    const c = cartaAtual();
    return [
      `💳 *Carta de crédito:* ${categoria().nome} — ${brl(c.valor)}`,
      `📊 *${ehTabela() ? 'Parcela reduzida' : 'Parcela estimada'}:* ${brl(c.parcela, true)}`,
    ];
  };

  const MENSAGENS = {
    geral: () => `Olá, ${CONTATO.consultor}! Vim pelo site da DS Consultoria Financeira e quero falar sobre consórcio.`,
    especialista: () => `Olá, ${CONTATO.consultor}! Vim pelo site da DS Consultoria Financeira e quero falar com um especialista sobre o meu planejamento.`,
    duvida: () => `Olá, ${CONTATO.consultor}! Vim pelo site da DS Consultoria Financeira e tenho uma dúvida sobre consórcio:`,
    carta800: () => `Olá, ${CONTATO.consultor}! Vi no site a carta de crédito de R$ 800.000 para imóveis e quero saber as condições.`,
    flutuante: () => [`Olá, ${CONTATO.consultor}! Vim pelo site da DS Consultoria Financeira.`, '', ...linhasCarta(), '', 'Quero saber mais sobre essa carta.'].join('\n'),
  };

  /* ---------------- Render: componentes ---------------- */
  function renderCategorias() {
    const box = $('[data-cats]');
    box.innerHTML = CATEGORIAS.map((c) => `
      <button type="button" class="cat" role="radio" aria-checked="${c.id === estado.cat}" data-cat="${c.id}">
        ${icon(c.icone)}<strong>${c.nome}</strong><small>${c.descricao}</small>
      </button>`).join('');
  }

  function renderChips() {
    const box = $('[data-chips]');
    box.innerHTML = categoria().cartas.map((c) => `
      <button type="button" class="chip" role="radio" aria-checked="${c.valor === estado.valor}" data-valor="${c.valor}">
        R$ ${curto(c.valor)}${c.cotas ? '<sup>**</sup>' : ''}
      </button>`).join('');
  }

  function renderResultado(animar = true) {
    const cat = categoria();
    const c = cartaAtual();
    $('[data-r-cat]').textContent = `${cat.nome} · carta de crédito`;
    $('[data-r-valor]').textContent = brl(c.valor) + (c.cotas ? '**' : '');
    $('[data-r-plabel]').textContent = ehTabela() ? 'Parcela reduzida*' : 'Parcela estimada*';
    $('[data-r-parcela]').textContent = brl(c.parcela, true);
    $('[data-r-nota]').textContent = ehTabela() ? NOTAS.tabela : NOTAS.estimativa;
    const tag = $('[data-fonte]');
    tag.classList.toggle('is-oficial', ehTabela());
    tag.querySelector('span').textContent = ehTabela() ? 'Tabela vigente · Ademicon Chapecó' : 'Estimativa ilustrativa';

    const lista = cat.cartas;
    const i = lista.indexOf(c);
    const vizinhas = lista.filter((x) => x !== c).sort((a, b) => Math.abs(lista.indexOf(a) - i) - Math.abs(lista.indexOf(b) - i)).slice(0, 3).sort((a, b) => a.valor - b.valor);
    $('[data-r-outras]').innerHTML = vizinhas.map((x) => `
      <li><button type="button" data-valor="${x.valor}">
        <span><small>Crédito</small><strong>${brl(x.valor)}${x.cotas ? '**' : ''}</strong></span>
        <span class="p">${brl(x.parcela, true)}</span>
      </button></li>`).join('');

    if (animar) {
      const card = $('.result__card');
      card.classList.remove('is-pulse');
      void card.offsetWidth;
      card.classList.add('is-pulse');
    }
  }

  // Na versão de arquivo único, as fotos vêm embutidas em window.DS_IMG.
  const imagemObjetivo = (o) => {
    const embutida = window.DS_IMG && window.DS_IMG[o.img];
    const fonte = embutida ? `src="${embutida}"` : `src="/assets/img/${o.img}-700.webp" srcset="/assets/img/${o.img}-700.webp 700w, /assets/img/${o.img}-1200.webp 1200w" sizes="(min-width: 960px) 25vw, (min-width: 560px) 50vw, 100vw"`;
    return `<img ${fonte} alt="${esc(o.alt)}" loading="lazy" decoding="async" width="700" height="467">`;
  };

  function renderObjetivos() {
    $('[data-objetivos]').innerHTML = OBJETIVOS.map((o, i) => {
      const href = o.preset ? '#simulador' : wa(o.wa);
      const ext = o.preset ? `data-preset="${o.preset}"` : 'target="_blank" rel="noopener"';
      return `
      <article class="obj reveal" style="--d:${i * 0.08}s">
        ${imagemObjetivo(o)}
        <span class="obj__num">0${i + 1}</span>
        <span class="obj__ico">${icon(o.icone)}</span>
        <h3>${o.titulo}</h3>
        <p>${o.texto}</p>
        <span class="obj__link"><i>${icon('arrow')}</i>${o.acao}</span>
        <a class="obj__stretch" href="${href}" ${ext} aria-label="${esc(o.acao)}: ${esc(o.titulo)}"></a>
      </article>`;
    }).join('');
  }

  function renderEtapas() {
    $('[data-steps]').innerHTML = ETAPAS.map((e, i) => `
      <li class="hstep reveal" style="--d:${i * 0.1}s">
        <span class="hstep__ico">${icon(e.icone)}</span>
        <div class="hstep__body">
          <span class="hstep__num">0${i + 1}</span>
          <h3>${e.titulo}</h3>
          <p>${e.texto}</p>
        </div>
      </li>`).join('');
  }

  function renderDiferenciais() {
    $('[data-diferenciais]').innerHTML = DIFERENCIAIS.map((d, i) => `
      <article class="dcard reveal" style="--d:${i * 0.08}s">
        <span class="dcard__ico">${icon(d.icone)}</span>
        <h3>${d.titulo}</h3>
        <p>${d.texto}</p>
      </article>`).join('');
  }

  function renderComparativo() {
    const head = `<div class="cmp__row cmp__head" role="row"><span class="cmp__k" role="columnheader"></span><span class="cmp__c cmp__c--ds" role="columnheader">Consórcio</span><span class="cmp__c" role="columnheader">Financiamento</span></div>`;
    $('[data-comparativo]').innerHTML = head + COMPARATIVO.map(([k, a, b]) => `
      <div class="cmp__row" role="row">
        <span class="cmp__k" role="rowheader">${k}</span>
        <span class="cmp__c cmp__c--ds" role="cell"><b>Consórcio</b>${a}</span>
        <span class="cmp__c" role="cell"><b>Financiamento</b>${b}</span>
      </div>`).join('');
  }

  function renderFaq() {
    $('[data-faq]').innerHTML = FAQ.map(([q, a]) => `
      <details class="qa">
        <summary>${q}<i>${icon('plus')}</i></summary>
        <div class="qa__a"><div><p>${a}</p></div></div>
      </details>`).join('');
  }

  function renderContatos() {
    $$('[data-wa-num]').forEach((el) => { el.textContent = CONTATO.exibicao; });
    $$('[data-unit-addr]').forEach((el) => { el.textContent = `${UNIDADE.endereco} · CEP ${UNIDADE.cep}`; });
    $$('[data-unit-tel]').forEach((el) => { el.textContent = UNIDADE.telefone; el.href = `tel:+55${digitos(UNIDADE.telefone)}`; });
    $$('[data-maps="search"]').forEach((el) => { el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(UNIDADE.mapaBusca)}`; });
    $$('[data-maps="dir"]').forEach((el) => { el.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(UNIDADE.mapaBusca)}`; });
    $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
    atualizarLinksWa();
  }

  function atualizarLinksWa() {
    $$('[data-wa]').forEach((el) => {
      const f = MENSAGENS[el.dataset.wa] || MENSAGENS.geral;
      el.href = wa(f());
    });
  }

  /* ---------------- Simulador: ações ---------------- */
  function escolherCategoria(id, valor) {
    estado.cat = id;
    const cat = categoria();
    if (valor && cat.cartas.some((c) => c.valor === valor)) estado.valor = valor;
    else if (!cat.cartas.some((c) => c.valor === estado.valor)) {
      // mantém a faixa mais próxima ao trocar de categoria
      estado.valor = cat.cartas.reduce((a, b) => (Math.abs(b.valor - estado.valor) < Math.abs(a.valor - estado.valor) ? b : a)).valor;
    }
    renderCategorias();
    renderChips();
    if (estado.modo === 'parcela') aplicarParcela();
    renderResultado();
    atualizarLinksWa();
  }

  function escolherValor(valor) {
    estado.valor = valor;
    $$('[data-chips] .chip').forEach((b) => b.setAttribute('aria-checked', String(Number(b.dataset.valor) === valor)));
    renderResultado();
    atualizarLinksWa();
  }

  function aplicarParcela() {
    const input = $('[data-in-parcela]');
    const hint = $('[data-parcela-hint]');
    const cartas = categoria().cartas;
    const min = cartas[0].parcela;
    const max = cartas[cartas.length - 1].parcela;
    const p = Number(digitos(input.value));
    if (!p) {
      hint.textContent = `Para ${categoria().nome.toLowerCase()}, as parcelas vão de ${brl(min, true)} a ${brl(max, true)}.`;
      return;
    }
    const cabe = cartas.filter((c) => c.parcela <= p);
    if (!cabe.length) {
      hint.textContent = `A menor parcela para ${categoria().nome.toLowerCase()} é ${brl(min, true)}. Mostramos a carta mais próxima.`;
      escolherValor(cartas[0].valor);
      return;
    }
    const melhor = cabe[cabe.length - 1];
    hint.textContent = `Com até ${brl(p)} por mês, a maior carta é de ${brl(melhor.valor)}.`;
    escolherValor(melhor.valor);
  }

  function irPara(passo) {
    $$('[data-step]').forEach((s) => { s.hidden = s.dataset.step !== String(passo); });
    $$('[data-pill]').forEach((p) => {
      const n = Number(p.dataset.pill);
      p.classList.toggle('is-active', n === passo);
      p.classList.toggle('is-done', n < passo);
    });
    const painel = $('.sim__panel');
    const topo = painel.getBoundingClientRect().top;
    if (topo < 70 || topo > window.innerHeight * 0.6) painel.scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth', block: 'start' });
  }

  function validarDados(form) {
    const f = Object.fromEntries(new FormData(form));
    const erros = {};
    if ((f.nome || '').trim().length < 3) erros.nome = 'Informe seu nome.';
    if (digitos(f.fone).length < 10) erros.fone = 'Informe um WhatsApp com DDD.';
    if (!cpfValido(f.cpf)) erros.cpf = 'CPF inválido.';
    if (digitos(f.cep).length !== 8) erros.cep = 'CEP deve ter 8 dígitos.';
    if (!form.termos.checked) erros.termos = 'É preciso aceitar os Termos de Privacidade.';
    ['nome', 'fone', 'cpf', 'cep', 'termos'].forEach((k) => {
      const out = $(`[data-err="${k}"]`, form);
      out.textContent = erros[k] || '';
      const campo = form.elements[k];
      if (campo) campo.setAttribute('aria-invalid', erros[k] ? 'true' : 'false');
    });
    const primeiro = Object.keys(erros)[0];
    if (primeiro) form.elements[primeiro].focus();
    return primeiro ? null : f;
  }

  function mostrarResultado(f) {
    const nome = f.nome.trim();
    estado.nome = nome.split(/\s+/)[0];
    $('[data-nome]').textContent = estado.nome;
    const c = cartaAtual();
    const itens = [
      ['Objetivo', categoria().nome],
      ['Carta de crédito', brl(c.valor) + (c.cotas ? '**' : '')],
      [ehTabela() ? 'Parcela reduzida*' : 'Parcela estimada*', brl(c.parcela, true)],
      ['Simulou por', estado.modo === 'parcela' ? 'Parcela' : 'Crédito'],
    ];
    $('[data-resumo]').innerHTML = itens.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    const msg = [
      `Olá, ${CONTATO.consultor}! Fiz uma simulação no site da DS Consultoria Financeira.`,
      '',
      ...linhasCarta(),
      `🔎 *Simulei por:* ${estado.modo === 'parcela' ? 'parcela' : 'crédito'}`,
      '',
      `*Nome:* ${nome}`,
      `*WhatsApp:* ${mascaraFone(f.fone)}`,
      `*CPF:* ${mascaraCpf(f.cpf)}`,
      `*CEP:* ${mascaraCep(f.cep)}`,
      `*Aceita receber notificações:* ${f.notif ? 'sim' : 'não'}`,
      '',
      'Gostaria de receber as condições oficiais desta carta.',
    ].join('\n');
    $('[data-wa-sim]').href = wa(msg);
    irPara(3);
  }

  function initSimulador() {
    renderCategorias();
    renderChips();
    renderResultado(false);

    $('[data-cats]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (b) escolherCategoria(b.dataset.cat);
    });
    $('[data-chips]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-valor]');
      if (b) escolherValor(Number(b.dataset.valor));
    });
    $('[data-r-outras]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-valor]');
      if (!b) return;
      if (estado.modo === 'parcela') trocarModo('credito');
      escolherValor(Number(b.dataset.valor));
    });

    // setas do teclado nos grupos de opções
    [['[data-cats]', '[data-cat]'], ['[data-chips]', '[data-valor]']].forEach(([grupo, item]) => {
      $(grupo).addEventListener('keydown', (e) => {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
        const itens = $$(item, $(grupo));
        const i = itens.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        const n = itens[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + itens.length) % itens.length];
        n.focus();
        n.click();
      });
    });

    $$('input[name="modo"]').forEach((r) => r.addEventListener('change', () => trocarModo(r.value)));
    const inParcela = $('[data-in-parcela]');
    inParcela.addEventListener('input', () => {
      const d = digitos(inParcela.value).slice(0, 6);
      inParcela.value = d ? Number(d).toLocaleString('pt-BR') : '';
      aplicarParcela();
    });

    $$('[data-go]').forEach((b) => b.addEventListener('click', () => irPara(Number(b.dataset.go))));

    const form = $('[data-form-dados]');
    form.fone.addEventListener('input', () => { form.fone.value = mascaraFone(form.fone.value); });
    form.cpf.addEventListener('input', () => { form.cpf.value = mascaraCpf(form.cpf.value); });
    form.cep.addEventListener('input', () => { form.cep.value = mascaraCep(form.cep.value); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dados = validarDados(form);
      if (dados) mostrarResultado(dados);
    });

    // atalhos que pré-selecionam a categoria
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-preset]');
      if (!a) return;
      escolherCategoria(a.dataset.preset);
      irPara(1);
    });
  }

  function trocarModo(modo) {
    estado.modo = modo;
    $$('input[name="modo"]').forEach((r) => { r.checked = r.value === modo; });
    $('[data-modo-credito]').hidden = modo !== 'credito';
    $('[data-modo-parcela]').hidden = modo !== 'parcela';
    if (modo === 'parcela') aplicarParcela();
  }

  /* ---------------- Formulário de contato (Netlify Forms) ---------------- */
  function initContato() {
    const form = $('[data-contact]');
    const status = $('[data-contact-status]');
    form.whatsapp.addEventListener('input', () => { form.whatsapp.value = mascaraFone(form.whatsapp.value); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity() || digitos(form.whatsapp.value).length < 10) {
        status.className = 'cform__status is-err';
        status.textContent = 'Preencha seu nome e um WhatsApp com DDD.';
        return;
      }
      const dados = Object.fromEntries(new FormData(form));
      const msg = [`Olá, ${CONTATO.consultor}! Vim pelo site da DS Consultoria Financeira.`, '', `*Nome:* ${dados.nome}`, `*WhatsApp:* ${dados.whatsapp}`, `*Objetivo:* ${dados.objetivo}`, dados.mensagem ? `*Mensagem:* ${dados.mensagem}` : ''].filter(Boolean).join('\n');
      // Fora do Netlify não há quem receba o formulário: envia direto pelo WhatsApp.
      if (form.dataset.modo === 'whatsapp') {
        window.open(wa(msg), '_blank', 'noopener');
        status.className = 'cform__status is-ok';
        status.innerHTML = `Abrimos o WhatsApp com a sua mensagem. Se não abriu, <a href="${wa(msg)}" target="_blank" rel="noopener">toque aqui</a>.`;
        return;
      }
      const botao = form.querySelector('button[type="submit"]');
      botao.disabled = true;
      try {
        const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!r.ok) throw new Error(String(r.status));
        status.className = 'cform__status is-ok';
        status.innerHTML = `Recebemos seu contato. O consultor vai chamar você no WhatsApp. Se preferir, <a href="${wa(msg)}" target="_blank" rel="noopener">fale agora pelo WhatsApp</a>.`;
        form.reset();
      } catch {
        status.className = 'cform__status is-err';
        status.innerHTML = `Não foi possível enviar agora. <a href="${wa(msg)}" target="_blank" rel="noopener">Envie pelo WhatsApp</a>.`;
      } finally {
        botao.disabled = false;
      }
    });
  }

  /* ---------------- Menu ---------------- */
  function initMenu() {
    const nav = $('[data-nav]');
    const burger = $('[data-burger]');
    const menu = $('[data-mmenu]');
    const abrir = (sim) => {
      burger.setAttribute('aria-expanded', String(sim));
      document.body.classList.toggle('menu-open', sim);
      if (sim) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); nav.classList.add('is-solid'); }
      else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 600); }
    };
    burger.addEventListener('click', () => abrir(burger.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { abrir(false); burger.focus(); } });

    // link da seção atual
    const links = $$('.nav__links a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle('is-current', l.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((l) => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
  }

  /* ---------------- Termos ---------------- */
  function initTermos() {
    const dlg = $('[data-termos]');
    $$('[data-open-termos]').forEach((b) => b.addEventListener('click', () => {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    }));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* ---------------- Animações ---------------- */
  function initReveal() {
    const els = $$('.reveal');
    if (reduzMovimento || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));

    const steps = $$('.hstep');
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io2.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -30% 0px' });
    steps.forEach((s) => io2.observe(s));
  }

  // Um único loop de rolagem (rAF) para menu, barra de etapas, botão flutuante e parallax.
  function initScroll() {
    const nav = $('[data-nav]');
    const hero = $('.hero');
    const wa = $('.wa-float');
    const how = $('.how__list');
    const par = desktopFino() && !reduzMovimento ? $$('[data-parallax]') : [];
    let ticking = false;

    const frame = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (!document.body.classList.contains('menu-open')) nav.classList.toggle('is-solid', y > 24);
      wa.classList.toggle('is-on', y > hero.offsetHeight * 0.55);

      const r = how.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.2)));
        how.style.setProperty('--p', p.toFixed(3));
      }

      for (const el of par) {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) continue;
        const f = Number(el.dataset.parallax) || 0.1;
        el.style.transform = `translate3d(0, ${(-box.top * f).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    frame();
  }

  // Cartão 3D: inclina seguindo o mouse (só desktop com mouse).
  function initTilt() {
    if (!desktopFino() || reduzMovimento) return;
    const stage = $('[data-tilt]');
    const card = $('[data-tilt-card]');
    let raf = 0;
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      });
    });
    stage.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });

    // brilho que segue o mouse nos cards de diferenciais
    $('[data-diferenciais]').addEventListener('pointermove', (e) => {
      const c = e.target.closest('.dcard');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }

  /* ---------------- Início ---------------- */
  renderObjetivos();
  renderEtapas();
  renderDiferenciais();
  renderComparativo();
  renderFaq();
  renderContatos();
  initSimulador();
  initContato();
  initMenu();
  initTermos();
  initReveal();
  initScroll();
  initTilt();
})();
