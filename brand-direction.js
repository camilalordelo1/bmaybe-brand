/* Approved Beauty Maybe identity. Earlier studies and saved work keep their own keys. */
(()=>{
 'use strict';
 const official={id:'ameixa-menta',name:'Ameixa + menta',a:'#64165D',b:'#C6F0E4',note:'Paleta aprovada pela fundadora para a Beauty Maybe, uma empresa beauty em expansão para se tornar uma perfumaria completa.'};
 const proposals=[official,
  {id:'ameixa-lima',name:'Ameixa + amarelo suave',a:'#71348C',b:'#ECEFA6',note:'Um encontro expressivo, com energia de descoberta. A inversão entre claro e escuro mantém a assinatura.'},
  {id:'framboesa-verde',name:'Framboesa + verde claro',a:'#A71B68',b:'#DDEEC3',note:'Vivo e próximo, com um contraste inesperado para caixas e materiais da marca.'},
  {id:'bordo-rosa',name:'Bordô + rosa claro',a:'#7B173D',b:'#F5BACD',note:'Uma presença mais intensa e afetiva, próxima das referências Gleam e Musa.'}
 ];
 const key='bmay_identity_v17',find=id=>proposals.find(p=>p.id===id);let saved={};
 try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
 let selected=find(saved.id)||official;
 const $=id=>document.getElementById(id),root=document.documentElement.style;
 if(!$('duoOptions'))return;
 const luminance=color=>{const values=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return values[0]*.2126+values[1]*.7152+values[2]*.0722;};
 const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
 const previousContrast=window.bmayContrast,previousPalette=window.bmayPalette;let mode='duo';
 window.bmayContrast=color=>{if(mode==='legacy'&&previousContrast)return previousContrast(color);if(color.toUpperCase()===selected.a)return selected.b;if(color.toUpperCase()===selected.b)return selected.a;return previousContrast?previousContrast(color):'#251B24';};
 window.bmayPalette=()=>mode==='legacy'&&previousPalette?previousPalette():[selected.a,selected.b,selected.b,selected.a,selected.a,selected.b];
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({id:selected.id}));}catch{$('duoStatus').textContent='Armazenamento indisponível. Anote os códigos das cores.';}};
 function render(){
  mode='duo';
  for(const [property,value] of Object.entries({'--duo-a':selected.a,'--duo-b':selected.b,'--pink':selected.a,'--blush':selected.b,'--cream':selected.b,'--ink':selected.a,'--accent':selected.a,'--extra':selected.b,'--on-primary':selected.b,'--on-accent':selected.b,'--theme-deep':selected.a,'--theme-tint':selected.b,'--bg':'#fdfcfa','--line':'#e7e1e7'}))root.setProperty(property,value);
  $('duoOptions').replaceChildren(...proposals.filter(proposal=>proposal.id!==official.id).map(proposal=>{
   const button=document.createElement('button');button.type='button';button.className='duo-option';button.dataset.duo=proposal.id;button.setAttribute('aria-pressed',String(proposal.id===selected.id));
   const swatch=document.createElement('span');swatch.className='duo-option-colors';swatch.setAttribute('aria-hidden','true');
   for(const color of [proposal.a,proposal.b]){const half=document.createElement('i');half.style.backgroundColor=color;swatch.append(half);}
   const label=document.createElement('b');label.textContent=proposal.name;const codes=document.createElement('small');codes.textContent=proposal.a+' / '+proposal.b;
   button.append(swatch,label,codes);button.addEventListener('click',()=>{selected=proposal;render();save();});return button;
  }));
  $('duoName').textContent=(selected.id===official.id?'Paleta oficial: ':'Experimento: ')+selected.name;
  $('duoStatus').textContent=selected.id===official.id?'Ameixa #64165D + menta #C6F0E4 · escolha definida pela fundadora.':'Estudo anterior em visualização. A identidade aprovada continua sendo ameixa + menta.';
  $('duoSwatches').replaceChildren(...[selected.a,selected.b].map((color,index)=>{const tile=document.createElement('div');tile.style.backgroundColor=color;tile.style.color=index===0?selected.b:selected.a;const title=document.createElement('b');title.textContent='Cor '+(index===0?'A':'B');const code=document.createElement('code');code.textContent=color;tile.append(title,code);return tile;}));
  $('duoContrast').textContent=selected.note+' Contraste entre as duas cores: '+ratio(selected.a,selected.b).toFixed(1).replace('.',',')+':1. As letras podem usar a cor oposta em textos de tamanho normal.';
  window.dispatchEvent(new Event('bmay-palette-change'));
 }
 $('duoFavorite').addEventListener('click',()=>{selected=official;render();save();});
 // Previous experiments still work; a study button returns to the two-color direction.
 document.querySelectorAll('.legacy-palettes [data-palette],#paletteNoir,#paletteReset,#paletteApprove').forEach(button=>button.addEventListener('click',()=>{mode='legacy';window.dispatchEvent(new Event('bmay-palette-change'));$('duoStatus').textContent='Visualizando um experimento anterior. Use Aplicar paleta oficial para voltar a ameixa + menta.';}));
 render();
})();
