function toggleNav(){ const nav=document.getElementById('nav'); nav.classList.toggle('open'); }

function filterProjects(tag){
  const chips = document.querySelectorAll('.chip');
  chips.forEach(c => c.classList.remove('active'));
  document.querySelector(`.chip[data-filter="${tag}"]`)?.classList.add('active');
  const cards = document.querySelectorAll('#project-grid .project');
  cards.forEach(card => {
    if(tag === 'all') { card.style.display = 'flex'; return; }
    const tags = (card.getAttribute('data-tags') || '').split(' ');
    card.style.display = tags.includes(tag) ? 'flex' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
});


