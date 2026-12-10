/**
 * Empreiteira JPS — Marcos Vinicius (v2: Dinâmica, Direta e com Mapa Animado)
 */
const SITE_CONFIG = {
  brandName: 'Empreiteira JPS',
  ownerName: 'Marcos Vinicius',
  whatsappNumber: '5531996342851',
};

const SERVICE_CATALOG = [
  // Elétrica & LED
  {
    id: 'chuveiro',
    category: 'eletrica',
    name: 'Instalação de Chuveiro Elétrico',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 450,
    note: 'ref. R$ 450 / ponto',
  },
  {
    id: 'tomada_corte',
    category: 'eletrica',
    name: 'Ponto de Tomada (com corte)',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 150,
    note: 'ref. R$ 150 / ponto',
  },
  {
    id: 'led_corte',
    category: 'eletrica',
    name: 'Perfil de LED (embutido c/ corte)',
    unitSingular: 'm',
    unitPlural: 'm',
    step: 1,
    defaultQty: 3,
    unitPrice: 250,
    note: 'ref. R$ 250 / metro',
  },
  {
    id: 'led_fixacao',
    category: 'eletrica',
    name: 'Perfil de LED (apenas fixação)',
    unitSingular: 'm',
    unitPlural: 'm',
    step: 1,
    defaultQty: 3,
    unitPrice: 150,
    note: 'ref. R$ 150 / metro',
  },
  {
    id: 'eletrica_geral',
    category: 'eletrica',
    name: 'Luminárias, spots ou interruptores',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    note: 'valor por ponto',
  },

  // Hidráulica
  {
    id: 'ducha_higienica',
    category: 'hidraulica',
    name: 'Instalação de Ducha Higiênica',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 350,
    note: 'ref. R$ 350 / ponto',
  },
  {
    id: 'hidraulica_geral',
    category: 'hidraulica',
    name: 'Torneira, sifão, registro ou vazamento',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    note: 'valor conforme o reparo',
  },

  // Marcenaria
  {
    id: 'corredica',
    category: 'marcenaria',
    name: 'Troca de Corrediças / Dobradiças',
    unitSingular: 'peça',
    unitPlural: 'peças',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    note: 'por peça ou pacote',
  },
  {
    id: 'porta_madeira',
    category: 'marcenaria',
    name: 'Instalação / Ajuste de Porta de Madeira',
    unitSingular: 'porta',
    unitPlural: 'portas',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    note: 'sob avaliação',
  },
  {
    id: 'marcenaria_medida',
    category: 'marcenaria',
    name: 'Painel Ripado ou Móvel Sob Medida',
    unitSingular: 'projeto',
    unitPlural: 'projetos',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    note: 'sob medição',
  },

  // Pedreiro & Pintura
  {
    id: 'porcelanato',
    category: 'obra',
    name: 'Porcelanato / Piso / Revestimento',
    unitSingular: 'm²',
    unitPlural: 'm²',
    step: 5,
    defaultQty: 15,
    unitPrice: null,
    note: 'cobrança por m²',
  },
  {
    id: 'pintura',
    category: 'obra',
    name: 'Pintura / Massa Corrida / Textura',
    unitSingular: 'm²',
    unitPlural: 'm²',
    step: 10,
    defaultQty: 30,
    unitPrice: null,
    note: 'cobrança por m²',
  },
  {
    id: 'empreitada',
    category: 'obra',
    name: 'Reforma Completa / Empreitada',
    unitSingular: 'ambiente',
    unitPlural: 'ambientes',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    note: 'valor fechado',
  },

  // Reparos Gerais
  {
    id: 'instalacoes_gerais',
    category: 'reparos',
    name: 'Suporte de TV, Prateleiras ou Cortinas',
    unitSingular: 'item',
    unitPlural: 'itens',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    note: 'marido de aluguel',
  },
  {
    id: 'outro_servico',
    category: 'reparos',
    name: 'Outro reparo residencial',
    unitSingular: 'serviço',
    unitPlural: 'serviços',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    note: 'informe no campo de detalhes',
  },
];

