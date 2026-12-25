/* JORJ-DOS listens for Shift+Esc, and for the mouse in the top left corner, to take you back to the prompt.
   Every game in PlaySomething! runs in a frame of its own, so this passes both on from there.
   On a phone the Back to DOS button is always up, right over a game's Home button: it steps aside until you are home again.
   Produced by Jack Orville Rose Jr */
(function(){
if(window===top||!/[?&]library=dos\b/.test(location.search))return;
document.addEventListener('load',function(e){var f=e.target,w;if(!f||f.tagName!=='IFRAME')return;try{w=f.contentWindow;w.document}catch(x){return}
 w.addEventListener('keydown',function(k){if(k.key!=='Escape'||!k.shiftKey)return;k.preventDefault();k.stopImmediatePropagation();dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',shiftKey:true,bubbles:true,cancelable:true}))},true);
 w.addEventListener('pointermove',function(m){if(m.clientX<190&&m.clientY<90)dispatchEvent(new PointerEvent('pointermove',{clientX:m.clientX,clientY:m.clientY}))},true)},true);
if(!matchMedia('(pointer:coarse)').matches)return;
var was=null;function out(hide){if(hide===was)return;was=hide;try{var b=parent.document.getElementById('out');if(b)b.style.visibility=hide?'hidden':''}catch(e){}}
setInterval(function(){out([].some.call(document.querySelectorAll('iframe.gfr'),function(f){return f.offsetWidth>0}))},250);addEventListener('pagehide',function(){out(false)});
})();
