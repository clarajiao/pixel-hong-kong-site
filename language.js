'use strict';
// The HTML contains the default Traditional Chinese and its English equivalents.
// Keep the same nodes (and focus) when switching, including the current map canvas.
function mapLanguage(onChange){
  const storageKey='pixel-hong-kong.language';
  const options=[...document.querySelectorAll('[data-language]')];
  const fields=[];
  for(const [key,attr] of [['en',''],['en-label','aria-label'],['en-placeholder','placeholder'],['en-title','title']]){
    for(const node of document.querySelectorAll('[data-'+key+']')){
      const zh=attr?node.getAttribute(attr):node.textContent,en=node.getAttribute('data-'+key);
      fields.push(english=>{
        if(attr)node.setAttribute(attr,english?en:zh);
        else node.textContent=english?en:zh;
      });
    }
  }
  function render(lang){
    document.documentElement.lang=lang;
    for(const field of fields)field(lang==='en');
    for(const b of options)b.setAttribute('aria-pressed',String(b.dataset.language===lang));
    for(const section of document.querySelectorAll('#info section[lang]'))section.hidden=section.lang!==lang;
  }
  let saved;
  try{saved=localStorage.getItem(storageKey)}catch{} // Storage may be blocked for local files.
  // An offline shortcut can pass a language and place together. Consume it
  // once, leaving the ordinary place hash intact for subsequent reloads.
  const shortcut=location.hash.startsWith('#en/');
  const requested=shortcut?'en':new URLSearchParams(location.search).get('lang');
  if(shortcut){
    history.replaceState(history.state,'','#'+location.hash.slice(4));
    try{localStorage.setItem(storageKey,'en')}catch{}
  }
  const initial=requested==='en'||requested==='zh-HK'?requested:saved;
  render(initial==='en'?'en':'zh-HK');
  for(const b of options)b.onclick=()=>{
    const lang=b.dataset.language;
    render(lang);
    try{localStorage.setItem(storageKey,lang)}catch{}
    // Keep shared language links consistent on web hosts, without a reload.
    if(location.protocol!=='file:'){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    onChange();
  };
  return {
    get english(){return document.documentElement.lang==='en'},
    count(total,filtered){
      if(!filtered)return this.english?'Suggested places':'推薦地點';
      if(this.english){
        if(total>30)return 'Showing 30 of '+total.toLocaleString('en-HK')+' places';
        return total===1?'1 place':total+' places';
      }
      return total>30?'首 30 個結果 · 共 '+total+' 個地點':total+' 個地點';
    }
  };
}
