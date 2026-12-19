const menu = document.querySelector('header button');
const expanded = () => menu.getAttribute('aria-expanded') === 'true';
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.onclick = () => setMenu(!expanded());
document.addEventListener('click',e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && expanded()) {
    setMenu(false);
    menu.focus();
  }
});
function render(){
  const pages = [...document.querySelectorAll('main section')];
  const current = pages.find(page=>page.id===location.hash.slice(1)) || pages[0];
  pages.forEach(page=>page.hidden=page!==current);
  document.querySelectorAll('nav a').forEach(link=>{
    if(link.hash==='#'+current.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  document.title = current.querySelector('h1').textContent + ' | Biomedical Engineering';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
