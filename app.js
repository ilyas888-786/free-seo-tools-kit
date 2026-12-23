const $=id=>document.getElementById(id);
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function analyze(){const t=$('txt').value;const words=t.trim()?t.trim().split(/\s+/):[];const sents=t.split(/[.!?]+/).filter(x=>x.trim()).length;
 const chars=t.length;const mins=Math.max(1,Math.round(words.length/200));
 $('stats').innerHTML=[['Words',words.length],['Characters',chars],['Sentences',sents],['Reading time',mins+' min']].map(x=>`<div class="item"><div class="kpi">${x[1]}</div>${x[0]}</div>`).join('');
 const stop=new Set('the a an and or of to in is are for on with as by at from this that it be you your we our'.split(' '));
 const freq={};words.forEach(w=>{const k=w.toLowerCase().replace(/[^a-z0-9]/g,'');if(k.length>2&&!stop.has(k))freq[k]=(freq[k]||0)+1;});
 const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
 $('kw').innerHTML=top.length?'<table><tr><th>Keyword</th><th>Count</th><th>Density</th></tr>'+top.map(([k,v])=>`<tr><td>${k}</td><td>${v}</td><td>${(v/Math.max(1,words.length)*100).toFixed(1)}%</td></tr>`).join('')+'</table>':'<p>Paste text to see keyword density.</p>';}
function meta(){const t=$('mt').value,d=$('md').value;const ok=(n,a,b)=>n>=a&&n<=b?'✅ ideal':(n<a?'⚠ too short':'⚠ too long');
 $('meta').innerHTML=`<p>Title: ${t.length} chars — ${ok(t.length,50,60)}<br>Description: ${d.length} chars — ${ok(d.length,150,160)}</p><div class="item"><b style="color:#8ab4f8">${t||'Your title preview'}</b><br><span style="color:#7ee2a8">example.com</span><br>${d||'Your description preview will appear here.'}</div>`;}
$('txt').addEventListener('input',analyze);$('mt').addEventListener('input',meta);$('md').addEventListener('input',meta);
$('slugIn').addEventListener('input',e=>$('slugOut').textContent=slug(e.target.value)||'your-slug-here');analyze();meta();
