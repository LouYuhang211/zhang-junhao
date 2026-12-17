'use strict';

const paths = {
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  book: '<path d="M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  edit: '<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M10 14l1-4 8-8 3 3-8 8-4 1ZM17 4l3 3"/>',
  arrow: '<path d="M3.5 12h17M14 5.5l6.5 6.5L14 18.5"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  shuffle: '<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.2 5-3.5m4-5C15.5 7.3 17 6 19 6h2m-3-3 3 3-3 3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4"/>',
  moon: '<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  mark: '<path d="M7 3h10a2 2 0 0 1 2 2v16l-7-5-7 5V5a2 2 0 0 1 2-2Z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  link: '<path d="M7 17 20 4M9 4h11v11"/>',
  forward: '<path d="m9 5 7 7-7 7"/>',
  retry: '<path d="M4 10a8.2 8.2 0 1 1 1.4 7M4 4v6h6"/>'
};
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = key => `<svg aria-hidden="true" class="ico" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
$$('[data-i]').forEach(el => el.innerHTML = icon(el.dataset.i));
const pad = n => String(n).padStart(2,'0');
const byChapter = i => points.filter(p => p.chapter === i);
const linkTo = p => `#chapter/${p.chapter+1}/${p.id+1}`;
const page = $('#page');
const storageKey = 'zjh-omfs-review-v1';
const state = {saved:[],done:[],errors:[],last:null,view:'grid'};
let quiz = null;
let noticeTimer;
let activeRoute;
function storageWarning(){
  $('#privacy').textContent = '当前浏览器无法保存记录，刷新后本次更改可能丢失。';
}
function readState(){
 try {
  const prev = JSON.parse(localStorage.getItem(storageKey));
  if(prev){
    for (const k of ['saved','done','errors']) {
      if(Array.isArray(prev[k])) state[k] = [...new Set(prev[k].filter(id=>Number.isInteger(id) && points[id]))];
    }
    if(Number.isInteger(prev.last) && points[prev.last]) state.last = prev.last;
    state.view=prev.view==='list'?'list':'grid';
  }
 } catch { storageWarning(); }
}
readState();
window.addEventListener('storage',event=>{
  if(event.key!==storageKey)return;
  readState();
  if(activeRoute==='home'||activeRoute==='chapters')renderIndex();
  if(activeRoute==='errors'||activeRoute==='saved')renderLibrary(activeRoute);
  if(activeRoute==='chapter'||activeRoute==='quiz'){
    $$('button[data-action="saved"],button[data-action="done"]').forEach(btn=>{
      btn.outerHTML=flag(points[Number(btn.dataset.key)],btn.dataset.action);
    });
    if(activeRoute==='chapter')updateChapterCount(Number(location.hash.split('/')[1])-1);
  }
});
function save(){
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { storageWarning(); }
}
function notify(text){
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('active');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>el.classList.remove('active'),1800);
}
function updateTheme(){
  const night = document.documentElement.dataset.theme === 'dark';
  $('#theme').innerHTML = icon(night?'sun':'moon');
  $('#theme').title = night?'切换浅色模式':'切换深色模式';
  $('#theme').setAttribute('aria-label',$('#theme').title);
  $('meta[name="theme-color"]').content = night?'#1e1f20':'#faf9f5';
}
updateTheme();
function thumb(i){
  return `<span class="thumb" aria-hidden="true" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*50}%"></span>`;
}
function meter(n,total) {
  return `<span aria-hidden="true" class="meter"><span style="width:${100*n/total}%"></span></span>`;
}
function renderIndex(){
  $('#continue').innerHTML = (state.last===null?'开始复习':'继续复习') + icon('arrow');
  $('#continue').href = state.last===null?'#chapter/1':linkTo(points[state.last]);
  $('#overall').innerHTML = `<span>已掌握 <b>${state.done.length}</b> / ${points.length}</span>${meter(state.done.length,points.length)}`;
  $$('.view-switch button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.key===state.view));
  $('#cards').className = state.view;
  $('#cards').innerHTML = chapters.map((c,i)=>{
    const pts = byChapter(i);
    const count = pts.filter(p=>state.done.includes(p.id)).length;
    return `<a class="chapter" href="#chapter/${i+1}">
      <div class="copy">
        <div class="number">Chapter ${pad(i+1)}</div>
        <h3>${c.title}</h3>
        <p>${pts.length} 个考点　·　${pts.length} 道题${count?`<span class="studied">${count===pts.length?'已掌握':count+'/'+pts.length+' 已掌握'}</span>`:''}</p>
        <span class="index-hint">${c.keywords}</span>
      </div>${thumb(i)}
    </a>`;
  }).join('');
}
function refs(p){
  return `<div class="refs">${p.refs.map(k=>{
    const [label,url]=sources[k];
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('link')}</a>`;
  }).join('')}</div>`;
}
function flag(p,key){
  const on=state[key].includes(p.id);
  const isSave=key==='saved';
  const label=isSave?(on?'已收藏':'收藏'):(on?'已掌握':'标记掌握');
  return `<button data-action="${key}" data-key="${p.id}" class="mini ${key}" aria-pressed="${on}">${icon(isSave?'mark':(on?'check':'circle'))}${label}</button>`;
}
function heading(title,desc,kicker,other=''){
  return `<div class="page-heading"><div><span class="kicker">${kicker}</span><h1>${title}</h1><p>${desc}</p></div>${other}</div>`;
}
function crumb(url,label,now){
  return `<div class="breadcrumb"><a href="#${url}">${icon('back')}${label}</a><span>/</span>${now}</div>`;
}
function updateChapterCount(i){
  const pts=byChapter(i), done=pts.filter(p=>state.done.includes(p.id)).length;
  $('#chapterCount').innerHTML=`已掌握 ${done} / ${pts.length} ${meter(done,pts.length)}`;
}
function renderChapter(i,target){
  const c=chapters[i], pts=byChapter(i);
  const current=pts.find(p=>p.id===target) || pts[0];
  state.last=current.id;
  save();
  page.innerHTML = crumb('chapters','章节目录',c.title)+
    heading(c.title,c.lead,'Chapter '+pad(i+1),thumb(i))+
    `<div class="chapter-tools line"><div id="chapterCount" class="progress-overview"></div><button class="btn primary" data-action="start" data-key="${i}">${icon('edit')}本章自测</button></div>
    <div class="note-stack">${pts.map((p,j)=>`<article tabindex="-1" class="note" id="note-${p.id}">
        <h2><span>${pad(j+1)}</span>${p.title}</h2>
        <p>${p.body}</p>
        <aside><strong>辨析</strong>${p.hint}</aside>
        ${refs(p)}
        <div class="actions">${flag(p,'saved')}${flag(p,'done')}</div>
      </article>`).join('')}</div>
    <div class="line after-notes"><a href="#chapters">${icon('back')} 章节目录</a>
      <div class="buttons"><button class="btn primary" data-action="start" data-key="${i}">本章自测 ${icon('edit')}</button>
      ${i<chapters.length-1?`<a class="btn" href="#chapter/${i+2}">下一章 ${icon('arrow')}</a>`:''}</div>
    </div>`;
  updateChapterCount(i);
}
function entry(p,isSaved){
  return `<div class="entry"><a href="${linkTo(p)}"><span>第 ${pad(p.chapter+1)} 章　${chapters[p.chapter].title}</span><h3>${isSaved?p.title:p.q}</h3></a>
    ${isSaved?flag(p,'saved'):`<button class="mini" data-action="start" data-key="one-${p.id}">重做${icon('retry')}</button>`}</div>`;
}
function renderLibrary(key){
  const saved = key==='saved', items=state[key].map(id=>points[id]);
  const title = saved?'我的收藏':'错题本';
  const sub = saved?'在笔记或解析中点「收藏」，就能在这里找到对应考点。':'自测答错的题会收在这里。再次答对后，题目会自动移出。';
  page.innerHTML = heading(title,sub,saved?'Bookmarks':'Review')+
    (items.length ? `<div class="line library-head"><span>共 ${items.length} ${saved?'个考点':'道错题'}</span><button class="btn primary" data-action="start" data-key="${key}">${saved?'收藏自测':'重练错题'} ${icon('arrow')}</button></div>${items.map(p=>entry(p,saved)).join('')}`
      :`<div class="empty">${icon(saved?'mark':'edit')}<h2>${saved?'还没有收藏的考点':'目前没有错题'}</h2><a class="btn" href="#${saved?'chapters':'practice'}">${saved?'去看笔记':'开始自测'} ${icon('arrow')}</a></div>`);
}
function renderPractice(){
  page.innerHTML = heading('自测练习','每题只有一个正确选项。选择后即可查看解析，答错的题会自动加入错题本。','Practice')+
    `<div class="practice-actions">
       <button data-action="start" data-key="random" class="btn primary">${icon('shuffle')}随机 5 题</button>
       <button data-action="start" data-key="all" class="btn">全部 ${points.length} 题</button>
       <a href="#errors" class="btn">错题本（${state.errors.length}）</a>
     </div>
     <div class="section-head"><h2>分章练习</h2></div>
     <div class="sets">${chapters.map((c,i)=>`<button class="set" data-action="start" data-key="${i}"><span class="number">Chapter ${pad(i+1)}</span><span class="set-title">${c.title}</span><span class="set-link">${byChapter(i).length} 道题 ${icon('arrow')}</span></button>`).join('')}</div>`;
}
function shuffle(array){
  const items=[...array];
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}
function start(key){
  let pool, label;
  if(key==='random'){pool=shuffle(points).slice(0,5);label='随机自测';}
  else if(key==='all'){pool=shuffle(points);label='综合自测';}
  else if(key==='errors'||key==='saved'){pool=shuffle(state[key].map(id=>points[id]));label=key==='errors'?'重练错题':'收藏自测';}
  else if(key.startsWith('one-')){pool=[points[Number(key.slice(4))]];label='错题重做';}
  else {pool=byChapter(+key);label=chapters[+key].title;}
  if(!pool.length){location.hash=key;return;}
  quiz={key,label,items:pool.map(p=>({p,order:shuffle([0,1,2,3]),pick:null})),at:0};
  if(location.hash==='#quiz') route();
  else location.hash='quiz';
}
function renderQuiz(){
  const {label,items,at,key}=quiz;
  const total=items.length;
  const previous=key==='errors'||key.startsWith('one-')?['errors','错题本']:key==='saved'?['saved','我的收藏']:['practice','自测练习'];
  const back = crumb(...previous,label);
  if(at>=total){
    const wrong=items.filter(it=>it.pick!==0);
    const canRetry=key!=='errors'||state.errors.length;
    page.innerHTML = back + `<section class="quiz-panel summary">
        <span class="kicker">${label}</span><h1>本次答对 <b>${total-wrong.length}</b> / ${total} 题</h1>
        <p>${wrong.length?'本轮错题已加入错题本。点击下方题目回看笔记。':'全部答对了！可以回到目录复习其他章节。'}</p>
        <div class="buttons">${canRetry?`<button class="btn primary" data-action="start" data-key="${key}">${key==='errors'?'再练错题':'再测一次'}${icon('retry')}</button>`:''}
        <a class="btn" href="#chapters">章节目录</a><a class="btn" href="#practice">其他练习</a></div>
      </section>${wrong.map(it=>entry(it.p,false)).join('')}`;
    return;
  }
  const {p,order,pick}=items[at];
  const answered=pick!==null;
  const letter=v=>'ABCD'[order.indexOf(v)];
  const good=pick===0;
  page.innerHTML=back+`<section class="quiz-panel">
    <div class="line quiz-progress"><span class="kicker">单选题　${pad(at+1)} / ${pad(total)}</span>${meter(at+Number(answered),total)}</div>
    <h1>${p.q}</h1>
    <div class="options">${order.map((v,i)=>{
      const mark=!answered?'':v===0?'correct':v===pick?'incorrect':'';
      return `<button data-action="answer" data-key="${v}" class="option ${mark}" ${answered?'disabled':''}><span>${'ABCD'[i]}</span>${p.options[v]}${mark?icon(v===0?'check':'close'):''}</button>`;
    }).join('')}</div>
    ${answered?`<div class="explain" role="status">
      <strong class="${good?'ok':'mistake'}">${good?'回答正确':'回答有误，已加入错题本'}　正确答案 ${letter(0)}</strong>
      <p>${p.why}</p>${refs(p)}
      <div class="line"><a href="${linkTo(p)}" target="_blank" rel="noopener">查看考点 · ${p.title}${icon('link')}</a>${flag(p,'saved')}</div>
    </div><div class="quiz-next"><button class="btn primary" data-action="next">${at===total-1?'查看结果':'下一题'}${icon('arrow')}</button></div>`:''}
  </section>`;
}
function answer(pick){
  const item=quiz.items[quiz.at];
  if(!item||item.pick!==null)return;
  item.pick=pick;
  const id=item.p.id;
  state.errors=state.errors.filter(n=>n!==id);
  if(pick!==0)state.errors.unshift(id);
  save();
  renderQuiz();
  const next=$('[data-action="next"]');
  next.focus({preventScroll:true});
  next.scrollIntoView({block:'nearest'});
}
const modal=$('#find'), field=$('#keyword');
function results(){
  const qs=field.value.trim().toLowerCase().split(/\s+/);
  const matches=points.filter(p=>{
    const text=[chapters[p.chapter].title,p.title,p.body,p.q,p.hint,p.why].join(' ').toLowerCase();
    return qs.every(term=>text.includes(term));
  });
  const score=p=>qs.reduce((sum,term)=>sum+Number(p.title.toLowerCase().includes(term)),0);
  matches.sort((a,b)=>score(b)-score(a));
  $('#results').innerHTML=`<div class="result-header">${qs[0]?'找到 '+matches.length+' 个考点':'全部考点'}</div>`+
    (matches.length?matches.map(p=>`<a href="${linkTo(p)}"><div><small>${pad(p.chapter+1)}　${chapters[p.chapter].title}</small><span>${p.title}</span></div>${icon('forward')}</a>`).join(''):'<p class="none">没找到匹配的考点，试试“舌神经”或“骨折”。</p>');
  $('#results').scrollTop=0;
}
function search(){
  field.value='';results();modal.showModal();field.focus();
}
field.addEventListener('input',results);
modal.addEventListener('click',event=>{
  if(event.target.closest('a'))modal.close();
  if(event.target===modal){
    const b=modal.getBoundingClientRect();
    if(event.clientY<b.top||event.clientY>b.bottom||event.clientX<b.left||event.clientX>b.right)modal.close();
  }
});
document.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(modal.open){
    if(event.target===field && ['Enter','ArrowDown'].includes(event.key)){
      event.preventDefault();
      const first=$('#results a');
      if(event.key==='Enter')first?.click();
      else first?.focus();
    }
    return;
  }
  if(event.key==='/'||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k')){
    event.preventDefault();search();
  }
});
function route(){
  if(modal.open)modal.close();
  const [path,chapter,point]=location.hash.slice(1).split('/');
  let view=path||'home';
  const i=Number(chapter)-1, target=Number(point)-1;
  if(view==='chapter' && !chapters[i])view='chapters';
  if(view==='quiz'&&!quiz)view='practice';
  if(!['chapter','practice','errors','saved','quiz','chapters'].includes(view))view='home';
  activeRoute=view;
  const nav=view==='chapter'?'chapters':view==='quiz'?'practice':view;
  $$('nav a').forEach(a=>{
    if(a.hash==='#'+nav)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const home=['home','chapters'].includes(view);
  $('#home').hidden=!home;
  page.hidden=home;
  page.className='wrap page '+(view==='chapter'?'reader':view);
  if(home){page.replaceChildren();renderIndex();}
  if(view==='chapter')renderChapter(i,target);
  if(view==='practice')renderPractice();
  if(view==='quiz')renderQuiz();
  if(view==='saved'||view==='errors')renderLibrary(view);
  const title=home?'':(page.querySelector('h1')?.textContent||'自测练习')+' · ';
  document.title=title+'张俊豪 · 口腔颌面外科复习笔记';
  const anchor=view==='chapters'?$('#chapters'):(view==='chapter'&&Number.isInteger(target)?document.getElementById('note-'+target):null);
  if(anchor){anchor.scrollIntoView({block:'start'});if(view==='chapter')anchor.classList.add('located');}
  else scrollTo(0,0);
  $('#main').focus({preventScroll:true});
}
function toggleFlag(action,id){
  const ids=state[action];
  const p=points[id];
  const index=ids.indexOf(id);
  const on=index===-1;
  if(on)ids.unshift(id);else ids.splice(index,1);
  if(activeRoute==='chapter')state.last=id;
  save();
  if(activeRoute==='saved'){
    renderLibrary('saved');
  }else{
    const selector=`[data-action="${action}"][data-key="${id}"]`;
    $(selector).outerHTML=flag(p,action);
    $(selector).focus({preventScroll:true});
    if(action==='done')updateChapterCount(p.chapter);
  }
  notify(action==='saved'?(on?'已加入我的收藏':'已取消收藏'):(on?'已标记为掌握':'已取消掌握标记'));
}
document.addEventListener('click',event=>{
  const anchor=event.target.closest('a');
  if(anchor?.getAttribute('href')==='#main'){
    event.preventDefault();$('#main').focus();window.scrollTo(0,0);return;
  }
  if(anchor && anchor.hash && anchor.hash===location.hash && !anchor.target){
    event.preventDefault();route();return;
  }
  const button=event.target.closest('[data-action]');
  if(!button)return;
  const {action,key}=button.dataset;
  switch(action){
    case 'theme':
      const root=document.documentElement;
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
      try { localStorage.setItem('zjh-omfs-theme',root.dataset.theme); }catch{storageWarning();}
      updateTheme();break;
    case 'view': state.view=key;save();renderIndex();break;
    case 'saved':case 'done':toggleFlag(action,+key);break;
    case 'search':search();break;
    case 'start':start(key);break;
    case 'answer':answer(+key);break;
    case 'next':quiz.at++;renderQuiz();scrollTo(0,0);$('#main').focus({preventScroll:true});break;
  }
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();
