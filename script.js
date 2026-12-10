/**
 * Empreiteira JPS — Marcos Vinicius
 * Configuração centralizada e Briefing Inteligente de Orçamento.
 */
const SITE_CONFIG = {
  brandName: 'Empreiteira JPS',
  ownerName: 'Marcos Vinicius',
  whatsappNumber: '5531996342851',
  phoneDisplay: '(31) 99634-2851',
  instagramUrl: 'https://www.instagram.com/empreiteirajps/',
  instagramHandle: '@empreiteirajps',
};

/**
 * Catálogo estruturado do Briefing (baseado na precificação por ponto, metro linear, m² ou demanda).
 * Edite os valores de referência (unitPrice) ou adicione novos itens facilmente aqui.
 */
const BRIEFING_CATALOG = [
  // Elétrica & Perfil de LED
  {
    id: 'chuveiro',
    category: 'eletrica',
    categoryLabel: 'Elétrica & LED',
    name: 'Instalação de Chuveiro Elétrico',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 450,
    priceNote: 'ref. R$ 450 / ponto · avaliação elétrica e vedação',
  },
  {
    id: 'tomada_corte',
    category: 'eletrica',
    categoryLabel: 'Elétrica & LED',
    name: 'Ponto de Tomada (com corte/rasgo)',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 150,
    priceNote: 'ref. R$ 150 / ponto · inclui abertura de corte',
  },
  {
    id: 'led_corte',
    category: 'eletrica',
    categoryLabel: 'Elétrica & LED',
    name: 'Perfil de LED (com corte no teto/gesso)',
    unitSingular: 'm',
    unitPlural: 'm',
    step: 1,
    defaultQty: 3,
    unitPrice: 250,
    priceNote: 'ref. R$ 250 / metro linear · embutido com corte',
  },
  {
    id: 'led_fixacao',
    category: 'eletrica',
    categoryLabel: 'Elétrica & LED',
    name: 'Perfil de LED (apenas fixação / sobrepor)',
    unitSingular: 'm',
    unitPlural: 'm',
    step: 1,
    defaultQty: 3,
    unitPrice: 150,
    priceNote: 'ref. R$ 150 / metro linear · fixação sem corte',
  },
  {
    id: 'eletrica_geral',
    category: 'eletrica',
    categoryLabel: 'Elétrica & LED',
    name: 'Troca de tomada, interruptor, spot ou luminária',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    priceNote: 'orçamento conforme quantidade e tipo de ponto',
  },

  // Hidráulica
  {
    id: 'ducha_higienica',
    category: 'hidraulica',
    categoryLabel: 'Hidráulica',
    name: 'Instalação de Ducha Higiênica',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: 350,
    priceNote: 'ref. R$ 350 / ponto · cuidado técnico com tubulação',
  },
  {
    id: 'hidraulica_geral',
    category: 'hidraulica',
    categoryLabel: 'Hidráulica',
    name: 'Torneira, sifão, registro ou reparo de vazamento',
    unitSingular: 'ponto',
    unitPlural: 'pontos',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    priceNote: 'sob avaliação conforme o reparo',
  },

  // Marcenaria
  {
    id: 'corredica',
    category: 'marcenaria',
    categoryLabel: 'Marcenaria',
    name: 'Troca de Corrediças / Dobradiças de Armários',
    unitSingular: 'peça',
    unitPlural: 'peças',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    priceNote: 'por peça ou pacote de ajustes na visita',
  },
  {
    id: 'porta_madeira',
    category: 'marcenaria',
    categoryLabel: 'Marcenaria',
    name: 'Instalação ou Ajuste de Porta de Madeira',
    unitSingular: 'porta',
    unitPlural: 'portas',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    priceNote: 'sob avaliação (folha, fechadura ou empeno)',
  },
  {
    id: 'marcenaria_medida',
    category: 'marcenaria',
    categoryLabel: 'Marcenaria',
    name: 'Painel Ripado, Prateleiras ou Marcenaria Sob Medida',
    unitSingular: 'projeto',
    unitPlural: 'projetos',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    priceNote: 'sob medição no local ou pelas medidas',
  },

  // Pedreiro, Pintura & Empreitada
  {
    id: 'porcelanato',
    category: 'obra',
    categoryLabel: 'Pedreiro & Pintura',
    name: 'Assentamento de Porcelanato / Piso / Revestimento',
    unitSingular: 'm²',
    unitPlural: 'm²',
    step: 5,
    defaultQty: 15,
    unitPrice: null,
    priceNote: 'cobrança por m² · informe a área aproximada',
  },
  {
    id: 'alvenaria',
    category: 'obra',
    categoryLabel: 'Pedreiro & Pintura',
    name: 'Pedreiro — Alvenaria, Reboco, Contrapiso ou Umidade',
    unitSingular: 'm²',
    unitPlural: 'm²',
    step: 5,
    defaultQty: 10,
    unitPrice: null,
    priceNote: 'por m² ou empreitada conforme o serviço',
  },
  {
    id: 'pintura',
    category: 'obra',
    categoryLabel: 'Pedreiro & Pintura',
    name: 'Pintura Residencial / Massa Corrida / Cimento Queimado',
    unitSingular: 'm²',
    unitPlural: 'm²',
    step: 10,
    defaultQty: 30,
    unitPrice: null,
    priceNote: 'cobrança por m² · informe área aproximada',
  },
  {
    id: 'empreitada',
    category: 'obra',
    categoryLabel: 'Pedreiro & Pintura',
    name: 'Reforma Completa por Empreitada (Banheiro / Cozinha / Casa)',
    unitSingular: 'ambiente',
    unitPlural: 'ambientes',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    priceNote: 'proposta fechada com visita técnica',
  },

  // Marido de Aluguel / Reparos Gerais
  {
    id: 'instalacoes_gerais',
    category: 'reparos',
    categoryLabel: 'Reparos Gerais',
    name: 'Suporte de TV, Prateleiras, Cortinas ou Quadros',
    unitSingular: 'item',
    unitPlural: 'itens',
    step: 1,
    defaultQty: 2,
    unitPrice: null,
    priceNote: 'combo de marido de aluguel na mesma visita',
  },
  {
    id: 'outro_servico',
    category: 'reparos',
    categoryLabel: 'Reparos Gerais',
    name: 'Outro reparo ou serviço específico',
    unitSingular: 'serviço',
    unitPlural: 'serviços',
    step: 1,
    defaultQty: 1,
    unitPrice: null,
    priceNote: 'descreva rapidamente nas observações abaixo',
  },
];

