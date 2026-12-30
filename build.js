// GizlilikPolitikasi.md dosyasından index.html üretir: node build.js <md yolu>
const fs=require('fs');const md=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n');
const [,tr,en]=md.split(/^## (?:Türkçe|English)$/m);if(!en)throw new Error('sections');
if(/\[[A-ZÇĞİÖŞÜ -]+\]/.test(tr+en))throw new Error('placeholder left');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const link=s=>esc(s).replace(/https:\/\/[^\s]+/g,u=>`<a href="${u}">${u}</a>`).replace(/[\w.]+@[\w.]+\w/g,m=>`<a href="mailto:${m}">${m}</a>`);
const html=t=>t.trim().split(/\n\n+/).map(p=>{let m;
 if(m=p.match(/^\*\*(Yürürlük tarihi|Effective date):\*\* (.*)$/))return `<p class="date">${m[1]}: ${esc(m[2])}</p>`;
 if(m=p.match(/^\*\*(.+?)[.:]\*\* ([\s\S]*)$/))return `<h3>${esc(m[1])}</h3>\n<p>${link(m[2])}</p>`;
 return `<p>${link(p)}</p>`}).join('\n');
fs.writeFileSync('index.html',`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Barrel Baron – Gizlilik Politikası / Privacy Policy</title>
<meta name="description" content="Barrel Baron mobil oyununun gizlilik politikası. Privacy policy of the mobile game Barrel Baron.">
<style>
body{margin:0;background:#ffd23c;color:#241a2c;font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:720px;margin:32px auto;padding:0 16px}
section{background:#fff6df;border:4px solid #241a2c;box-shadow:7px 7px 0 #241a2c;padding:12px 26px 26px;margin-bottom:36px}
h1{font-size:34px;line-height:1.15;margin:0 0 8px}
h2{display:inline-block;background:#12938a;color:#fff;border:4px solid #241a2c;padding:4px 16px;margin:-32px 0 8px -8px;font-size:24px;line-height:1.3}
h3{margin:24px 0 4px;font-size:19px}p{margin:0 0 10px}
.date{color:#5d5266}a{color:#0b5f8a;overflow-wrap:anywhere}nav{margin-bottom:44px}
@media(max-width:480px){section{padding:12px 16px 20px}h1{font-size:28px}h2{font-size:20px}}
</style>
</head>
<body>
<main>
<h1>Barrel Baron</h1>
<nav><a href="#tr">Türkçe</a> · <a href="#en" lang="en">English</a></nav>
<section id="tr"><h2>Gizlilik Politikası</h2>
${html(tr)}
</section>
<section id="en" lang="en"><h2>Privacy Policy</h2>
${html(en)}
</section>
</main>
</body>
</html>
`);
