import {touchLabelKo} from './ko-ui.js'

// Touch uses the normal game actions. Only movement & camera are analog.
// Each pointer owns a set of keys so the boost button and stick can overlap.
const glyphs={
 Pause:'M8 5v14M16 5v14',Lift:'M5 11l7-7 7 7M5 19l7-7 7 7',
 Lower:'M5 5l7 7 7-7M5 13l7 7 7-7',Boost:'M3 19 12 3l9 16-9-5zm9-16v11',
 Strike:'M4 13V7l4-1 1-3 4 1 4 2 3 3-3 6-4 5H7l-4-7 4-2 5 1M9 5l-1 5m5-6-1 6m5-4-1 5',
 Flip:'M6 17c-4-8 9-16 13-9 4 8-11 13-14 3M5 6v5h5',
 Loop:'M4 20c19-2 17-17 8-17-10 0-9 14 8 17m-3-5 3 5-5 1',
 Dash:'M7 5l7 7-7 7m7-14 7 7-7 7M2 12h5',Dive:'M5 4l7 16 7-16-7 4z',
 Drift:'M4 8q2-5 6-3l11 6-11 5q-5 3-6 0M3 12h11M3 20h8',
 Reverse:'M6 20v-9a6 6 0 0 1 12 0v5m-4-4 4 4 4-4',
 Dodge:'M7 7 3 12l4 5m10 0 4-5-4-5M3 12h18',
 Grab:'M5 11V5m4 5V3m4 7V4m4 7V6M5 9v5q1 7 7 7t9-10l-4 3',
 Pier:'M3 15h18M6 20l6-9 6 9M12 3a7 7 0 1 1-.01 0M12 3v7l6 3M6 13l6-3'
}
function button([action,label,icon=label,id='']){
 const graphic=glyphs[icon]?'<path d="'+glyphs[icon]+'"/>':'<use href="#i-'+icon+'"/>'
 const text=touchLabelKo(label)
 return '<button type="button" aria-label="'+text+'" data-touch="'+action+'" data-meter="'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+graphic+'</svg><span>'+text+'</span></button>'
}
const back=['@main','Back','x']
const banks={
 main:[
  ['ShiftLeft','Boost'],['KeyC','Lower'],['Space','Lift'],
  ['@moves','Moves','run'],['KeyJ','Strike'],['Laser','Beam','lasers'],
  ['@skills','Skills','all'],['KeyK','Guard','badge'],['Fire','Pulse','pulse']
 ],
 skills:[
  ['Digit1','Core','core','coreSkill'],['Digit2','Salvo','swarm','swarmSkill'],['Digit3','Flame','fire','burnSkill'],
  ['Digit4','Sweep','sweep','sweepSkill'],['Digit5','Shield','field','fieldSkill'],['Digit6','Tether','tether','tetherSkill'],
  back,['KeyQ','Shock','shock','burst'],['KeyX','Rift','fracture','rift']
 ],
 moves:[
  ['KeyU','Loop'],['KeyV','Flip'],['KeyZ','Reverse'],
  back,['KeyB','Dash'],['KeyE','Dive'],
  ['@tactics','Tactics','gate'],['AltLeft','Drift'],['KeyF','Flight','flight']
 ],
 tactics:[
  ['KeyI','Tower','home'],['KeyG','Pier'],['KeyT','Grab'],
  ['Tab','Focus','pulse'],['KeyL','Dodge'],['KeyJ','Strike'],
  back,['KeyK','Guard','badge'],['KeyE','Dive']
 ]
}
function interface33(){
 const panel=document.createElement('section')
 panel.id='touch33'
 panel.setAttribute('aria-label','터치 조작')
 panel.innerHTML='<div id="stick33" hidden><i></i></div>'+button(['Pause','Pause'])+
   Object.entries(banks).map(([name,list])=>'<div data-bank="'+name+'">'+list.map(button).join('')+'</div>').join('')
 document.body.append(panel)
 return panel
}

