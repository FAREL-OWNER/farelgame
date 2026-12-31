const modal=document.getElementById('modal'), title=document.getElementById('modalTitle'), body=document.getElementById('modalBody');
function openTool(name){
 title.textContent=name;
 if(name==='Catatan cepat') body.innerHTML='<textarea class="field" id="noteText" rows="4" placeholder="Tulis catatan..."></textarea><button class="action" id="saveNote">Simpan catatan</button><p id="noteStatus" class="hint"></p>';
 else if(name==='Generator warna') body.innerHTML='<div id="swatch" style="height:90px;border:2px solid #111;border-radius:12px;background:#f7e900"></div><p id="hex" style="font-weight:900">#F7E900</p><button class="action" id="makeColor">Buat warna</button>';
 else if(name==='Pemeriksa teks') body.innerHTML='<textarea class="field" id="textCheck" rows="4" placeholder="Tempel atau ketik teks..."></textarea><p id="textStats">0 karakter · 0 kata</p>';
 else body.innerHTML='<p>Fitur ini adalah bagian dari antarmuka demo lokal.</p>';
 modal.classList.add('show');
 document.getElementById('saveNote')?.addEventListener('click',()=>{document.getElementById('noteStatus').textContent='Catatan tersimpan sementara selama halaman terbuka.'});
 document.getElementById('makeColor')?.addEventListener('click',()=>{const c='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0').toUpperCase();document.getElementById('swatch').style.background=c;document.getElementById('hex').textContent=c});
 document.getElementById('textCheck')?.addEventListener('input',e=>{const s=e.target.value;document.getElementById('textStats').textContent=`${s.length} karakter · ${s.trim()?s.trim().split(/\\s+/).length:0} kata`});
}
document.getElementById('closeModal').onclick=()=>modal.classList.remove('show');
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>openTool(b.dataset.tool)));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===b.dataset.view));const labels={tools:'Tools Center',projects:'Projects',activity:'Activity',settings:'Settings',home:'Home'};if(b.dataset.view!=='home')openTool(labels[b.dataset.view]||'Menu');}));
document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('dark');
document.getElementById('menuBtn').onclick=()=>openTool('Menu navigasi');
