(function () {
  let flipGeneration = 0;

  const SPREADS = [
    {
      id: 'single',
      name: '单牌',
      desc: '一张牌直指核心讯息，适合日常提问。',
      positions: [{ key: 'core', label: '核心讯息' }]
    },
    {
      id: 'time',
      name: '时间之流',
      desc: '过去 → 现在 → 未来，看事态时间线上的演变。',
      positions: [
        { key: 'past', label: '过去' },
        { key: 'present', label: '现在' },
        { key: 'future', label: '未来' }
      ]
    },
    {
      id: 'triangle',
      name: '圣三角',
      desc: '现状、阻碍与建议，适合厘清卡点与行动方向。',
      positions: [
        { key: 'situation', label: '现状' },
        { key: 'obstacle', label: '阻碍' },
        { key: 'advice', label: '建议' }
      ]
    },
    {
      id: 'choice',
      name: '二选一',
      desc: '当下处境与两条路径的倾向，供你参考而非替你做决定。',
      positions: [
        { key: 'now', label: '当下处境' },
        { key: 'choiceA', label: '路径 A' },
        { key: 'choiceB', label: '路径 B' },
        { key: 'hint', label: '综合提示' }
      ]
    },
    {
      id: 'celtic',
      name: '凯尔特十字',
      desc: '经典十张牌阵，从核心处境到发展结果，信息较完整。',
      positions: [
        { key: 'center', label: '1·核心处境' },
        { key: 'cross', label: '2·横亘的挑战' },
        { key: 'foundation', label: '3·根源/基础' },
        { key: 'past', label: '4·过去' },
        { key: 'crown', label: '5·目标/理想' },
        { key: 'near', label: '6·近期未来' },
        { key: 'self', label: '7·自我态度' },
        { key: 'environment', label: '8·外部环境' },
        { key: 'hopes', label: '9·希望与恐惧' },
        { key: 'outcome', label: '10·可能结果' }
      ]
    }
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function drawDeck(count, allowReversed) {
    const deck = shuffle(TAROT_DECK);
    const picked = deck.slice(0, count);
    return picked.map((card) => ({
      ...card,
      reversed: allowReversed ? Math.random() < 0.22 : false
    }));
  }

  const els = {
    spreadSelect: document.getElementById('spreadSelect'),
    spreadDesc: document.getElementById('spreadDesc'),
    reversedToggle: document.getElementById('reversedToggle'),
    drawBtn: document.getElementById('drawBtn'),
    board: document.getElementById('board'),
    modal: document.getElementById('modal'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose')
  };

  function currentSpread() {
    const id = els.spreadSelect.value;
    return SPREADS.find((s) => s.id === id) || SPREADS[0];
  }

  function renderSpreadOptions() {
    els.spreadSelect.innerHTML = SPREADS.map(
      (s) => `<option value="${s.id}">${s.name}（${s.positions.length} 张）</option>`
    ).join('');
  }

  function updateSpreadDesc() {
    const s = currentSpread();
    els.spreadDesc.textContent = s.desc;
  }

  function cardLabel(card) {
    return card.reversed ? `${card.name} · 逆位` : `${card.name} · 正位`;
  }

  function meaning(card) {
    return card.reversed ? card.reversed : card.upright;
  }

  function cardImageUrl(card) {
    return `${TAROT_IMAGE_BASE}/${card.image}`;
  }

  function openModal(title, html) {
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = html;
    els.modal.hidden = false;
    els.modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    els.modal.hidden = true;
    els.modal.setAttribute('aria-hidden', 'true');
  }

  function renderBoard(cards, spread) {
    const isCeltic = spread.id === 'celtic';
    els.board.className = 'board' + (isCeltic ? ' board--celtic' : '');
    els.board.innerHTML = '';

    spread.positions.forEach((pos, i) => {
      const card = cards[i];
      const slot = document.createElement('div');
      slot.className = 'slot' + (card.reversed ? ' slot--reversed' : '');
      slot.style.setProperty('--deal-delay', `${i * 100}ms`);
      const imgSrc = cardImageUrl(card);
      const imgRev = card.reversed ? ' card__img--rev' : '';
      slot.innerHTML = `
        <div class="slot__label">${pos.label}</div>
        <button type="button" class="card" data-index="${i}" aria-label="查看 ${pos.label}">
          <div class="card__inner">
            <div class="card__face card__face--back" style="background-image:url('${TAROT_BACK_IMAGE}')"></div>
            <div class="card__face card__face--front">
              <div class="card__shine" aria-hidden="true"></div>
              <div class="card__img-wrap">
                <img class="card__img${imgRev}" src="${imgSrc}" alt="" loading="lazy" decoding="async" />
              </div>
              <div class="card__cap">
                <span class="card__name">${card.name}</span>
                <span class="card__ori">${card.reversed ? '逆位' : '正位'}</span>
              </div>
            </div>
          </div>
        </button>
      `;
      els.board.appendChild(slot);
    });

    const gen = ++flipGeneration;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      if (gen !== flipGeneration) return;
      const inners = els.board.querySelectorAll('.card__inner');
      if (reduceMotion) {
        inners.forEach((inner) => inner.classList.add('is-flipped'));
        return;
      }
      inners.forEach((inner, idx) => {
        window.setTimeout(() => {
          if (gen !== flipGeneration) return;
          inner.classList.add('is-flipped');
        }, 120 + idx * 140);
      });
    });

    els.board.querySelectorAll('.card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.index);
        const card = cards[i];
        const pos = spread.positions[i];
        const mImg = card.reversed ? ' modal__card-img--rev' : '';
        openModal(
          `${pos.label} — ${cardLabel(card)}`,
          `<div class="modal__card">
             <img class="modal__card-img${mImg}" src="${cardImageUrl(card)}" alt="" loading="lazy" decoding="async" />
           </div>
           <p class="modal__en">${card.en}</p>
           <p class="modal__meaning">${meaning(card)}</p>`
        );
      });
    });
  }

  function draw() {
    const spread = currentSpread();
    const n = spread.positions.length;
    const allow = els.reversedToggle.checked;
    const cards = drawDeck(n, allow);
    renderBoard(cards, spread);
  }

  els.spreadSelect.addEventListener('change', updateSpreadDesc);
  els.drawBtn.addEventListener('click', draw);
  els.modalClose.addEventListener('click', closeModal);
  els.modal.addEventListener('click', (e) => {
    if (e.target === els.modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.modal.hidden) closeModal();
  });

  renderSpreadOptions();
  updateSpreadDesc();
  draw();
})();