function touchHelp(enabled){
 const dialog=document.createElement('dialog')
 dialog.id='touchHelp33'
 dialog.setAttribute('aria-labelledby','touchTitle33')
 dialog.innerHTML='<form method="dialog"><button aria-label="닫기" value="close"><svg><use href="#i-x"/></svg></button>'+
   '<h2 id="touchTitle33">터치 조작</h2>'+
   '<p><b>이동</b> 화면 왼쪽 아무 곳에서나 드래그하세요. 스틱을 원 밖으로 곧게 밀고 유지하면 타워에서 발사합니다. 조금 당기면 부스트가 꺼집니다.</p>'+
   '<p><b>조준</b> 화면 오른쪽을 밀어 시점을 바꾸세요. 공격 버튼을 누른 채 끌어서 조준할 수도 있습니다. 상승을 길게 누르면 이륙하고 하강을 길게 누르면 착륙합니다.</p>'+
   '<p><b>특수기</b> 버튼을 눌러 8가지 기술을 사용하세요. 화염이나 견인은 길게 누르세요. 뒤로 버튼을 누르면 기본 공격으로 돌아갑니다.</p>'+
   '<p><b>기동</b> 옆으로 조종하며 회전을 눌러 배럴 롤을 하세요. 고도가 충분하면 루프를 시도하세요. 전술 메뉴에서 조준 고정, 회피, 들기, 이동을 할 수 있습니다.</p>'+
   '<p><b>메리디언</b> 일시 정지 메뉴에서 메리디언을 눌러 공중 기지로 이동하세요. 비행 갑판을 방어하거나 도시로 돌아갈 수 있습니다.</p>'+
   '<p><b>침공</b> 중계기 6개를 파괴하세요. 코어 체력이 50%가 되면 방벽이 복구됩니다. 새 중계기 3개를 부순 뒤 코어를 마무리하세요.</p>'+
   '<p><b>격납고와 부두</b> 드래그하여 슈트를 돌리세요. 격납고에서 슈트를 눌러 선택합니다. 놀이기구 입구에서는 화면의 안내를 눌러 타거나 내립니다.</p>'+
   '<button value="manual">비행 교본과 연습 <svg><use href="#i-chev"/></svg></button></form>'
 document.body.append(dialog)
 const help=document.getElementById('help')
 // Keep the existing practice menu available even in touch layout.
 help.addEventListener('click',e=>{
   if(!enabled()||!e.isTrusted)return
   e.stopImmediatePropagation()
   dialog.returnValue=''
   dialog.showModal()
 },true)
 dialog.addEventListener('close',()=>{if(dialog.returnValue==='manual')help.click()})
}

