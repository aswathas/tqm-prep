(() => {
  const data = window.TQM_DATA;
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const inline = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

  /** Minimal markdown, same rules as the PDF builder: ## and ### headings, numbered lists, **bold**. */
  function markdown(source) {
    const out = [];
    let list = false;
    const closeList = () => {
      if (list) out.push('</ol>');
      list = false;
    };
    for (const raw of source.split('\n')) {
      const line = raw.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (line.startsWith('### ')) {
        closeList();
        out.push(`<h4>${inline(line.slice(4))}</h4>`);
      } else if (line.startsWith('## ')) {
        closeList();
        out.push(`<h2>${inline(line.slice(3))}</h2>`);
      } else if (/^\d+[.)]\s/.test(line)) {
        if (!list) out.push('<ol>');
        list = true;
        out.push(`<li>${inline(line.replace(/^\d+[.)]\s/, ''))}</li>`);
      } else if (line.startsWith('- ')) {
        closeList();
        out.push(`<p>${inline(line.slice(2))}</p>`);
      } else {
        closeList();
        const labelled = line.match(/^\*\*(.+?):?\*\*\s*(.*)$/);
        if (labelled) {
          const name = labelled[1].toLowerCase();
          const kind = name.includes('worked') ? ' worked' : '';
          out.push(`<p class="field${kind}"><span class="label">${inline(labelled[1])}</span>${inline(labelled[2])}</p>`);
        } else out.push(`<p>${inline(line)}</p>`);
      }
    }
    closeList();
    return out.join('\n');
  }

  /* ---------- tabs ---------- */
  const tabs = [...document.querySelectorAll('.tabs button')];
  function showTab(name) {
    for (const button of tabs) button.classList.toggle('on', button.dataset.tab === name);
    for (const section of document.querySelectorAll('.tab')) section.classList.toggle('on', section.id === name);
    window.scrollTo({ top: 0 });
    history.replaceState(null, '', `#${name}`);
  }
  for (const button of tabs) button.addEventListener('click', () => showTab(button.dataset.tab));
  const wanted = location.hash.slice(1);
  if (tabs.some((button) => button.dataset.tab === wanted)) showTab(wanted);

  /* ---------- two-hour clock ---------- */
  const TOTAL = 2 * 60 * 60;
  const clock = $('#clock');
  let remaining = Number(localStorage.getItem('tqm.remaining') ?? TOTAL);
  let timer = null;
  const paint = () => {
    const h = Math.floor(remaining / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = remaining % 60;
    clock.textContent = `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    clock.classList.toggle('low', remaining < 15 * 60);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
    $('#clock-toggle').textContent = 'Start';
  };
  $('#clock-toggle').addEventListener('click', () => {
    if (timer) return stop();
    $('#clock-toggle').textContent = 'Pause';
    timer = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      localStorage.setItem('tqm.remaining', String(remaining));
      paint();
      if (remaining === 0) stop();
    }, 1000);
  });
  $('#clock-reset').addEventListener('click', () => {
    stop();
    remaining = TOTAL;
    localStorage.setItem('tqm.remaining', String(TOTAL));
    paint();
  });
  paint();

  /* ---------- plan and shortlist ---------- */
  $('#crash').innerHTML = markdown(data.crash);
  $('#shortlist-md').innerHTML = markdown(data.shortlist);

  /* ---------- topics ---------- */
  const units = [...new Set(data.topics.map((topic) => topic.unit))];
  const filter = $('#topic-filter');
  let activeUnit = 'all';
  const drawTopics = () => {
    const list = $('#topics-list');
    list.innerHTML = '';
    for (const topic of data.topics) {
      if (activeUnit !== 'all' && topic.unit !== activeUnit) continue;
      const article = document.createElement('article');
      article.className = 'topic';
      article.innerHTML = `
        <span class="unit-tag">Unit ${topic.unit} · ${topic.minutes} min</span>
        <h3>${esc(topic.name)}</h3>
        ${topic.principles.length ? `<ol>${topic.principles.map((line) => `<li>${esc(line)}</li>`).join('')}</ol>` : ''}
        ${topic.analogy ? `<p class="field"><span class="label">Remember it this way</span>${esc(topic.analogy)}</p>` : ''}
        ${topic.svg}
        ${topic.example ? `<p class="field worked"><span class="label">Worked example</span>${esc(topic.example)}</p>` : ''}
        ${topic.why ? `<p class="field"><span class="label">How it is examined</span>${esc(topic.why)}</p>` : ''}
        ${topic.questions.map((q) => `<p class="q"><b>${esc(q.paper)} · Part ${esc(q.part)} Q${q.number} · ${q.marks} marks.</b> ${esc(q.question)}</p>`).join('')}
        <p class="recall"><b>Say it back.</b> Close the page and explain ${esc(topic.name)} in three sentences: what it is, how it works, and one number from the example.</p>`;
      list.appendChild(article);
    }
  };
  const chips = [{ label: 'All units', value: 'all' }, ...units.map((unit) => ({ label: `Unit ${unit}`, value: unit }))];
  for (const chip of chips) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = chip.label;
    button.classList.toggle('on', chip.value === activeUnit);
    button.addEventListener('click', () => {
      activeUnit = chip.value;
      for (const other of filter.children) other.classList.toggle('on', other === button);
      drawTopics();
    });
    filter.appendChild(button);
  }
  drawTopics();

  /* ---------- formulas ---------- */
  $('#formulas-list').innerHTML = data.formulas
    .map((item) => `<div class="card"><div class="k">${esc(item.name)}</div><div class="f">${esc(item.formula)}</div><p class="n">${esc(item.note)}</p></div>`)
    .join('');

  /* ---------- quiz ---------- */
  const LETTER = (index) => String.fromCharCode(65 + index);
  const quizState = JSON.parse(localStorage.getItem('tqm.quiz') ?? '{}');
  const score = $('#quiz-score');
  const isRight = (mcq, chosen) => chosen === mcq.official || mcq.keyError;
  const paintScore = () => {
    const tried = Object.keys(quizState).length;
    const right = data.mcqs.filter((mcq) => `${mcq.paper}-${mcq.number}` in quizState && isRight(mcq, quizState[`${mcq.paper}-${mcq.number}`])).length;
    score.textContent = `${right} right of ${tried} tried`;
  };
  const quizList = $('#quiz-list');
  for (const mcq of data.mcqs) {
    const key = `${mcq.paper}-${mcq.number}`;
    const card = document.createElement('div');
    card.className = 'mcq';
    card.innerHTML = `
      <div class="tag">${esc(mcq.paper)} Q${mcq.number} · ${esc(mcq.topic)}${mcq.keyError ? '<span class="flag">paper key wrong</span>' : ''}</div>
      <div class="stem">${esc(mcq.question)}</div>
      <ul class="opts">${mcq.options.map((option, i) => `<li><button type="button" data-i="${i}">${LETTER(i)}. ${esc(option)}</button></li>`).join('')}</ul>
      <p class="why">${mcq.keyError ? `<b>The paper printed ${LETTER(mcq.official)}, which is wrong.</b> ` : `<b>Answer: ${LETTER(mcq.official)}. ${esc(mcq.options[mcq.official])}.</b> `}${esc(mcq.why)}</p>`;
    const buttons = [...card.querySelectorAll('button')];
    const settle = (chosen) => {
      card.classList.add('done');
      for (const button of buttons) {
        button.disabled = true;
        const index = Number(button.dataset.i);
        if (index === mcq.official && !mcq.keyError) button.classList.add('right');
        else if (index === chosen && index !== mcq.official) button.classList.add('wrong');
      }
      quizState[key] = chosen;
      localStorage.setItem('tqm.quiz', JSON.stringify(quizState));
      paintScore();
    };
    for (const button of buttons) button.addEventListener('click', () => settle(Number(button.dataset.i)));
    if (key in quizState) settle(quizState[key]);
    quizList.appendChild(card);
  }
  $('#quiz-reset').addEventListener('click', () => {
    for (const key of Object.keys(quizState)) delete quizState[key];
    localStorage.removeItem('tqm.quiz');
    location.reload();
  });
  paintScore();

  /* ---------- PDFs ---------- */
  const RAW = 'https://raw.githubusercontent.com/aswathas/tqm-prep/main/pdf/';
  const pdfs = [
    ['10-question shortlist, full answers', '21MEO104T-10-Question-Shortlist-Answers.pdf', '29 pages'],
    ['Two-hour crash plan', '21MEO104T-2-Hour-Crash-Plan.pdf', '10 pages'],
    ['Learn the exam topics', '21MEO104T-Learn-The-Exam-Topics.pdf', '17 pages'],
    ['All 60 Part A MCQs', '21MEO104T-Learn-All-60-MCQs.pdf', '22 pages'],
    ['Full exam answers with stories', '21MEO104T-Full-Exam-Answers-With-Stories.pdf', '56 pages'],
    ['Most probable questions, ranked', '21MEO104T-Most-Probable-Questions-With-Answers.pdf', '41 pages'],
    ['PYQ questions with teaching', '21MEO104T-PYQ-Questions-With-Teaching-And-Answers.pdf', '31 pages'],
    ['PYQ long questions only', '21MEO104T-PYQ-Long-Questions-Unit-Wise.pdf', '3 pages'],
    ['One-day book with the past papers', '21MEO104T-TQM-Reliability-One-Day-Book-PYQ.pdf', '165 pages'],
  ];
  $('#pdf-list').innerHTML = pdfs
    .map(([name, file, pages]) => `<div class="card"><div class="k">${esc(name)}</div><p class="n">${esc(pages)}</p><p class="n"><a href="${RAW}${file}">Open PDF</a></p></div>`)
    .join('');
})();
