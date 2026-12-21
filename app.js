
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>Array.from(e.querySelectorAll(s))
const app=$('#app'),modal=$('#modal'),tel='15826005526'
const materialName='自洁装饰混凝土'
const paths={
 heart:`<path d="M20.6 4.9a5.4 5.4 0 0 0-7.7 0L12 5.8l-.9-.9a5.45 5.45 0 0 0-7.7 7.7L12 21l8.6-8.4a5.45 5.45 0 0 0 0-7.7Z"/>`,
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 phone:'<path d="m7.3 3 2.1 4.8q.3.9-.4 1.5l-1.5 1.5q2 3.8 5.7 5.7l1.5-1.5q.6-.7 1.5-.4l4.8 2.1q.6.3.4 1.4l-.5 2.2q-.3 1.1-1.5 1.1C10.6 21.1 2.9 13.4 2.6 4.6q0-1.2 1.1-1.5l2.2-.5q1.1-.2 1.4.4Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 x:'<path d="m5 5 14 14M5 19 19 5"/>',menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
 check:'<path d="m3 12 6 6L21 6"/>',compare:'<rect x="2.5" y="4" width="7" height="16"/><rect x="14.5" y="4" width="7" height="16"/>',
 copy:'<rect x="9" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
 expand:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',pin:'<path d="M12 22C3 13 4 10 4 9a8 8 0 0 1 16 0c0 2-1 6-8 13Z"/><circle cx="12" cy="9" r="2.8"/>',
}
const icon=(i,n=21)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[i]}</svg>`
const logo=`<a href="#home" class="logo" aria-label="SDC 首页"><svg viewBox="0 0 133 40" fill="currentColor" aria-hidden="true"><path d="M47 1H18C3 1-2 24 13 24h15c5 0 3 6-2 6H4L1 39h27c17 0 22-24 6-24H19c-4 0-3-5 2-5h24z"/><path fill-rule="evenodd" d="M52 1h22c26 0 17 38-6 38H42zm9 9-5 20h10c12 0 16-20 5-20z"/><path d="M132 1h-20c-24 0-32 38-6 38h17l2-9h-17c-11 0-6-20 5-20h17z"/></svg></a>`
const phone=`<a class="phone" href="tel:${tel}">${icon('phone',19)}${tel}</a>`
const linkMap={home:'首页',products:'产品中心',cases:'案例图库',spaces:'空间灵感',studio:'搭配设计',guide:'选材指南'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const read=k=>{try{let a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch{return []}}
const save=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a))}catch{toast('浏览器未允许保存，当前页面仍可使用')}}
let likes=read('sdc.likes'),cmp=read('sdc.compare'),page='',q,slide=0,activeScene=0,photos=[],photoPos=0,collection=[],selected=[],oldY=new Map(),lastHash='',toastId
const nav=()=>Object.entries(linkMap).map(([k,t])=>`<a href="#${k}" class="${page===k?'on':''}">${t}</a>`).join('')
function header(){
 $('#head').innerHTML=`<div class="wrap bar">${logo}<nav>${nav()}</nav><div class="utility">
 <button aria-label="搜索产品与案例" data-act="search">${icon('search',22)}</button>
 <a class="saved" href="#saved" aria-label="我的收藏">${icon('heart',22)}<i ${likes.length?'':'hidden'}></i></a>
 ${phone}<button data-act="menu" aria-label="打开菜单" aria-expanded="false">${icon('menu',23)}</button></div></div>`
}
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('show'),2500)}
const footer=()=>`<div class="wrap"><div class="between">${logo}<nav>${nav()}</nav>${phone}</div><div class="between footnote"><span>© SDC　建筑外装与空间选材</span><span>案例与效果图仅供设计参考，颜色、工法及供货以实样和项目确认为准。</span></div></div>`
function title(t,en,more='',url=''){return `<div class="heading"><div><h2>${t}</h2><span class="en">${en}</span></div>${url?`<a class="under" href="#${url}">${more} ${icon('grid',16)}</a>`:''}</div>`}
const banner=(t,en,desc)=>`<div class="intro"><div class="eyebrow">${en}</div><h1>${t}</h1><p>${desc}</p></div>`
const image=(url,t,extra='')=>`<img loading="lazy" decoding="async" src="${url}" alt="${esc(t)}" ${extra}>`
const sample=k=>`swatches/${k}.webp`, sceneImg=n=>`img/s${n}.webp`, projectImg=a=>`projects/${a}.webp`
const fav=id=>`<button class="heart ${likes.includes(id)?'liked':''}" aria-pressed="${likes.includes(id)}" data-like="${id}" aria-label="${likes.includes(id)?'取消收藏':'收藏'}">${icon('heart',19)}</button>`
const cats=['石纹','木纹','素色','砖纹','条纹','水泥肌理']
const catCovers=['s2','g2','f1','j3','c2','p4']
const slides=[
 ['庭院别墅','浅砂石纹','m2','t1',materialName,'从板材纹理到建筑立面，探索外墙的更多可能。'],
 ['林间茶室','自然木纹','t2','g1','木纹与光影','木色从檐下延伸到墙面，让建筑融入林间。'],
 ['山居小院','暖白石纹','r1','h2','石纹与庭院','树影落在细密的石纹上，白墙也有了层次。'],
 ['街角小店','暖棕木纹','g2','t3','街角的暖色','把暖色留在行人靠近的地方，让门店从街道中显现。']
]
function hero(){
 let [name,cat,a,b,t,s]=slides[slide]
 return `<img class="heroPic fade" fetchpriority="high" alt="${name}设计示意" src="img/hero${slide+1}.webp"><div class="wrap heroIn">
 <div class="heroCopy fade"><div class="eyebrow"><span>SDC</span> SELF-CLEANING DECORATIVE CONCRETE</div><h1>${t}</h1><p>${s}</p><div class="actions"><a class="btn light" href="#products">${icon('layers',19)}探索产品</a><a class="btn glass" href="#cases">${icon('grid',17)}浏览案例</a></div></div>
 <div class="heroFoot between"><div class="slideControls"><button data-slide="-1" aria-label="上一张">${icon('left')}</button><button data-slide="1" aria-label="下一张">${icon('right')}</button>
 <span>0${slide+1}</span><div class="meter">${slides.map((x,i)=>`<button data-goto="${i}" class="${i===slide?'active':''}" aria-label="查看${x[0]}"></button>`).join('')}</div><span>04</span></div>
 <a class="heroLegend" href="#studio?a=${a}&b=${b}&hero=${slide}"><div>${name} <span>/</span> ${cat}<small>设计示意 · 查看搭配</small></div>${icon('plus',17)}</a></div></div>`
}
function card(p){
 let src=cover(p)
 return `<article class="card"><a href="#case/${p.id}"><div class="cover">${image(src,p.title)}${amt(p)>1?`<span class="num">${icon('layers',15)} ${amt(p)}</span>`:''}</div><div class="caption"><h3>${p.title}</h3><small>${p.scene?scenes[p.scene-1].name:p.usage||p.cat||'建筑外装'} · ${p.kind?p.kind+' · ':''}${p.src?p.id:'设计参考'}</small></div></a>${fav('c'+p.id)}</article>`
}
function sceneCard(s){let n=scenes.indexOf(s)+1;return `<a class="sceneCard" href="#space/${n}">${image(sceneImg(n),s.name+'概念图')}<span>${s.name}<small>${s.tag}</small></span></a>`}
function home(){
 return `<section id="hero" aria-label="建筑外装设计轮播">${hero()}</section>
 <section class="wrap block materials">${title('按纹理选材','MATERIALS','全部产品','products')}<div class="swatchGrid">${cats.map((c,i)=>`<a href="#products?cat=${i}" class="texture">${image(sample(catCovers[i]),c+'样板')}<span>${c}${icon('plus',18)}</span></a>`).join('')}</div></section>
 <section class="wrap block homeSizes">${title('按厚度选外墙','2026 COLLECTION','全部系列','products')}${thicknessRow(true)}</section>
 <section class="wrap block collectionB">${title('外墙与檐底搭配','SDC COLLECTION 2026','全部新案例','cases?set=3')}${displayedCases(['D009','D004','D020'].map(findCase))}<div class="recent"><a href="#products?collection=B">新增外墙板 · 99 款 ↗</a><a href="#products?use=2">檐底板 · 25 款 ↗</a></div></section>
 <section class="wrap block">${title('按场景看案例','BUILDING TYPES','全部场景','spaces')}${directory(true)}</section>
 <section class="wrap block">${title('日本建筑选集','DESIGN IN JAPAN','浏览专题','cases?set=2')}${displayedCases(['J608','J517','J616'].map(findCase))}</section>
 <section class="wrap block">${title('精选案例','PROJECTS','案例图库','cases')}<div class="cards">${['101','117','113','106','130','151'].map(i=>card(findCase(i))).join('')}</div></section>
 <section class="designBlock"><div class="wrap designIntro"><div class="boards">${image(sample('t3'),'烟熏木纹')}${image(sample('s1'),'浅色层岩')}${image(sample('b1'),'深炭烧杉')}</div><div><div class="eyebrow">DESIGN STUDIO</div><h2>试搭两种墙面</h2><p>选一块主墙板，再给门廊换一种颜色。调整用色比例，比较不同纹理的组合。</p><a class="btn dark" href="#studio">开始搭配</a></div></div></section>
 <section class="wrap block">${title('空间灵感','INSPIRATION','全部专题','spaces')}<div class="spaceGrid">${[0,5,6,10].map(i=>sceneCard(scenes[i])).join('')}</div></section>
 <section class="wrap block contact"><div><h2>为项目选材</h2><p>带上建筑照片、墙面尺寸或收藏的样板编号，咨询样品与供货。</p></div>${phone}</section>`
}
const arrow=(n)=>`<button class="circle" data-photo="${n}" aria-label="${n>0?'下一张':'上一张'}">${icon(n>0?'right':'left',24)}</button>`
const clearDialog=`<button class="close" data-act="close" aria-label="关闭">${icon('x',22)}</button>`
function openDialog(html,cl=''){
 modal.className=cl;modal.innerHTML=clearDialog+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function lightbox(){
 openDialog(`<div class="viewer">${arrow(-1)}<img src="${photos[photoPos]}" alt="大图预览 ${photoPos+1}">${arrow(1)}</div><div class="picIndex">${photoPos+1} / ${photos.length}</div>`,'lightbox')
 if(photos.length<2)$$('[data-photo]',modal).forEach(x=>x.hidden=true)
}
function view(){return `<button class="mainPhoto" data-act="enlarge" aria-label="查看大图"><img src="${photos[photoPos]}" alt="设计参考 ${photoPos+1}"><span>${icon('expand',19)}</span></button>${photos.length>1?`<div class="thumbs">${photos.map((u,i)=>`<button data-thumb="${i}" class="${i===photoPos?'chosen':''}">${image(u,'查看第 '+(i+1)+' 张')}</button>`).join('')}</div>`:''}`}


const prod=k=>lookup.get(k)
const findCase=k=>projects.find(p=>p.id===k)||features.find(p=>p.id===k)||archive.find(p=>p.id===k)
const scope=p=>p.soffit?'2':p.inside?'1':'0'
const useKey=()=>['1','2'].includes(q.get('use'))?q.get('use'):'0'
const uses=p=>['建筑外墙','室内干区','檐底板'][scope(p)]
const libraryURL=p=>'products?'+(scope(p)==='0'?'':'use='+scope(p)+'&')
const dims=p=>`${p.t} × ${p.h} × ${p.w} mm`
function filters(name,key,items){
 return `<div class="filter"><strong>${name}</strong><div>${['全部',...items].map((t,i)=>`<button class="${(q.get(key)??'')===(i?String(i-1):'')?'sel':''}" data-filter="${key}" aria-pressed="${(q.get(key)??'')===(i?String(i-1):'')}" data-val="${i?i-1:''}">${t}</button>`).join('')}</div></div>`
}
function options(options,sel){return options.map(([v,t])=>`<option value="${v}" ${v==sel?'selected':''}>${esc(t)}</option>`).join('')}
function inputbox(value=''){return `<div class="searchbox">${icon('search',20)}<input type="search" aria-label="搜索" value="${esc(value)}" placeholder="搜索纹理、样板编号或场景" maxlength="60"></div>`}
function compare(p){return `<button class="compare ${cmp.includes(p.id)?'in':''}" data-compare="${p.id}">${icon(cmp.includes(p.id)?'check':'compare',16)}${cmp.includes(p.id)?'已选':'对比'}</button>`}
function productCard(p){
 return `<article class="card productCard"><a href="#product/${p.id}"><div class="cover">${image(sample(p.id),p.name)}</div><div class="caption"><h3>${p.name}</h3><small>${p.code}　${p.t} mm</small><small class="lineLabel">${p.line}${p.custom?' · 定制':''}</small></div></a>${fav('p'+p.id)}${compare(p)}</article>`
}
const grid=(ps)=>`<div class="cards products">${ps.map(productCard).join('')}</div>`
const by=(k,ls,v)=>!q.has(k)||ls[+q.get(k)]===v
const match=(s,word)=>s.toLowerCase().includes(word.toLowerCase().trim())
const hits=(p,s)=>match([p.name,p.cat,p.series,p.pattern,p.line,p.finish,p.color,p.code,p.w+'mm',p.w+' mm',p.t+'mm',p.t+' mm',uses(p),p.inside||p.soffit||p.finish==='定色或基板'||p.finish==='无涂装'?'':materialName,p.custom?'定制':''].join(' '),s)
const caseHit=(p,s)=>!s||(s.toUpperCase().startsWith('SDC-')?p.mapped?.some(id=>prod(id).code===s.toUpperCase()):match([p.title,p.id,p.cat,p.subtitle,p.desc,p.usage,p.kind,...(p.styles||[]),scenes[p.scene-1]?.name,...p.pids.map(id=>prod(id)?.name)].join(' '),s))
const colors=['白色','米色','灰色','黑色','棕色','红色','蓝绿']
const thick=['5.5 mm','6 mm','15 mm','16 mm','18 mm','21 mm','12 mm','14 mm']
const lines=['光触媒标准板','亲水标准板','大面平板','定色平板','亲水纹理','光触媒纹理','多彩精纹','立体深雕','外墙补充','矿物与木色','定色与肋纹','精工外墙']
const faces=['光触媒陶瓷涂层','亲水涂层','无涂装','定色或基板']
const purposes=['住宅别墅','公寓社区','教育校园','医疗诊所','康养福利','商业零售','办公楼宇','工业仓储','酒店民宿','餐饮茶咖','公共文化','体育场馆','交通设施','住宅街区','综合设施']
const styles=['简约现代','自然简约','传统和风','现代和风','草原风格','南欧风格','美式风格','典雅风格','英式风格']
const kinds=['新建','改造'], zones=['住宅庭院','度假文旅','商业空间','室内设计']
const fullCases=()=>[...features,...projects,...archive]
const cover=p=>p.src||projectImg(p.photos[0])
const amt=p=>p.sources?.length||p.photos?.length||1
const sectionURL=u=>'cases?place='+purposes.indexOf(u)
const caseInfo=p=>[p.usage,p.kind,p.styles?.join(' · '),p.cat].filter(Boolean).join(' · ')
function directory(short=false){
 const pick=[2,3,4,7,1,8,6,10,0,5,9,11,12,13,14].slice(0,short?4:15)
 return `<div class="spaceGrid purposeGrid">${pick.map(i=>{
 const list=fullCases().filter(p=>p.usage===purposes[i]),p=list.find(p=>p.id==='J117'||p.id==='J608'||p.id==='J401')||list[0]
 return `<a class="sceneCard" href="#cases?place=${i}">${image(cover(p),p.usage)}<span>${p.usage}<small>${list.length} 组参考　↗</small></span></a>`
 }).join('')}</div>`
}
function thicknessRow(home=false){
 const inside=!home&&q.get('use')==='1'
 const soffit=!home&&useKey()==='2', rows=soffit?[1,6,7]:inside?[0,1,2]:[2,3,4,5]
 return `<div class="thickRow" style="--units:${!home&&q.has('collection')?2:rows.length}">${rows.map(i=>{
 const n=thick[i].split(' ')[0], selected=!home&&q.get('t')===String(i)
 const count=products.filter(p=>scope(p)===(soffit?'2':inside?'1':'0')&&p.t==n&&(home||!q.has('collection')||p.collection==='B')).length
 const label=soffit?({1:'平铺木纹',6:'木纹与锈色',7:'宽拼与窄条'})[i]:inside?['矿物叠板','矿物平板','矿物饰面'][i]:['光触媒与亲水','平板与亲水纹理','多彩与亲水','深雕与肋纹'][i-2]
 const body=`<span><b>${n}</b> mm</span><small>${label}</small><em>${count} 款</em>`
 if(!count)return ''
 return home?`<a href="#products?use=0&t=${i}">${body}</a>`:`<button data-filter="t" data-val="${selected?'':i}" aria-pressed="${selected}">${body}</button>`
 }).join('')}</div>`
}
function narrow(name,key,items){
 return `<label class="narrow"><span>${name}</span><select data-narrow="${key}" aria-label="${name}">${options([['','全部'],...items.map((x,i)=>[String(i),x])],q.get(key)??'')}</select></label>`
}
function catalogue(){
 const inside=useKey()==='1',soffit=useKey()==='2',fresh=q.get('collection')==='B'
 return `<div class="wrap page library">${banner('产品中心','MATERIAL LIBRARY',`${products.filter(p=>scope(p)==='0').length} 款外墙板、${products.filter(p=>p.soffit).length} 款檐底板与 ${products.filter(p=>p.inside).length} 款室内样板。可选三款对比。`)}
 <div class="segment"><a href="#products" class="${inside||soffit?'':'active'}">建筑外墙</a><a href="#products?use=2" class="${soffit?'active':''}">檐底板</a><a href="#products?use=1" class="${inside?'active':''}">室内干区</a><a class="under" href="#guide">选材指南 ${icon('right',15)}</a></div>
 ${!inside&&!soffit?`<div class="recent"><a href="#products" class="${!fresh?'on':''}">全部外墙</a><a class="${fresh?'on':''}" href="#products?collection=B">2026 新增 · 99 款</a><a href="#cases?set=3">看配套案例 ↗</a></div>`:''}
 ${thicknessRow()}
 <div class="filters">${inside?'':soffit?filters('纹理','ek',['木纹','水泥肌理']):filters('纹理','cat',cats)}${filters('色系','color',inside?colors.slice(0,5):colors)}
 ${inside||soffit?'':`<div class="moreFilters">${narrow('产品系列','line',lines.map((name,i)=>i>=8?name:[15,15,16,16,16,18,18,21][i]+' mm · '+name))}${narrow('涂层','finish',faces)}${narrow('案例关联','found',['有对应案例'])}</div>`}</div>
 <div class="results between"><span id="count"></span>${inputbox(q.get('s')||'')}<button data-act="reset">重置筛选</button></div><div id="results"></div></div>`
}
function gallery(){
 return `<div class="wrap page library">${banner('案例图库','PROJECT GALLERY',`${fullCases().length.toLocaleString()} 组设计参考，共 ${fullCases().reduce((s,p)=>s+amt(p),0).toLocaleString()} 张图片。可按建筑用途、风格和新建或改造筛选。`)}
 <div class="filters">${filters('场景','place',purposes)}${filters('图集','set',['设计解读','建筑参考','日本专题','2026 新增'])}
 <div class="moreFilters">${narrow('项目类型','kind',kinds)}${narrow('外观风格','style',styles)}${narrow('墙面纹理','cat',[...cats,'混合材质'])}${narrow('看图选材','photo',['多图案例','有对应样板'])}</div>
 ${q.get('set')==='0'||q.has('area')?filters('专题方向','area',zones):''}</div>
 <div class="results between"><span id="count"></span>${inputbox(q.get('s')||'')}<button data-act="reset">重置筛选</button></div><div id="results"></div></div>`
}
function filterCase(p,term){
 const cat=[...cats,'混合材质'][+q.get('cat')]
 return by('set',[0,1,2,3],p.collection==='B'?3:p.feature?2:p.src?1:0)&&by('place',purposes,p.usage)&&by('kind',kinds,p.kind)
 &&(!q.has('style')||p.styles?.includes(styles[+q.get('style')]))
 &&(!q.has('cat')||(p.src?p.cat===cat:p.pids.some(id=>prod(id).cat===cat)))
 &&(!q.has('photo')||(q.get('photo')==='0'?amt(p)>1:!!p.mapped?.length))
 &&(!q.has('area')||(!p.src&&[[4,5,6],[1,2,3],[7,8,9],[10,11,12,13,14,15]][+q.get('area')]?.includes(p.scene)))
 &&caseHit(p,term)
}
function resultList(){
 let term=q.get('s')||'',isProduct=page==='products'
 const rows=isProduct?products.filter(p=>scope(p)===useKey()&&(!q.has('collection')||p.collection==='B')&&by('ek',['木纹','水泥肌理'],p.cat)&&by('cat',cats,p.cat)&&by('color',colors,p.color)&&by('t',thick,p.t+' mm')&&by('line',lines,p.line)&&by('finish',faces,p.finish)&&(!q.has('found')||related.has(p.id))&&hits(p,term)):
 fullCases().filter(p=>filterCase(p,term))

 const size=isProduct?24:18, max=Math.ceil(rows.length/size), n=Math.max(1,Math.min(Number(q.get('p'))||1,max))
 const slice=rows.slice((n-1)*size,n*size)
 $('#count').textContent=`共 ${rows.length.toLocaleString()} ${isProduct?'款样板':'条结果'}`
 $('#results').innerHTML=(!rows.length?`<div class="empty">没有符合条件的结果，请试试其他纹理或重置筛选。</div>`:isProduct?grid(slice):`<div class="cards">${slice.map(card).join('')}</div>`)+(max>1?`<div class="pager"><button data-page="${n-1}" ${n<=1?'disabled':''}>上一页</button><select id="pageSelect" aria-label="跳转页码">${options(Array.from({length:max},(_,i)=>[i+1,`第 ${i+1} / ${max} 页`]),n)}</select><button data-page="${n+1}" ${n>=max?'disabled':''}>下一页</button></div>`:'')
}
function change(key,val,replace=false){
 if(val==='')q.delete(key);else q.set(key,val)
 if(key==='place'&&val!==''&&q.has('set')&&!fullCases().some(p=>p.usage===purposes[+val]&&(p.collection==='B'?3:p.feature?2:p.src?1:0)===Number(q.get('set'))))q.delete('set')
 if(key==='set'&&val!=='0')q.delete('area')
 if(key==='set'&&val!==''&&q.has('place')&&!fullCases().some(p=>p.usage===purposes[+q.get('place')]&&(p.collection==='B'?3:p.feature?2:p.src?1:0)===Number(val)))q.delete('place')
 if(key==='set'&&!['1','3'].includes(val)){q.delete('style');if(q.get('photo')==='1')q.delete('photo')}
 if(key==='set'&&['0','3'].includes(val))q.delete('kind')
 if(q.get('set')!=='3'&&(key==='style'&&val!==''||key==='photo'&&val==='1')){q.delete('set');q.delete('area')}
 if(key==='kind'&&val!==''&&['0','3'].includes(q.get('set'))){q.delete('set');q.delete('area')}
 if(['line','t','finish'].includes(key)&&val!==''){
  const optionsByKey={line:lines,t:thick,finish:faces}
  const opt=(p,k)=>k==='t'?p.t+' mm':p[k]
  for(const k of Object.keys(optionsByKey))if(k!==key&&q.has(k)&&!products.some(p=>scope(p)===useKey()&&(!q.has('collection')||p.collection==='B')&&by(key,optionsByKey[key],opt(p,key))&&by(k,optionsByKey[k],opt(p,k))))q.delete(k)
 }
 if(key!=='p')q.delete('p')
 let h='#'+page+(q.size?'?'+q:'')
 if(replace){history.replaceState(null,'',h);lastHash=h;resultList()}else if(h!==location.hash)location.hash=h
}
function displayedCases(ps){return `<div class="cards">${ps.map(card).join('')}</div>`}
const crumbs=(items)=>`<div class="crumbs"><a href="#home">首页</a>${items.map(([url,t])=>`<span>/</span>${url?`<a href="#${url}">${t}</a>`:t}`).join('')}</div>`
const consult=`<a class="btn dark" href="tel:${tel}">${icon('phone',17)}咨询 ${tel}</a>`
const share=`<button class="btn" data-act="share">${icon('copy',17)}复制链接</button>`
function detail(p,isProduct){
 if(!p)return missing()
 photos=isProduct?[sample(p.id)]:p.sources||p.photos.map(projectImg)
 photoPos=0
 let group=groups[p.series],scene=scenes[p.scene-1],d=isProduct?p.name:p.title
 let matches=isProduct?projects.filter(a=>a.pids.includes(p.id)):p.pids.map(prod)
 if(isProduct&&matches.length<3)matches=[...new Set([...matches,...projects.filter(a=>a.pids.some(k=>prod(k).cat===p.cat))])]
 const same=isProduct?products.filter(a=>scope(a)===scope(p)&&a.cat===p.cat&&a.id!==p.id).sort((a,b)=>Number(b.series===p.series)-Number(a.series===p.series)||Number(b.t===p.t)-Number(a.t===p.t)).slice(0,4):[]
 return `<div class="wrap page">${crumbs([[isProduct?(scope(p)==='0'?'products':'products?use='+scope(p)):'cases',isProduct?'产品中心':'案例图库'],...(!isProduct&&p.usage?[[sectionURL(p.usage),p.usage]]:[]),...(scene?[[`space/${p.scene}`,scene.name]]:[]),['',d]])}
 <div class="detail"><div id="photoArea" class="${isProduct?'productView':''}">${view()}</div>
 <div class="copy"><div class="eyebrow">${isProduct?p.code:'SDC · '+(p.feature?'日本设计参考':p.src?'建筑参考':'设计参考')+' '+p.id}</div>
 <div class="between"><h1>${d}</h1>${fav((isProduct?'p':'c')+p.id)}</div>
 ${isProduct?`${sheet(p,group)}
 <div class="actions"><a class="btn dark" href="#studio?a=${p.id}">试搭与估算</a>${compare(p)}${share}</div><p class="fine">显示色与实样可能有差异。样板编号用于咨询，规格与在售情况请致电确认。</p>${phone}`:
 `<h3>${p.subtitle}</h3><p>${p.desc}</p><p>${p.tip}</p><div class="actions"><a class="btn dark" href="#studio?a=${p.pids[0]}&b=${p.pids[1]}">${p.mapped?.filter(id=>!prod(id).soffit).length>1?'试搭对应样板':'试搭相近纹理'}</a>${share}</div><p class="fine">${p.mapped?.length?'案例为设计参考，可在下方查看目录对应样板。':'图片仅作设计参考，推荐样板不代表原案用材。'}</p>${phone}`}
 </div></div>
 ${isProduct?`<section class="block">${title('同类样板','MATERIALS','全部产品',libraryURL(p)+(p.soffit?'ek='+['木纹','水泥肌理'].indexOf(p.cat):'cat='+cats.indexOf(p.cat)))}${grid(same)}</section>${exampleSection(p,matches)}`:caseMaterials(p,matches)}</div>`
}
function spaces(){
 return `<div class="wrap page">${banner('空间灵感','SPATIAL STUDIES','按建筑用途筛选设计参考，或在下方的外装与室内专题查看配色方案。专题封面为设计示意。')}${title('建筑场景','BUILDING TYPES','案例图库','cases')}${directory()}<section class="block">${title('建筑外装','EXTERIORS')}</section><div class="spaceGrid">${scenes.slice(0,9).map(sceneCard).join('')}</div><section class="block">${title('室内墙面','INTERIORS')}<div class="spaceGrid">${scenes.slice(9).map(sceneCard).join('')}</div></section></div>`
}
function plan(pid){return `<a href="#product/${pid}">${image(sample(pid),prod(pid).name)}<span>${prod(pid).name}</span></a>`}
function space(n){
 let s=scenes[n-1];if(!s)return missing()
 return `<div class="wrap page">${crumbs([['spaces','空间灵感'],['',s.name]])}<div class="detail spaceDetail"><figure>${image(sceneImg(n),s.name)}<figcaption>设计示意</figcaption></figure>
 <div class="copy"><div class="eyebrow">${s.tag}</div><h1>${s.name}</h1><h3>${s.title}</h3><p>${s.desc}</p><div class="plans">${s.plans.map(([t,ps,b])=>`<div class="scheme"><div class="between"><strong>${t}</strong><a class="under" href="#studio?a=${ps[0]}&b=${ps[1]}">试搭这组</a></div><div class="pair">${ps.map(plan).join('')}</div><p>${b}</p></div>`).join('')}</div></div></div>
 <section class="block">${title(s.head,'DETAILS')}<p class="lead">${s.idea}</p>${displayedCases(projects.filter(p=>p.scene===n))}</section></div>`
}


function studio(){
 let a=prod(q.get('a'))||prod('m2'),b=prod(q.get('b'))||prod(a.inside?'p1':'t1')
 if(scope(a)!==scope(b)||a===b)b=products.find(p=>scope(p)===scope(a)&&p!==a)
 let ratio=Math.min(85,Math.max(15,parseInt(q.get('r'))||65))
 let list=products.filter(p=>scope(p)===scope(a)).map(p=>[p.id,`${p.t} mm · ${p.name} · ${p.code}`])
 const selector=(key,t,p)=>`<label class="swLabel">${image(sample(p.id),p.name)}<span>${t}<select id="${key}">${options(list,p.id)}</select></span></label>`
 const heroSlide=slides.findIndex(x=>x[2]===a.id&&x[3]===b.id)
 return `<div class="wrap page">${banner('搭配设计','DESIGN STUDIO','选择同一用途的两款板材，拖动比例尺查看搭配。复制链接，即可与设计师分享当前组合。')}
 <div class="designGrid"><div>
 <div class="board" style="--ratio:${ratio}%"><div style="background-image:url('${sample(a.id)}')"><span>${a.name}</span></div><div style="background-image:url('${sample(b.id)}')"><span>${b.name}</span></div></div>
 <div class="ratio"><input id="ratio" aria-label="主材比例" type="range" min="15" max="85" value="${ratio}"><div class="between"><span>主材 <b id="leftVal">${ratio}%</b></span><span>局部 <b id="rightVal">${100-ratio}%</b></span></div></div></div>
 <div class="controls"><div class="pills"><a class="${scope(a)==='0'?'sel':''}" href="#studio?a=m2&b=t1">建筑外墙</a><a class="${a.soffit?'sel':''}" href="#studio?a=e14201&b=e14801">檐底板</a><a class="${a.inside?'sel':''}" href="#studio?a=p2&b=l3">室内干区</a></div>
 ${selector('a','主材样板',a)}${selector('b','辅材样板',b)}
 <div class="actions"><button class="btn dark" data-act="swap">互换纹理</button>${share}</div>
 <p class="fine">纹理比例为配色参考。样板规格、铺贴方向及实际色差，需结合实物确认。</p></div></div>
 ${heroSlide>=0?`<div class="sceneRef">${image('img/hero'+(heroSlide+1)+'.webp',slides[heroSlide][0])}<p>${slides[heroSlide][0]}　·　设计示意，搭配样板仅作色调参考</p></div>`:''}
 <section class="block" id="calc">${title('板材用量估算','QUANTITY')}<div class="calc">
 <div class="fields">${[['area',a.soffit?'檐底总面积（㎡）':'墙面总面积（㎡）','100'],['openings',a.soffit?'开孔扣除面积（㎡）':'门窗扣除面积（㎡）','12'],['waste','预计损耗（%）','8']].map(([id,t,v])=>`<label>${t}<input id="${id}" inputmode="decimal" type="number" min="0" max="${id==='waste'?100:1000000}" step="any" value="${v}"></label>`).join('')}</div>
 <div id="estimate" aria-live="polite"></div><p class="fine">按扣除开口后的净面积、上方配色占比与损耗率分别计算，两种板材各自向上取整。默认值为示例，未计收边、转角和特殊裁切。采购数量以现场排板为准。</p></div></section>
 <section class="block">${title('当前样板','MATERIALS')}${grid([a,b])}</section></div>`
}
function estimate(){
 const a=prod($('#a').value),b=prod($('#b').value),r=+$('#ratio').value
 $('.board').style.setProperty('--ratio',r+'%')
 $('#leftVal').textContent=r+'%';$('#rightVal').textContent=100-r+'%'
 const ar=$('#area').valueAsNumber,o=$('#openings').valueAsNumber,w=$('#waste').valueAsNumber
 let ready=ar>0&&ar<=1000000&&o>=0&&o<ar&&w>=0&&w<=100
 $('#estimate').innerHTML=ready?[a,b].map((p,i)=>{let net=(ar-o)*(i?100-r:r)/100
 return `<div><span>${p.name}　${net.toFixed(2)} ㎡</span><strong>${Math.ceil(net*(1+w/100)*1e6/(p.h*p.w)-1e-9)} 张</strong></div>`}).join(''):`<p>请填写完整的非负数值，总面积须大于扣除面积，损耗率在 0–100% 之间。</p>`
}
const qa=[
 [`${materialName}适合怎样的立面？`,'选材时，远看整体色块，近看表面肌理和板缝走向。长墙先看窗带与分格，入口再看转角和收边。各款材料的自洁性能和适用条件以对应产品的技术资料为准。'],
 ['木纹怎么搭配石纹？','先选覆盖面积较大的主墙，固定屋面、门窗的颜色，再决定入口或端墙用色。让两种材料在转角或退进处交接，用整块样板在日照与背阴处各看一次。'],
 ['横铺和竖铺可以自由互换吗？','先查所选板型的适用方向。纹理方向、板边连接和固定件需要一起核对。墙面延伸到檐下时，还要单独确认檐底板的用途、连接和颜色。'],
 ['选厚板时要注意什么？','连同板材、连接件、基层和收边一起看剖面。比较不同厚度时，门窗侧边、转角和墙脚的完成面位置也要重新核对。板厚本身不能说明整套墙体的性能。'],
 ['旧墙翻新从哪里开始？','先记录渗水、开裂和空鼓位置，确认原墙与基层条件。将保留区与改造区画在同一张立面上，由项目设计和施工人员核对连接、排水及新旧墙面交界处的做法。'],
 ['室内和室外能用同一款板吗？','按产品适用范围选择。本站室内专题聚焦干区墙面，淋浴间、持续潮湿的墙面及室外用途需另行核实。室内建议在实际灯光下试拼，观察侧光下的板缝与阴影。'],
 ['如何确认样品和供货？','收藏喜欢的板材或参考图，复制选材清单。咨询时提供项目所在城市、建筑用途、墙面尺寸和计划时间，逐一核对样品、配件及交期。']
]
function sheet(p,group){
 const specs=[['用途',uses(p)],['产品系列',p.line],['表面',[p.pattern||p.series,p.color].join(' · ')],['涂层',p.finish],['厚 × 宽 × 长',dims(p)],['单板参考面积',(p.h*p.w/1e6).toFixed(3)+' ㎡'],['单板参考重量',p.kg?'约 '+p.kg+' kg':''],['目录索引',p.book?'2026 年版 · '+(p.collection?'增补册':'主册')+'第 '+p.book+' 页':''],['选色说明',p.finish==='定色或基板'?'按色号确认':p.custom?'订单定制色':'']]
 const note=p.finish==='无涂装'?'此款为无涂装基板，不具备成品自洁涂层。饰面做法需另行确认。':p.soffit?'檐底专用，请按檐底净面积单独核算，不计入外墙。':p.finish==='定色或基板'?'可选定色或基板，涂装配置以确认单为准。':p.finish==='亲水涂层'?'雨水在亲水表面铺展，可带走部分污垢。檐下等避雨位置仍需定期检查与清洁。':p.finish?'光触媒在光照下帮助分解部分有机污垢，雨水再将污垢带走。实际效果受朝向、光照和雨淋条件影响。':''
 return `<p>${p.finish==='无涂装'?'基板颜色仅供识别。最终外观取决于后续饰面。':group[0]}</p><dl>${specs.filter(r=>r[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${note||group[1]?`<p>${note||group[1]}</p>`:''}`
}
function caseMaterials(p,matches){
 return `${p.mapped?.length?`<section class="block">${title('目录对应样板','MATERIAL INDEX','全部产品','products')}<p class="lead">按案例资料对应到 2026 目录，檐底板与外墙板分列，具体使用部位与国内供货请咨询确认。</p>${grid(p.mapped.map(prod))}</section>`:`<section class="block">${title('相近纹理','MATERIALS','全部产品','products'+(matches[0]?.inside?'?use=1':''))}${grid(matches)}</section>`}
 <section class="block">${title('更多参考','PROJECTS','同场景案例',p.usage?sectionURL(p.usage):'cases')}${displayedCases(fullCases().filter(z=>z!==p&&(p.scene?z.scene===p.scene:p.usage?z.usage===p.usage:z.cat===p.cat)).slice(0,3))}</section>`
}
function exampleSection(p,matches){
 const exact=related.get(p.id)
 const fallback=matches.filter(a=>a.pids.some(k=>scope(prod(k))===scope(p)))
 const items=exact||fallback
 if(!items.length||p.finish==='无涂装'||p.soffit&&!exact)return ''
 return `<section class="block">${title(exact?'关联案例':'搭配参考','PROJECTS',exact?'查看全部 '+exact.length+' 组':'案例图库',exact?'cases?photo=1&s='+p.code:'cases')}${displayedCases(items.slice(0,3))}</section>`
}
function learning(){
 const lessons=[
 ['光照与雨水怎样配合','阳光照到光触媒表面时，部分有机污垢会分解，附着力也会减弱。下雨时水在表面铺开，帮助带走这些污垢。比较样板时，先区分有涂层的成品和无涂装基板。','查看光触媒色板','products?finish=0','s2'],
 ['亲水墙面需要雨水','亲水表面容易让水铺展成一层水膜，水进入污垢和墙面之间，帮助冲走浮尘。窗台下、深檐内侧和雨棚背后淋雨较少，设计时应留出日常清洁的条件。','查看亲水色板','products?finish=1','a07801'],
 ['两种颜色怎么分配','先用较大的色块确定建筑轮廓，再把第二种颜色放在入口、退台或阳台内侧。试着比较上下分色与按体量分色，观察从街道能否直接找到入口。','浏览现代住宅','cases?place=0&style=0','a04101'],
 ['翻新从现有开口开始','先拍下保留的屋檐、门窗和基座，记录原有色彩。比较新旧完成面的厚度时，连同通风层、固定构件与收边一起核对。连接、防水和排水细节由项目设计人员确认。','查看改造案例','cases?kind=1','m4']
 ]
 return `<div class="lessons">${lessons.map(([t,d,l,h,p])=>`<article>${image(sample(p),prod(p).name)}<div><h3>${t}</h3><p>${d}</p><a class="under" href="#${h}">${l} ${icon('right',16)}</a></div></article>`).join('')}</div><section class="block">${title('常见问题','FAQ')}</section>`
}

function guide(){return `<div class="wrap page">${banner('选材指南','MATERIAL GUIDE','从远看立面到近看板缝，带着项目条件核对每块样板。')}${learning()}<div class="guide"><div>${qa.map(([t,p],i)=>`<details ${!i?'open':''}><summary>${t}${icon('plus')}</summary><p>${p}</p></details>`).join('')}</div><aside>${image(sceneImg(4),'住宅外装概念图')}<h3>准备好墙面尺寸了吗？</h3><a class="btn dark" href="#studio?calc=1">估算板材用量</a>${phone}</aside></div></div>`}
function saved(){
 const a=likes.filter(k=>k.startsWith('p')).map(k=>prod(k.slice(1))).filter(Boolean)
 const b=likes.filter(k=>k.startsWith('c')).map(k=>findCase(k.slice(1))).filter(Boolean)
 return `<div class="wrap page">${banner('我的收藏','SAVED ITEMS','收藏保存在本机浏览器。复制选材清单后，可将样板编号和案例链接发给设计师。')}
 ${a.length||b.length?`<div class="actions"><button class="btn" data-act="list">${icon('copy',17)}复制选材清单</button>${consult}</div>
 ${a.length?`<section class="block">${title('收藏样板','MATERIALS')}${grid(a)}</section>`:''}
 ${b.length?`<section class="block">${title('收藏案例','PROJECTS')}${displayedCases(b)}</section>`:''}`:`<div class="empty"><p>还没有收藏。点击样板或案例上的心形图标，就能在这里找到它。</p><a class="btn dark" href="#products">探索产品</a></div>`}</div>`
}
function compareTray(){
 $('#tray').innerHTML=cmp.length&&['products','saved','studio'].includes(page)?`<div>${cmp.map(k=>`<button data-compare="${k}" aria-label="移除${prod(k).name}">${image(sample(k),prod(k).name)}${icon('x',13)}</button>`).join('')}<button class="btn dark" data-act="compare" ${cmp.length<2?'disabled':''}>对比样板 (${cmp.length}/3)</button><button data-act="clear">清空</button></div>`:''
 document.body.classList.toggle('hasTray',!!$('#tray').innerHTML)
}
function compareDialog(){
 let ps=cmp.map(prod)
 openDialog(`<h2>样板对比</h2><div class="comparisons" style="--n:${ps.length}">${ps.map(p=>`<a href="#product/${p.id}">${image(sample(p.id),p.name)}<h3>${p.name}</h3><p>${p.code}</p><p>${uses(p)}</p><p>${p.cat} · ${p.color}</p><p>${p.line}</p><p>${p.finish||uses(p)}</p><p>厚 ${p.t} mm</p><p>${p.w} × ${p.h} mm</p></a>`).join('')}</div><div class="actions">${scope(ps[0])===scope(ps[1])?`<a class="btn dark" href="#studio?a=${ps[0].id}&b=${ps[1].id}">试搭前两款</a>`:''}${consult}</div>`)
}
function searchResults(v=''){
 const ps=products.filter(p=>hits(p,v)).slice(0,5)
 const productScope=ps.length&&ps.every(p=>scope(p)===scope(ps[0]))?libraryURL(ps[0]):'products?'
 const cs=fullCases().filter(p=>caseHit(p,v)).slice(0,5)
 return `<div class="searchCols">${[['产品','products',ps],['案例','cases',cs]].map(([label,url,rows])=>`<div><strong>${label}</strong>${rows.map(p=>`<a href="#${p.name?'product':'case'}/${p.id}">${image(p.name?sample(p.id):p.src||projectImg(p.photos[0]),p.name||p.title)}<span>${p.name||p.title}<small>${p.code||p.id}</small></span></a>`).join('')||'<p>未找到匹配结果</p>'}<a class="under" href="#${url==='products'?productScope:'cases?'}s=${encodeURIComponent(v)}">全部${label}结果</a></div>`).join('')}</div>`
}
async function copy(str){
 try{await navigator.clipboard.writeText(str);toast('已复制到剪贴板')}
 catch{openDialog(`<h2>复制内容</h2><textarea readonly>${esc(str)}</textarea>`);$('textarea',modal).select()}
}
const missing=()=>`<div class="empty page"><p>此内容暂不可用</p><a href="#home" class="btn dark">返回首页</a></div>`
function render(){
 if(modal.open)modal.close()
 const [route,query='']=location.hash.slice(1).split('?'),[r,id]=route.split('/')
 q=new URLSearchParams(query);page=({case:'cases',product:'products',space:'spaces'})[r]||r||'home'
 let goBack=lastHash&&oldY.has(location.hash)&&((lastHash.includes('/')&&!route.includes('/'))||route.startsWith('space/'))
 if(lastHash)oldY.set(lastHash,scrollY)
 let scroll=goBack?oldY.get(location.hash):0
 if(page==='home')slide=0
 let routes={home,products:catalogue,cases:gallery,spaces,guide,saved,studio,space:()=>space(+id),case:()=>detail(findCase(id),false),product:()=>detail(prod(id),true)}
 let html=Object.hasOwn(routes,r||'home')?routes[r||'home']():missing()
 header();app.innerHTML=html;$('#foot').innerHTML=footer()
 if($('#results'))resultList()
 if($('#estimate'))estimate()
 compareTray()
 document.title=page==='home'?`SDC ${materialName}｜建筑外装与空间选材`:`${$('h1',app)?.textContent||'选材'}｜SDC`
 if(lastHash.split('?')[0]==='#'+r&&q.has('p'))scroll=$('.results')?.offsetTop-105||0
 else if(lastHash.split('?')[0]==='#'+r&&['products','cases'].includes(r)&&!r.includes('/'))scroll=Math.min(scrollY,$('.filters')?.offsetTop-95||0)
 lastHash=location.hash||'#home'
 scrollTo(0,Math.max(0,scroll))
 if(q.has('calc'))$('#calc')?.scrollIntoView()
}
function turn(n){slide=(n+slides.length)%slides.length;$('#hero').innerHTML=hero()}
function updateLikes(id){
 if(likes.includes(id)){likes=likes.filter(k=>k!==id);toast('已取消收藏')}else{likes.unshift(id);toast('已加入我的收藏')}
 save('sdc.likes',likes)
 $$('[data-like]').filter(b=>b.dataset.like===id).forEach(b=>b.outerHTML=fav(id))
 $('.saved i').hidden=!likes.length
 if(page==='saved'){const y=scrollY;render();scrollTo(0,y)}
}
function addCompare(k){
 if(cmp.includes(k))cmp=cmp.filter(id=>id!==k)
 else if(!k)cmp=[]
 else if(cmp.length>=3)return toast('最多同时对比三款，请先移除一款')
 else cmp.push(k)
 save('sdc.compare',cmp);$$('button.compare').forEach(b=>b.outerHTML=compare(prod(b.dataset.compare)));compareTray()
}
function switchMat(key){
 let a=$('#a').value,b=$('#b').value,r=+$('#ratio').value
 if(key==='swap'){[a,b]=[b,a];r=100-r}
 if(a===b){let other=products.find(p=>scope(p)===scope(prod(a))&&p.id!==a).id;if(key==='a')b=other;else a=other}
 const inputs=$$('.fields input').map(x=>x.value),y=scrollY
 history.replaceState(null,'',`#studio?a=${a}&b=${b}&r=${r}`);render()
 $$('.fields input').forEach((x,i)=>x.value=inputs[i]);estimate();scrollTo(0,y)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b){if(e.target===modal)modal.close();return}
 const d=b.dataset
 if(b.matches('a')){if(modal.open)modal.close();$('#head').classList.remove('expanded');if(b.hash===location.hash&&b.hash)scrollTo(0,0);return}
 if(d.like)updateLikes(d.like)
 if(d.compare)addCompare(d.compare)
 if(d.slide)turn(slide+(+d.slide));if(d.goto!=null)turn(+d.goto)
 if(d.filter)change(d.filter,d.val)
 if(d.page)change('p',d.page)
 if(d.thumb!=null){photoPos=+d.thumb;$('#photoArea').innerHTML=view()}
 if(d.photo){photoPos=(photoPos+(+d.photo)+photos.length)%photos.length;lightbox()}
 switch(d.act){
 case 'enlarge': lightbox();break
 case 'close':modal.close();break
 case 'menu':b.setAttribute('aria-expanded',$('#head').classList.toggle('expanded'));break
 case 'share':copy(location.href);break
 case 'search':openDialog(`<h2>搜索产品与案例</h2>${inputbox()}<div id="found">${searchResults()}</div>`);$('input',modal).focus();break
 case 'list':copy('SDC 选材清单\n'+likes.map(k=>{let id=k.slice(1),p=prod(id);return k[0]==='p'?`${p.name} ${p.code} · ${dims(p)}`:`${findCase(id).title} ${location.href.split('#')[0]}#case/${id}`}).join('\n')+`\n咨询 ${tel}`);break
 case 'clear':addCompare('');break
 case 'compare':compareDialog();break
 case 'swap':switchMat('swap');break
 case 'reset':location.hash=page+(page==='products'&&useKey()!=='0'?'?use='+useKey():'');break
 }
})
document.addEventListener('input',({target:b})=>{
 if(b.matches('input[type=search]')){if(modal.open)$('#found').innerHTML=searchResults(b.value);else change('s',b.value,true)}
 if(b.matches('#ratio,.fields input')){estimate();if(b.id==='ratio'){q.set('r',b.value);history.replaceState(null,'','#studio?'+q)}}
})
document.addEventListener('change',({target:b})=>{
 if(b.dataset.narrow)change(b.dataset.narrow,b.value)
 if(b.id==='pageSelect')change('p',b.value)
 if(b.id==='a'||b.id==='b')switchMat(b.id)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')$('#head').classList.remove('expanded')
 let n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(!n||e.target.matches('input,textarea,select'))return
 if(modal.open&&$('.viewer'))$(`[data-photo="${n}"]`)?.click()
 else if(!modal.open&&$('#hero'))turn(slide+n)
})
let touch
document.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch)return
 let dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
  if(e.target.closest('#hero'))turn(slide+Math.sign(dx))
  if(e.target.closest('.viewer'))$(`[data-photo="${Math.sign(dx)}"]`)?.click()
 }
 touch=null
},{passive:true})
let products,projects,groups,scenes,archive,features,lookup,related
const guidance={
 '住宅别墅':'先看从街道到玄关的路线，再看门廊、窗框与主墙的色差。',
 '教育校园':'从操场和走廊两个距离比较墙面，留意不同楼栋如何用色彩区分入口。',
 '医疗诊所':'从道路一侧寻找入口，观察雨棚、门廊和连续窗带怎样引导到访者。',
 '康养福利':'可以从入口和庭院两侧观察檐下亮度，留意长墙如何被分成较短的单元。',
 '商业零售':'观察行人接近时最先看到的墙段，比较展示面与入口背景的明暗。',
 '住宅街区':'沿街比较相邻建筑的屋面、窗框与墙面，观察相近色怎样保留每户的区别。',
 '综合设施':'从远处观察建筑轮廓，再从入口附近核对墙面的纹理尺度。'
}
async function start(){
 const [catalog,list]=await Promise.all(['catalog','gallery'].map(f=>fetch(f+'.json?v=materials26c').then(r=>r.json())))
 ;({products,projects,groups,scenes}=catalog)
 lookup=new Map(products.map(p=>[p.id,p]))
 related=new Map()
 const tags=['','石纹','砖纹','木纹','素色','条纹','混合材质'],pairs=[[],['m2','s1'],['j2','j4'],['g1','t3'],['f1','f3'],['c2','c3'],['t1','m1']]
 const focus=['','观察水平石纹在转角处的连续性，以及阳光下凸起的阴影。','留意砖纹的水平线与窗台是否协调，比较勾缝和窗框的颜色。','从门窗边看木纹的方向，再比较日照下和檐下的颜色。','观察平整墙面与门窗的比例，留意阴影如何改变大面积底色。','对照开口边缘与线条间距，比较远处和近处的节奏。','把主墙和局部的颜色分开看，留意两种纹理在哪里交接。']
 const names=['','石纹立面','砖纹组合','木纹应用','素色墙面','线条与分格','多材质搭配']
 archive=list.gallery.map(([id,i,usage,kind,styles,mapped,extra])=>{
  const src=`gallery/${id}.webp`
  const p={id,src,usage,kind,styles,mapped,sources:[src,...extra.map(j=>`views/${id}-${j}.webp`)],cat:tags[i],title:[styles[0]||usage,names[i]].filter(Boolean).join(' · '),desc:focus[i],tip:guidance[usage]||'可收藏此图，用编号 '+id+' 咨询相近样板。',pids:[...new Set([...mapped,...pairs[i]])].slice(0,Math.max(2,mapped.length))}
  p.subtitle=caseInfo(p)||'建筑外装'
  for(const k of mapped){if(!related.has(k))related.set(k,[]);related.get(k).push(p)}
  return p
 }).sort((a,b)=>Number(amt(b)>1)-Number(amt(a)>1))
 features=list.features.map(p=>({...p,src:p.sources[0],feature:true}))
 for(const p of features)for(const k of p.mapped||[]){if(!related.has(k))related.set(k,[]);related.get(k).push(p)}
 const usesByScene=[null,8,8,10,0,0,0,9,5,5,8,0,9,5,6,10]
 for(const p of projects){
  p.usage=purposes[p.scene?usesByScene[p.scene]:p.id==='211'?6:p.id==='208'?1:0]
 }

 likes=likes.filter(k=>typeof k==='string'&&(k.startsWith('p')?prod(k.slice(1)):findCase(k.slice(1))))
 cmp=cmp.filter(k=>prod(k)).slice(0,3)
 history.scrollRestoration='manual';window.addEventListener('hashchange',render);render()
}
start().catch(e=>{console.error(e);app.innerHTML='<div class="empty">页面加载失败，请刷新后重试。</div>'})