export function touch33({canvas,mode,aim,shoot,pause,riding,dead,options}){
 const body=document.body, panel=interface33(),stick=panel.querySelector('#stick33')
 const pointers=new Map(),held=new Map(),hardware=new Set()
 let side=0,forward=0,enabled=false,stickPointer=null
 function enable(value){
   if(enabled===value)return
   enabled=value
   body.classList.toggle('touch33',value)
   if(!value)clear()
 }
 enable(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&!matchMedia('(hover:hover)').matches)
 touchHelp(()=>enabled)
 const controls=[...panel.querySelectorAll('[data-meter]:not([data-meter=""])')].map(b=>[b,document.getElementById(b.dataset.meter)])
 const meters=new MutationObserver(refresh)
 function refresh(){
   for(const [b,src] of controls){
     const val=src.lastElementChild.textContent
     const caption=val.includes('.')?val:b.getAttribute('aria-label')
     if(b.lastElementChild.textContent!==caption)b.lastElementChild.textContent=caption
     b.classList.toggle('charged',src.classList.contains('hot'))
   }
 }
 function bank(name){
   meters.disconnect()
   for(const el of panel.querySelectorAll('[data-bank]'))el.hidden=el.dataset.bank!==name
   if(name==='skills'){
     for(const [,src] of controls)meters.observe(src,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})
     refresh()
   }
 }
 bank('main')
 function send(code,on){
   if(code==='Fire'||code==='Laser')shoot(code==='Fire'?0:2,on)
   else if(!hardware.has(code))window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true,cancelable:true}))
 }
 function key(p,code,on){
   if(p.codes.has(code)===on)return
   const count=held.get(code)||0
   if(on){
     p.codes.add(code);held.set(code,count+1)
     if(!count)send(code,true)
   }else{
     p.codes.delete(code)
     if(count>1)held.set(code,count-1)
     else{held.delete(code);send(code,false)}
   }
 }
 function release(id){
   const p=pointers.get(id)
   if(!p)return
   pointers.delete(id)
   if(p===stickPointer){stickPointer=null;side=forward=0;stick.hidden=true}
   for(const code of p.codes)key(p,code,false)
   if(p.button&&![...pointers.values()].some(other=>other.button===p.button))p.button.classList.remove('held')
 }
 function clear(){
   for(const id of pointers.keys())release(id)
   bank('main')
 }
 function moveStick(p,dx,dy){
   const d=Math.hypot(dx,dy),reach=Math.min(1,d/p.radius)
   const strength=Math.max(0,(reach-.13)/.87)/(d||1)
   side=dx*strength;forward=-dy*strength
   const k=reach*p.radius/(d||1)
   stick.firstElementChild.style.transform='translate('+dx*k+'px,'+dy*k+'px)'
   for(const [code,value] of [['KeyA',-side],['KeyD',side],['KeyW',forward],['KeyS',-forward]]){
     key(p,code,value>(p.codes.has(code)?.15:.28))
   }
   const boost=forward>.65&&d>p.radius*(p.codes.has('ShiftLeft')?1:1.27)
   stick.classList.toggle('boost',boost)
   key(p,'ShiftLeft',boost)
 }
 function down(e){
   if(e.pointerType==='mouse'){
     if(e.isTrusted&&!pointers.size)enable(false)
     return
   }
   if(e.pointerType!=='touch'&&e.pointerType!=='pen')return
   enable(true)
   if(mode()!=='play'||dead())return
   const target=e.target
   const button=target.closest('#touch33 button')
   const ride=target.closest('#ride')
   if(!button&&!ride&&target!==canvas)return
   e.preventDefault()
   const action=button?.dataset.touch
   const node=button||ride||canvas
   if(action==='Pause'){pause();return}
   if(action?.startsWith('@')){bank(action.slice(1));return}
   if(ride){
     const code=target.closest('#rideChoice')?'KeyY':'Enter'
     send(code,true);send(code,false)
     return
   }
   const p={x:e.clientX,y:e.clientY,button,codes:new Set()}
   pointers.set(e.pointerId,p)
   node.setPointerCapture(e.pointerId)
   if(action){
     button.classList.add('held')
     key(p,action,true)
   }else if(!riding()&&p.x<innerWidth*.5&&!stickPointer){
     stickPointer=p
     stick.style.left=p.x+'px';stick.style.top=p.y+'px'
     stick.hidden=false
     p.radius=stick.offsetWidth*.5
     moveStick(p,0,0)
   }
 }
 function move(e){
   const p=pointers.get(e.pointerId)
   if(!p)return
   if(mode()!=='play'||dead()){clear();return}
   const dx=e.clientX-p.x,dy=e.clientY-p.y
   if(p===stickPointer){moveStick(p,dx,dy);return}
   p.x=e.clientX;p.y=e.clientY
   const opts=options(),scale=Math.min(3.9,2200/innerWidth)*(opts.sensitivity||1)
   aim(dx*scale,dy*scale*(opts.invertY?-1:1))
 }
 window.addEventListener('pointerdown',down,{capture:true,passive:false})
 window.addEventListener('pointermove',move,true)
 for(const name of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(name,e=>release(e.pointerId),true)
 window.addEventListener('keydown',e=>{if(e.isTrusted)hardware.add(e.code)},true)
 window.addEventListener('keyup',e=>{if(e.isTrusted)hardware.delete(e.code)},true)
 window.addEventListener('resize',clear)
 window.addEventListener('orientationchange',clear)
 window.addEventListener('blur',()=>{hardware.clear();clear()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){hardware.clear();clear()}})
 // Prevent touch-generated mouse fallback from firing a second shot or turning the view.
 for(const type of ['mousemove','mousedown','mouseup']){
   window.addEventListener(type,e=>{if(enabled&&e.sourceCapabilities?.firesTouchEvents&&mode()==='play')e.stopImmediatePropagation()},true)
 }
 return {get side(){return side},get forward(){return forward},get enabled(){return enabled},down:code=>held.has(code),clear}
}
