//below is a javascript: link Website Editor
javascript: (function(){
/* ========= NAME ========= */
var EDITOR_NAME='edit.exe';

/* ========= STATE ========= */
var MODE='select';
var TOOLBAR_ID='__editexe_toolbar';

/* ========= EDIT MODE ========= */
document.designMode='on';

/* ========= TOOLBAR CHECK ========= */
function isToolbarTarget(t){
return t && (t.id===TOOLBAR_ID || t.closest('#'+TOOLBAR_ID));
}

/* ========= BLOCK NAVIGATION (PAGE ONLY) ========= */
document.addEventListener('click',function(e){
if(isToolbarTarget(e.target)) return;
var t=e.target.closest('a,button,form,input[type=submit]');
if(t && MODE!=='select'){
e.preventDefault();
e.stopPropagation();
}
},true);

/* ========= DRAG SYSTEM ========= */
var dragEl=null,offX=0,offY=0,origZ='';

document.addEventListener('mousedown',function(e){
if(MODE!=='drag')return;
if(isToolbarTarget(e.target))return;

dragEl=e.target;
var r=dragEl.getBoundingClientRect();
offX=e.clientX-r.left;
offY=e.clientY-r.top;
origZ=dragEl.style.zIndex||'';

dragEl.style.position='absolute';
dragEl.style.left=(r.left+window.scrollX)+'px';
dragEl.style.top =(r.top +window.scrollY)+'px';
dragEl.style.zIndex=origZ;

e.preventDefault();
},true);

document.addEventListener('mousemove',function(e){
if(!dragEl||MODE!=='drag')return;
dragEl.style.left=(e.pageX-offX)+'px';
dragEl.style.top =(e.pageY-offY)+'px';
});

document.addEventListener('mouseup',function(){dragEl=null;});

/* ========= DRAW CANVAS ========= */
var canvas=document.createElement('canvas');
canvas.id='__editexe_canvas';
canvas.width=document.documentElement.scrollWidth;
canvas.height=document.documentElement.scrollHeight;
canvas.style.position='absolute';
canvas.style.top='0';
canvas.style.left='0';
canvas.style.zIndex='2147483646';
canvas.style.pointerEvents='none';
document.body.appendChild(canvas);

var ctx=canvas.getContext('2d');
var drawing=false,color='#ff0000',size=3;

document.addEventListener('mousedown',function(e){
if(MODE!=='draw')return;
if(isToolbarTarget(e.target))return;
drawing=true;
ctx.beginPath();
ctx.moveTo(e.pageX,e.pageY);
e.preventDefault();
});

document.addEventListener('mousemove',function(e){
if(!drawing||MODE!=='draw')return;
ctx.lineTo(e.pageX,e.pageY);
ctx.strokeStyle=color;
ctx.lineWidth=size;
ctx.lineCap='round';
ctx.stroke();
});

document.addEventListener('mouseup',function(){drawing=false;});

/* ========= TOOLBAR ========= */
var bar=document.createElement('div');
bar.id=TOOLBAR_ID;
bar.style.position='fixed';
bar.style.top='20px';
bar.style.right='0';
bar.style.background='#111';
bar.style.color='#0f0';
bar.style.font='12px monospace';
bar.style.padding='8px';
bar.style.zIndex='2147483647';
bar.style.borderRadius='6px 0 0 6px';
bar.innerHTML=
'<b>'+EDITOR_NAME+'</b><br>'+
'<button id="m_sel">Select</button> '+
'<button id="m_drag">Drag</button> '+
'<button id="m_draw">Draw</button><br><br>'+
'Color <input type="color" id="col" value="#ff0000"><br>'+
'Size <input type="range" id="sz" min="1" max="20" value="3"><br>'+
'<button id="clr">Clear Draw</button>';
document.body.appendChild(bar);

/* ========= MODE SWITCH ========= */
function setMode(m){
MODE=m;
if(m==='select'){
setTimeout(function(){document.body.focus();},0);
}
}

document.getElementById('m_sel').onclick=function(){setMode('select');};
document.getElementById('m_drag').onclick=function(){setMode('drag');};
document.getElementById('m_draw').onclick=function(){setMode('draw');};

document.getElementById('col').oninput=function(e){color=e.target.value;};
document.getElementById('sz').oninput=function(e){size=e.target.value;};
document.getElementById('clr').onclick=function(){
ctx.clearRect(0,0,canvas.width,canvas.height);
};

alert(EDITOR_NAME+' loaded\nSelect | Drag | Draw');
})();