(function initEmpreiteiraJPS() {
  'use strict';

  // Map<itemId, quantity>
  const selectedItems = new Map();
  let activeBriefingTab = 'todos';
  let toastTimer = null;

  function formatBRL(amount) {
    return amount.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });
  }

  function formatQty(item, qty) {
    const unit = qty === 1 ? item.unitSingular : item.unitPlural;
    return `${qty} ${unit}`;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function applyDirectLinks() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const defaultMsg = encodeURIComponent(
      `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Vi seu site e gostaria de pedir um orçamento.`
    );
    const directUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${defaultMsg}`;

    document.querySelectorAll('[data-wa-direct]').forEach((link) => {
      link.setAttribute('href', directUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function initServiceFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.service-card');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        cards.forEach((card) => {
          const matches = filter === 'todos' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !matches);
        });
      });
    });
  }

  function renderBriefingItems() {
    const container = document.getElementById('briefing-items-list');
    if (!container) return;

    container.innerHTML = '';

    BRIEFING_CATALOG.forEach((item) => {
      const qty = selectedItems.get(item.id) || 0;
      const isSelected = qty > 0;
      const isVisible = activeBriefingTab === 'todos' || item.category === activeBriefingTab;

      const row = document.createElement('div');
      row.className = `briefing-item${isSelected ? ' is-selected' : ''}${isVisible ? '' : ' is-hidden'}`;
      row.dataset.itemId = item.id;
      row.dataset.category = item.category;

      const info = document.createElement('div');
      info.className = 'briefing-item-info';

      const nameEl = document.createElement('span');
      nameEl.className = 'briefing-item-name';
      nameEl.textContent = item.name;

      const metaEl = document.createElement('span');
      metaEl.className = 'briefing-item-meta';
      if (item.unitPrice) {
        metaEl.innerHTML = `<strong>${formatBRL(item.unitPrice)} / ${item.unitSingular}</strong> · ${item.priceNote.replace(/^ref\.\s*R\$\s*\d+\s*\/\s*[^·]+·\s*/i, '')}`;
      } else {
        metaEl.textContent = item.priceNote;
      }

      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const controls = document.createElement('div');
      controls.className = 'briefing-item-controls';

      if (isSelected) {
        const stepper = document.createElement('div');
        stepper.className = 'stepper';

        const decBtn = document.createElement('button');
        decBtn.type = 'button';
        decBtn.className = 'stepper-btn';
        decBtn.setAttribute('aria-label', `Diminuir quantidade de ${item.name}`);
        decBtn.textContent = '−';
        decBtn.addEventListener('click', () => {
          const next = qty - item.step;
          if (next <= 0) {
            selectedItems.delete(item.id);
          } else {
            selectedItems.set(item.id, next);
          }
          renderBriefingItems();
          syncPreview();
        });

        const valEl = document.createElement('span');
        valEl.className = 'stepper-val';
        valEl.textContent = formatQty(item, qty);

        const incBtn = document.createElement('button');
        incBtn.type = 'button';
        incBtn.className = 'stepper-btn';
        incBtn.setAttribute('aria-label', `Aumentar quantidade de ${item.name}`);
        incBtn.textContent = '+';
        incBtn.addEventListener('click', () => {
          selectedItems.set(item.id, qty + item.step);
          renderBriefingItems();
          syncPreview();
        });

        stepper.appendChild(decBtn);
        stepper.appendChild(valEl);
        stepper.appendChild(incBtn);
        controls.appendChild(stepper);
      } else {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'add-item-btn';
        addBtn.id = `brief-add-${item.id}`;
        addBtn.textContent = '+ Incluir';
        addBtn.addEventListener('click', () => {
          selectedItems.set(item.id, item.defaultQty);
          renderBriefingItems();
          syncPreview();
          showToast(`Incluído: ${item.name}`);
        });
        controls.appendChild(addBtn);
      }

      row.appendChild(info);
      row.appendChild(controls);
      container.appendChild(row);
    });
  }

  function buildBriefingMessage() {
    const name = (document.getElementById('quote-name')?.value || '').trim();
    const city = document.getElementById('quote-city')?.value || 'Grande BH';
    const neighborhood = (document.getElementById('quote-neighborhood')?.value || '').trim();
    const property = document.getElementById('quote-property')?.value || '';
    const details = (document.getElementById('quote-details')?.value || '').trim();

    const lines = [];
    lines.push(
      name
        ? `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Me chamo ${name} e montei meu briefing pelo site:`
        : `Olá ${SITE_CONFIG.ownerName} (${SITE_CONFIG.brandName})! Montei meu briefing de orçamento pelo site:`
    );

    if (selectedItems.size > 0) {
      lines.push('');
      lines.push('*Serviços solicitados:*');
      BRIEFING_CATALOG.forEach((item) => {
        const qty = selectedItems.get(item.id);
        if (!qty) return;
        const qtyLabel = formatQty(item, qty);
        if (item.unitPrice) {
          lines.push(`• ${item.name}: ${qtyLabel} (ref. ${formatBRL(item.unitPrice * qty)})`);
        } else {
          lines.push(`• ${item.name}: ${qtyLabel}`);
        }
      });
    } else {
      lines.push('');
      lines.push('*Serviço:* Quero conversar sobre um orçamento personalizado.');
    }

    lines.push('');
    lines.push(`*Cidade:* ${city}${neighborhood ? ` — Bairro ${neighborhood}` : ''}`);
    if (property) {
      lines.push(`*Imóvel:* ${property}`);
    }

    if (details) {
      lines.push('');
      lines.push(`*Observações:* ${details}`);
    }

    return lines.join('\n');
  }

  function syncPreview() {
    const count = selectedItems.size;
    const pill = document.getElementById('selected-count-pill');
    if (pill) {
      pill.textContent = count === 0 ? '0 itens' : count === 1 ? '1 item' : `${count} itens`;
    }

    const floatingBadge = document.getElementById('floating-wa-badge');
    if (floatingBadge) {
      floatingBadge.textContent = String(count);
      floatingBadge.classList.toggle('has-items', count > 0);
    }

    // Calculate reference total for items that have unitPrice
    let refTotal = 0;
    let hasPricedItem = false;
    let hasCustomItem = false;

    BRIEFING_CATALOG.forEach((item) => {
      const qty = selectedItems.get(item.id);
      if (!qty) return;
      if (item.unitPrice) {
        refTotal += item.unitPrice * qty;
        hasPricedItem = true;
      } else {
        hasCustomItem = true;
      }
    });

    const estBox = document.getElementById('estimate-box');
    const estVal = document.getElementById('estimate-value');
    const estNote = document.getElementById('estimate-footnote');

    if (estBox && estVal && estNote) {
      estBox.classList.toggle('is-visible', hasPricedItem);
      if (hasPricedItem) {
        estVal.textContent = hasCustomItem ? `${formatBRL(refTotal)} + itens sob avaliação` : formatBRL(refTotal);
        estNote.textContent = hasCustomItem
          ? 'Soma inicial apenas dos itens com valor de referência. Os demais itens (por m² ou sob medição) serão incluídos no orçamento final no WhatsApp.'
          : 'Estimativa inicial de referência — valor final confirmado pelo Marcos Vinicius após análise do local/fotos.';
      }
    }

    const message = buildBriefingMessage();
    const previewEl = document.getElementById('whatsapp-preview');
    if (previewEl) {
      previewEl.textContent = message;
    }

    const waBtn = document.getElementById('send-whatsapp-btn');
    if (waBtn) {
      waBtn.setAttribute(
        'href',
        `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
      );
    }
  }

  function setBriefingTab(tabKey) {
    activeBriefingTab = tabKey;
    document.querySelectorAll('.briefing-tab').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.briefingTab === tabKey);
    });
    renderBriefingItems();
  }

  function initBriefingBuilder() {
    document.querySelectorAll('.briefing-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setBriefingTab(tab.dataset.briefingTab);
      });
    });

    // Jump links from Service & Pricing sections filter the briefing automatically
    document.querySelectorAll('[data-jump-tab]').forEach((link) => {
      link.addEventListener('click', () => {
        setBriefingTab(link.dataset.jumpTab);
      });
    });

    ['quote-name', 'quote-city', 'quote-neighborhood', 'quote-property', 'quote-details'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', syncPreview);
      el.addEventListener('change', syncPreview);
    });

    const copyBtn = document.getElementById('copy-quote-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const message = buildBriefingMessage();
        try {
          await navigator.clipboard.writeText(message);
          showToast('Resumo do briefing copiado!');
        } catch {
          const temp = document.createElement('textarea');
          temp.value = message;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          showToast('Resumo copiado!');
        }
      });
    }

    const clearBtn = document.getElementById('clear-briefing-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (selectedItems.size === 0) return;
        selectedItems.clear();
        renderBriefingItems();
        syncPreview();
        showToast('Briefing limpo.');
      });
    }

    renderBriefingItems();
    syncPreview();
  }

  function initFaq() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.faq-question');
            const otherAns = other.querySelector('.faq-answer');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherAns) otherAns.style.maxHeight = '0px';
          }
        });

        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        answer.style.maxHeight = !isOpen ? `${answer.scrollHeight + 24}px` : '0px';
      });
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  applyDirectLinks();
  initHeader();
  initServiceFilters();
  initBriefingBuilder();
  initFaq();
  initScrollReveal();
})();
