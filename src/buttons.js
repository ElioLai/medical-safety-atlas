const icons={menu:'M4 6h16M4 12h16M4 18h16',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',play:'M7 4v16l13-8Z',pause:'M8 5v14M16 5v14',view:'M3 6h18v12H3ZM3 11h18',close:'M6 6l12 12M6 18 18 6'}
function btn(action,title,cls='',icon=''){
return `<button data-a="${action}" class="${cls}" aria-label="${t(title).replaceAll('<i></i>','')}">${icon?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon]}"/></svg>`:''}${t(title)}</button>`}
const group=(key,items,value)=>'<div class="group">'+items.map((s,i)=>btn(key+i,s,value===i?'on':'')).join('')+'</div>'

