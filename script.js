const photos=[
['sp','sp-group.jpeg','Friends and fellow students in São Paulo'],
['sp','sp-market.jpeg','Street market in São Paulo'],
['sp','sp-skyline.jpeg','São Paulo skyline'],
['sp','sp-selfie.jpeg','Memories with friends'],
['sp','sp-houses.jpeg','Hillside homes in São Paulo'],
['sp','sp-streets.jpeg','Neighborhood streets'],
['sp','sp-workspace.jpeg','Collaborative learning space'],
['sp','sp-cultural.jpeg','Cultural exchange in São Paulo'],
['sp','sp-mural-group.jpeg','Community visit and mural'],
['sp','sp-perus.jpeg','Perus district, São Paulo'],
['rio','rio-cristo.jpeg','Christ the Redeemer'],
['rio','rio-capoeira.jpeg','Capoeira workshop'],
['rio','rio-banner.jpeg','UF study abroad group in Rio'],
['rio','rio-selfie.jpeg','Friends in Rio'],
['rio','rio-sunset.webp','Sunset on the beach'],
['rio','rio-coconut.jpeg','Exploring Rio'],
['rio','rio-selaron.jpeg','Escadaria Selarón'],
['rio','rio-library.jpeg','Exploring Rio’s cultural spaces'],
['rio','rio-portrait.jpeg','Overlooking Rio de Janeiro']
];if(document.querySelector('#gallery-grid')){let current=photos,selected=0;const grid=document.querySelector('#gallery-grid'),dialog=document.querySelector('#lightbox');function render(filter){current=photos.filter(p=>filter==='all'||p[0]===filter);grid.replaceChildren(...current.map(([city,file,caption],i)=>{const b=document.createElement('button');b.className='gallery-item';b.setAttribute('aria-label','Expand '+caption);const img=document.createElement('img');img.src='assets/'+file;img.alt=caption;img.loading='lazy';const label=document.createElement('span');label.textContent=caption;b.append(img,label);b.addEventListener('click',()=>{selected=i;update();dialog.showModal();});return b;}))}function update(){const [city,file,caption]=current[selected];dialog.querySelector('img').src='assets/'+file;dialog.querySelector('img').alt=caption;dialog.querySelector('figcaption').textContent=caption+' · '+(selected+1)+' of '+current.length;}function step(n){selected=(selected+n+current.length)%current.length;update()}document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(b.dataset.filter)}));dialog.querySelector('.close').onclick=()=>dialog.close();dialog.querySelector('.prev').onclick=()=>step(-1);dialog.querySelector('.next').onclick=()=>step(1);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});render('all');}
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