(function initJPS() {
  'use strict';

  const selectedItems = new Map();
  let activeTab = 'eletrica';
  let toastTimer = null;

  const catalogById = new Map(SERVICE_CATALOG.map((item) => [item.id, item]));

  function formatBRL(v) {
    return v.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });
  }

  function formatQty(item, qty) {
    return `${qty} ${qty === 1 ? item.unitSingular : item.unitPlural}`;
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  function initDirectLinks() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const msg = encodeURIComponent(
      `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Vi seu site e quero pedir um orçamento.`
    );
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;

    document.querySelectorAll('[data-wa-direct]').forEach((a) => {
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    });
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function renderQuoteItems() {
    const container = document.getElementById('quote-items-list');
    if (!container) return;
    container.innerHTML = '';

    SERVICE_CATALOG.filter((item) => item.category === activeTab).forEach((item) => {
      const qty = selectedItems.get(item.id) || 0;
      const isSelected = qty > 0;

      const row = document.createElement('div');
      row.className = `briefing-item${isSelected ? ' is-selected' : ''}`;

      const info = document.createElement('div');
      info.className = 'briefing-item-info';

      const nameEl = document.createElement('span');
      nameEl.className = 'briefing-item-name';
      nameEl.textContent = item.name;

      const metaEl = document.createElement('span');
      metaEl.className = 'briefing-item-meta';
      if (item.unitPrice) {
        metaEl.innerHTML = `<strong>${formatBRL(item.unitPrice)} / ${item.unitSingular}</strong>`;
      } else {
        metaEl.textContent = item.note;
      }

      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const controls = document.createElement('div');
      if (isSelected) {
        const stepper = document.createElement('div');
        stepper.className = 'stepper';

        const dec = document.createElement('button');
        dec.type = 'button';
        dec.className = 'stepper-btn';
        dec.setAttribute('aria-label', `Diminuir ${item.name}`);
        dec.textContent = '−';
        dec.addEventListener('click', () => {
          const next = qty - item.step;
          if (next <= 0) selectedItems.delete(item.id);
          else selectedItems.set(item.id, next);
          syncAll();
        });

        const val = document.createElement('span');
        val.className = 'stepper-val';
        val.textContent = formatQty(item, qty);

        const inc = document.createElement('button');
        inc.type = 'button';
        inc.className = 'stepper-btn';
        inc.setAttribute('aria-label', `Aumentar ${item.name}`);
        inc.textContent = '+';
        inc.addEventListener('click', () => {
          selectedItems.set(item.id, qty + item.step);
          syncAll();
        });

        stepper.appendChild(dec);
        stepper.appendChild(val);
        stepper.appendChild(inc);
        controls.appendChild(stepper);
      } else {
        const add = document.createElement('button');
        add.type = 'button';
        add.className = 'add-item-btn';
        add.id = `add-item-${item.id}`;
        add.textContent = '+ Incluir';
        add.addEventListener('click', () => {
          selectedItems.set(item.id, item.defaultQty);
          syncAll();
          showToast(`Incluído: ${item.name}`);
        });
        controls.appendChild(add);
      }

      row.appendChild(info);
      row.appendChild(controls);
      container.appendChild(row);
    });
  }

  function buildMessage() {
    const name = (document.getElementById('quote-name')?.value || '').trim();
    const city = document.getElementById('quote-city')?.value || 'Grande BH';
    const hood = (document.getElementById('quote-neighborhood')?.value || '').trim();
    const details = (document.getElementById('quote-details')?.value || '').trim();

    const lines = [];
    lines.push(
      name
        ? `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Sou ${name} e quero um orçamento:`
        : `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Quero pedir um orçamento:`
    );

    if (selectedItems.size > 0) {
      lines.push('');
      SERVICE_CATALOG.forEach((item) => {
        const qty = selectedItems.get(item.id);
        if (!qty) return;
        const qLabel = formatQty(item, qty);
        lines.push(
          item.unitPrice
            ? `• ${item.name}: ${qLabel} (ref. ${formatBRL(item.unitPrice * qty)})`
            : `• ${item.name}: ${qLabel}`
        );
      });
    } else {
      lines.push('');
      lines.push('• Quero conversar sobre um serviço.');
    }

    lines.push('');
    lines.push(`📍 ${city}${hood ? ` — ${hood}` : ''}`);
    if (details) lines.push(`📝 ${details}`);

    return lines.join('\n');
  }

  function syncAll() {
    renderQuoteItems();

    // Sync clickable price tiles
    document.querySelectorAll('[data-quick-item]').forEach((tile) => {
      const id = tile.dataset.quickItem;
      const isAdded = selectedItems.has(id);
      tile.classList.toggle('is-selected', isAdded);
      const act = tile.querySelector('.price-tile-action');
      if (act) act.textContent = isAdded ? '✓ no pedido' : '+ adicionar';
    });

    // Sync category tab badges
    const countsByCat = {};
    selectedItems.forEach((_, id) => {
      const item = catalogById.get(id);
      if (item) countsByCat[item.category] = (countsByCat[item.category] || 0) + 1;
    });
    document.querySelectorAll('[data-tab-badge]').forEach((badge) => {
      const c = countsByCat[badge.dataset.tabBadge] || 0;
      badge.textContent = String(c);
      badge.classList.toggle('has-items', c > 0);
    });

    // Sync counters & floating badge
    const totalCount = selectedItems.size;
    const pill = document.getElementById('selected-count-pill');
    if (pill) pill.textContent = totalCount === 1 ? '1 item' : `${totalCount} itens`;

    const floatBadge = document.getElementById('floating-wa-badge');
    if (floatBadge) {
      floatBadge.textContent = String(totalCount);
      floatBadge.classList.toggle('has-items', totalCount > 0);
    }

    // Sync reference estimate
    let refTotal = 0;
    let hasPriced = false;
    let hasCustom = false;
    selectedItems.forEach((qty, id) => {
      const item = catalogById.get(id);
      if (!item) return;
      if (item.unitPrice) {
        refTotal += item.unitPrice * qty;
        hasPriced = true;
      } else {
        hasCustom = true;
      }
    });

    const estBox = document.getElementById('estimate-box');
    const estVal = document.getElementById('estimate-value');
    if (estBox && estVal) {
      estBox.classList.toggle('is-visible', hasPriced);
      if (hasPriced) {
        estVal.textContent = hasCustom ? `${formatBRL(refTotal)} + sob avaliação` : formatBRL(refTotal);
      }
    }

    // Sync WhatsApp preview & link
    const msg = buildMessage();
    const preview = document.getElementById('whatsapp-preview');
    if (preview) preview.textContent = msg;

    const sendBtn = document.getElementById('send-whatsapp-btn');
    if (sendBtn) {
      sendBtn.setAttribute(
        'href',
        `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`
      );
    }
  }

  function setTab(tabKey) {
    activeTab = tabKey;
    document.querySelectorAll('[data-quote-tab]').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.quoteTab === tabKey);
    });
    renderQuoteItems();
  }

  function initInteractiveControls() {
    document.querySelectorAll('[data-quote-tab]').forEach((tab) => {
      tab.addEventListener('click', () => setTab(tab.dataset.quoteTab));
    });

    document.querySelectorAll('[data-jump-tab]').forEach((link) => {
      link.addEventListener('click', () => setTab(link.dataset.jumpTab));
    });

    document.querySelectorAll('[data-quick-item]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.quickItem;
        const item = catalogById.get(id);
        if (!item) return;
        if (selectedItems.has(id)) {
          selectedItems.delete(id);
          showToast(`Removido: ${item.name}`);
        } else {
          selectedItems.set(id, item.defaultQty);
          showToast(`Adicionado ao pedido: ${item.name}`);
        }
        syncAll();
      });
    });

    ['quote-name', 'quote-city', 'quote-neighborhood', 'quote-details'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', syncAll);
      el.addEventListener('change', syncAll);
    });

    const copyBtn = document.getElementById('copy-quote-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const msg = buildMessage();
        try {
          await navigator.clipboard.writeText(msg);
          showToast('Resumo copiado!');
        } catch {
          showToast('Use o botão Enviar no WhatsApp.');
        }
      });
    }

    const clearBtn = document.getElementById('clear-quote-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (selectedItems.size === 0) return;
        selectedItems.clear();
        syncAll();
        showToast('Pedido limpo.');
      });
    }

    // FAQ accordion
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const ans = item.querySelector('.faq-answer');
      if (!btn || !ans) return;
      btn.addEventListener('click', () => {
        const open = item.classList.contains('is-open');
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
            const oa = other.querySelector('.faq-answer');
            if (oa) oa.style.maxHeight = '0px';
          }
        });
        item.classList.toggle('is-open', !open);
        btn.setAttribute('aria-expanded', String(!open));
        ans.style.maxHeight = !open ? `${ans.scrollHeight + 20}px` : '0px';
      });
    });
  }

  // Animated Minimalist Map: Brasil -> Minas Gerais -> Grande BH & Cities
  function initRegionMap() {
    const mapCard = document.getElementById('animated-map-card');
    const stageBadge = document.getElementById('map-stage-badge');
    const replayBtn = document.getElementById('map-replay-btn');
    if (!mapCard) return;

    let timers = [];
    let hasPlayedOnce = false;

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function playMapAnimation() {
      clearTimers();
      mapCard.classList.remove('is-zooming', 'is-zoomed', 'show-pins');
      if (stageBadge) stageBadge.textContent = 'Brasil';

      // Force reflow so replaying restarts CSS transition cleanly
      void mapCard.offsetWidth;

      timers.push(
        setTimeout(() => {
          mapCard.classList.add('is-zooming');
          if (stageBadge) stageBadge.textContent = 'Minas Gerais';
        }, 550)
      );

      timers.push(
        setTimeout(() => {
          mapCard.classList.add('is-zoomed');
          if (stageBadge) stageBadge.textContent = 'Aproximando · Grande BH';
        }, 950)
      );

      timers.push(
        setTimeout(() => {
          mapCard.classList.add('show-pins');
          if (stageBadge) stageBadge.textContent = 'Grande BH & Vetor Norte';
        }, 2150)
      );
    }

    // Highlight city pin & sync with quote city selector
    function selectCity(cityName) {
      document.querySelectorAll('[data-map-city]').forEach((pin) => {
        pin.classList.toggle('is-highlighted', pin.dataset.mapCity === cityName);
      });
      document.querySelectorAll('[data-select-city]').forEach((btn) => {
        btn.classList.toggle('is-highlighted', btn.dataset.selectCity === cityName);
      });

      const citySelect = document.getElementById('quote-city');
      if (citySelect) {
        const hasOption = Array.from(citySelect.options).some((o) => o.value === cityName);
        if (hasOption) {
          citySelect.value = cityName;
          syncAll();
        }
      }
      showToast(`Região selecionada: ${cityName}`);
    }

    document.querySelectorAll('[data-map-city]').forEach((pin) => {
      pin.addEventListener('click', () => selectCity(pin.dataset.mapCity));
    });

    document.querySelectorAll('[data-select-city]').forEach((btn) => {
      btn.addEventListener('click', () => selectCity(btn.dataset.selectCity));
    });

    if (replayBtn) {
      replayBtn.addEventListener('click', playMapAnimation);
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasPlayedOnce) {
              hasPlayedOnce = true;
              playMapAnimation();
              observer.unobserve(mapCard);
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(mapCard);
    } else {
      playMapAnimation();
    }
  }

  initDirectLinks();
  initHeader();
  initInteractiveControls();
  initRegionMap();
  syncAll();
})();
