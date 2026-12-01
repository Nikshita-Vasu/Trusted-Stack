(() => {
  'use strict';

  /* ---------- Team data ---------- */
  // group: "editors" | "writers" | "contributors"
  // Put exported photos in /assets and set `photo` to the file name.
  const TEAM = [
    { name: 'Katie Doyle', role: 'VP of Content', photo: 'katie-doyle.jpg', group: 'editors',
      bio: 'Katie is an award-winning journalist who has led the editorial teams at Bankrate, HerMoney, Interest, Bargaineering and Bankaholic. She has covered, assigned and edited personal finance and related content at national web publications and newspapers for more than a decade.' },
    { name: 'Mike Cetera', role: 'Mortgages and Loans Assigning Editor', photo: 'mike-cetera.jpg', group: 'editors',
      bio: 'Mike has written and edited articles about mortgages, banking and credit cards for a decade. Prior to joining Forbes Advisor, his work appeared on Bankrate, CreditCards.com and The Points Guy. Mike has also offered his personal finance expertise in numerous television, radio and print interviews.' },
    { name: 'Natalie Campisi', role: 'Senior Mortgage and Housing Reporter', photo: 'natalie-campisi.jpg', group: 'writers',
      bio: 'Natalie was previously senior mortgage reporter and analyst for Bankrate. She’s also covered unemployment on Capitol Hill and was a reporter at the Tampa Tribune. Her work has appeared in publications such as CNBC, The Chicago Tribune, and MSN' },
    { name: 'Brianna McGurran', role: 'Loans Reporter', photo: 'brianna-mcgurran.jpg', group: 'writers',
      bio: 'Brianna was previously a staff writer and spokesperson at NerdWallet, where she wrote "Ask Brianna," a financial advice column syndicated by the Associated Press. She has lent her expertise in articles and on-air interviews to news outlets including The New York Times, ABC World News Tonight and The Today Show.' },
    { name: 'Korrena Bailie', role: 'Consumer Finance Assigning Editor', photo: 'korrena-bailie.jpg', group: 'editors',
      bio: 'Korrena Bailie has been a personal finance writer and editor for nearly a decade, with a focus on credit cards, credit and product reviews. She previously worked at Wirecutter, Credit Karma and Bankrate Insurance and has been featured in The New York Times. She has a B.A. in English Literature and a master\'s degree in Creative Writing from Queen\'s University, Belfast.' },
    { name: 'Kelly Anne Smith', role: 'Senior Personal Finance Reporter', photo: 'kelly-anne-smith.jpg', group: 'writers',
      bio: 'Kelly Anne has previously covered personal finance at national web publications including Bankrate and The Penny Hoarder. She’s been featured as a personal finance expert by CNBC, Yahoo! Finance, CBS News Radio among others. Kelly Anne is also the voice of Forbes Advisor’s Weekly Newsletter.' },
    { name: 'Brett Holzhauer', role: 'Personal Finance Reporter', photo: 'brett-holzhauer.jpg', group: 'writers',
      bio: 'Brett Holzhauer is a graduate of the Walter Cronkite School of Journalism at Arizona State University. He writes about breaking news, industry trends, investing, retirement and personal finance. He has been featured in publications such as The Points Guy, The Money Manual, Recruiter, Travel Pulse, LendingTree and Marketwatch.' },
    { name: 'Ben Curry', role: 'Investing and Retirement Assigning Editor', photo: 'ben-curry.jpg', group: 'editors',
      bio: 'Ben has two decades of business and finance journalism experience. This has included curating news headlines for buy-side equity, forex and fixed income traders; covering equity market news for Investopedia; and editing personal finance content for Bankrate and LendingTree.' },
    { name: 'John Schmidt', role: 'Investing and Retirement Assistant Assigning Editor', photo: 'john-schmidt.jpg', group: 'editors',
      bio: 'Before joining Forbes Advisor, John was a senior writer at Acorns and editor at market research group Corporate Insight. His work has appeared in CNBC + Acorns’s Grow, MarketWatch and The Financial Diet.' },
    { name: 'Taylor Tepper', role: 'Investing and Retirement Reporter', photo: 'taylor-tepper.jpg', group: 'writers',
      bio: 'Taylor is an award winning journalist who has covered a range of personal finance topics in the New York Times, Newsweek, Fortune and Money magazine, Bloomberg, NPR, Wirecutter, and Bankrate. He has offered his expertise on numerous topics on national television and radio broadcasts, as well as for print and digital outlets. He\'s currently earning his CFP designation at the University of Texas.' }
  ];

  // Extra members revealed by the "More" button (add yours here).
  const MORE_MEMBERS = [];

  const PALETTE = ['#4759b2', '#2248d0', '#6070BF', '#3a5cb0', '#4657a1'];
  const initials = (n) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  /* ---------- Render team ---------- */
  const list = document.getElementById('team-list');
  const tabs = document.querySelectorAll('.tab');
  const moreBtn = document.getElementById('more-btn');
  let activeGroup = 'all';   // "Editors" tab shows the full list, as in the design
  let extra = [];

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function memberHTML(m, i) {
    return `
      <article class="member">
        <img class="photo" src="assets/${esc(m.photo)}" alt="${esc(m.name)}" width="180" height="205"
             data-initials="${initials(m.name)}" data-color="${PALETTE[i % PALETTE.length]}" loading="lazy">
        <div>
          <h4>${esc(m.name)}</h4>
          <p class="role">${esc(m.role)}</p>
          <p class="bio">${esc(m.bio)}</p>
        </div>
      </article>`;
  }

  function render() {
    const all = [...TEAM, ...extra];
    const items = activeGroup === 'all' ? all : all.filter((m) => m.group === activeGroup);
    list.innerHTML = items.length
      ? items.map(memberHTML).join('')
      : '<p class="empty">No one is listed here yet.</p>';
    attachFallbacks();
  }

  // Replace missing photos with a coloured initials tile
  function attachFallbacks() {
    list.querySelectorAll('img.photo').forEach((img) => {
      img.addEventListener('error', () => {
        const ph = document.createElement('div');
        ph.className = 'photo ph';
        ph.style.background = img.dataset.color;
        ph.textContent = img.dataset.initials;
        ph.setAttribute('role', 'img');
        ph.setAttribute('aria-label', img.alt);
        img.replaceWith(ph);
      }, { once: true });
      if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeGroup = tab.dataset.group === 'editors' ? 'all' : tab.dataset.group;
      render();
    });
  });

  moreBtn.addEventListener('click', () => {
    if (MORE_MEMBERS.length) {
      extra = extra.concat(MORE_MEMBERS.splice(0, 3));
      render();
    }
    if (!MORE_MEMBERS.length) {
      moreBtn.disabled = true;
      moreBtn.textContent = 'No more members';
    }
  });

  render();

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- TOC: highlight the section in view ---------- */
  const tocLinks = [...document.querySelectorAll('.toc-link')];
  const sections = tocLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          tocLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
