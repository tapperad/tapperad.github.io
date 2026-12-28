// Tabs: each tab has its own address, e.g. /#pubs
const groups = [...document.querySelectorAll('.tabbed')].map(section => {
  const list = section.querySelector('.tabs');
  const tabs = [...list.querySelectorAll('a')];
  const panels = tabs.map(tab => document.querySelector(tab.hash));

  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.id = 'tab-' + panels[i].id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
  });

  const select = index => tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', i === index);
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
  const choose = index => {
    select(index);
    // Some embedded previews do not allow the address to change; the tab still opens.
    try { history.pushState(null, '', tabs[index].hash); } catch {}
    if (section.getBoundingClientRect().top < 0) section.scrollIntoView();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      choose(i);
    });
    tab.addEventListener('keydown', event => {
      const last = tabs.length - 1;
      const next = {
        ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: last,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = (next + tabs.length) % tabs.length;
      choose(target);
      tabs[target].focus({ preventScroll: true });
    });
  });

  select(0);
  return { section, panels, select };
});

function openFromAddress() {
  const id = location.hash.slice(1);
  for (const { section, panels, select } of groups) {
    const index = panels.findIndex(panel => panel.id === id);
    if (index < 0) continue;
    select(index);
    section.scrollIntoView();
  }
}
addEventListener('hashchange', openFromAddress);
openFromAddress();

// Publications search
const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const box = document.querySelector('.pubs-search');
const input = document.querySelector('#pubs-filter');
const status = document.querySelector('#pubs-status');
const lists = [...document.querySelectorAll('.pubs')].map(details => ({
  details,
  open: details.open,
  years: [...details.querySelectorAll('.year')].map(year => ({
    year,
    items: [...year.querySelectorAll('li')].map(item => ({
      item, text: fold(year.querySelector('h4').textContent + ' ' + item.textContent.replace(/\s+/g, ' ')),
    })),
  })),
}));

function search() {
  const words = fold(input.value).split(/\s+/).filter(Boolean);
  let found = 0;
  box.parentElement.classList.toggle('searching', words.length > 0);
  for (const list of lists) {
    let inList = 0;
    for (const { year, items } of list.years) {
      let inYear = 0;
      for (const { item, text } of items) {
        const match = words.every(word => text.includes(word));
        item.hidden = !match;
        inYear += match;
      }
      year.hidden = !inYear;
      inList += inYear;
    }
    list.details.hidden = !inList;
    list.details.open = words.length ? inList > 0 : list.open;
    found += inList;
  }
  status.textContent = !words.length ? ''
    : found ? `${found} matching ${found === 1 ? 'entry' : 'entries'}`
    : 'No matches. Try fewer words, or just a year.';
}
box.hidden = false;
input.addEventListener('input', search);
