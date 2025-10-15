// Optional JS: smooth-scroll for same-page anchors
(function(){
  const links = document.querySelectorAll('a[href^="#"]');
  for (const link of links){
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if(id && id.startsWith('#') && id.length > 1){
        e.preventDefault();
        const el = document.querySelector(id);
        if(el){
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', id);
        }
      }
    });
  }
})();