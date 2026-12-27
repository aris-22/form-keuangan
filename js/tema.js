/* tema dipasang sebelum halaman tampil supaya tidak berkedip */
(()=>{let t='auto';try{t=localStorage.getItem('fk_tema')||t}catch(e){}document.documentElement.dataset.theme=t==='auto'?matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light':t})();
