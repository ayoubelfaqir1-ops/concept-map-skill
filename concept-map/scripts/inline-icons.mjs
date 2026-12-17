// Copies into the map the colour icons it uses, so the page shows them offline.
// Install the icon sets once (any folder):
//   npm i --prefix /tmp/iconsets @iconify-json/fluent-color @iconify-json/streamline-color @iconify-json/devicon @iconify-json/flat-color-icons
// Then run on the built map (the file must still contain the /*ICONS*/ marker):
//   node inline-icons.mjs map.html /tmp/iconsets/node_modules/@iconify-json
// Icon names in CONTENT: i:"globe" (looked up in Fluent and Streamline, so the style picker keeps colour icons),
// or with a prefix: "fluent:", "stream:", "dev:" (logos: spring, postgresql, docker…), "flat:".
// A name not found falls back to Lucide (line icons) in the page.
import fs from 'fs';import path from 'path';
const [,,file,dir]=process.argv;
if(!file||!dir){console.error('usage: node inline-icons.mjs map.html <@iconify-json dir>');process.exit(1)}
const SETS={fluent:'fluent-color',flat:'flat-color-icons',stream:'streamline-color',dev:'devicon'};
const cache={};
function set(p){if(!(p in cache)){const d=fs.readdirSync(dir).find(x=>x===SETS[p]||x.startsWith('iconify-json-'+SETS[p]+'-')||x==='iconify-json-'+SETS[p]);const f=d&&[path.join(dir,d,'icons.json'),path.join(dir,d,'package','icons.json')].find(x=>fs.existsSync(x));cache[p]=f?JSON.parse(fs.readFileSync(f,'utf8')):null;if(!f)console.error('icon set missing:',SETS[p])}return cache[p]}
function find(p,name){const j=set(p);if(!j)return null;
 for(const n of[...(p==='stream'?[name+'-flat']:[]),name,name+'-24',name+'-28',name+'-32',name+'-20',name+'-48',name+'-16',name+'-flat',name+'-original',name+'-plain']){
  let ic=j.icons[n];const al=j.aliases&&j.aliases[n];if(!ic&&al)ic=j.icons[al.parent];
  if(ic)return{w:ic.width||j.width||16,h:ic.height||j.height||16,b:ic.body}}return null}
let html=fs.readFileSync(file,'utf8');
if(!html.includes('/*ICONS*/')){console.error('no /*ICONS*/ marker in',file);process.exit(1)}
const out={};let miss=[];
for(const m of html.matchAll(/\bi\s*:\s*"([^"]+)"/g)){const name=m[1];
 if(name.includes(':')){const [p,n]=name.split(':');const r=SETS[p]&&find(p,n);if(r)out[name]=r;else miss.push(name)}
 else{let any=false;for(const p of['fluent','stream']){const r=find(p,name);if(r){out[p+':'+name]=r;any=true}}if(!any)miss.push(name+' (Lucide)')}}
// make SVG gradient ids unique per icon so two icons never share an id
let k=0;for(const key in out){const ids=[...out[key].b.matchAll(/id="([^"]+)"/g)].map(x=>x[1]);let b=out[key].b;for(const id of ids){const nid=id+'_'+(k++);b=b.split('id="'+id+'"').join('id="'+nid+'"').split('url(#'+id+')').join('url(#'+nid+')')}out[key].b=b}
html=html.replace('window.ICONS={};/*ICONS*/','window.ICONS='+JSON.stringify(out)+';');
fs.writeFileSync(file,html);
console.log('icons inlined:',Object.keys(out).length,miss.length?'| not found: '+[...new Set(miss)].join(', '):'');
