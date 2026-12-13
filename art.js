// Logical pixels keep the illustration sharp at every display density.
const c=document.querySelector('canvas'), g=c.getContext('2d')
const ink='#172e32',deep='#347273',shadow='#52aaa1',mint='#86dacf',light='#b0f1df',white='#e3fff1',pink='#ff858b',red='#ce525b'
function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
function line(x,y,X,Y,color,w=1){
 const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let i=0;i<=n;i++)box(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w,color)
}
function path(points,color,w){for(let i=2;i<points.length;i+=2)line(...points.slice(i-2,i+2),color,w)}
function rect(x,y,w,h,r,color){
 box(x+r,y,w-2*r,h,color);box(x,y+r,w,h-2*r,color)
 if(r>1)box(x+1,y+1,w-2,h-2,color)
 if(r>3)box(x+2,y,w-4,h,color)
}
function star(x,y,s,color){
 for(let i=-s;i<=s;i++){const j=Math.floor((s-Math.abs(i))**2/(s*1.7));box(x-j,y+i,2*j+1,1,color)}
}
function draw(blink=false){
 g.clearRect(0,0,172,138)
 rect(10,112,152,7,3,'#c9e9df');rect(35,118,99,8,3,'#d7efe5')
 rect(49,109,96,8,3,'#81bbae')
 // mouse cord
 path([117,98,142,98,149,94,155,94,159,98,159,103,154,108,144,108,139,112],ink,2)
 // case
 rect(51,25,82,72,3,ink);rect(53,27,78,67,2,shadow)
 rect(51,26,79,56,2,mint);box(105,27,24,2,light)
 path([109,26,128,26,132,30],ink,2)
 for(let i=0;i<6;i++)box(114+i*3,39,1,18,deep)
 box(112,79,19,2,shadow);box(112,85,19,1,deep)
 rect(46,94,80,7,2,ink);box(48,95,74,4,deep)
 rect(37,25,76,72,3,ink);rect(39,27,72,68,2,light)
 box(41,27,67,2,white);box(39,29,2,64,white);box(109,30,2,64,mint)
 box(41,93,68,2,shadow)
 rect(44,32,62,47,3,deep);rect(45,33,61,46,3,white)
 rect(46,34,59,44,3,ink);rect(48,36,55,40,3,'#203c40')
 rect(50,38,51,36,3,'#142d32')
 for(let i=41;i<73;i+=3)box(51,i,49,1,'#193337')
 path([51,45,51,42,54,39,62,39],'#49716e',2)
 for(let x of [62,86]){rect(x,blink?55:49,4,blink?2:9,1,light);box(x-2,60,7,2,pink)}
 path([71,60,71,62,73,64,78,64,80,62,80,60],light,2)
 rect(46,84,7,6,1,ink);box(47,85,5,3,pink)
 for(let i=0;i<4;i++)box(57+i*3,84,1,6,deep)
 box(79,84,25,3,ink);box(81,87,21,1,white);box(99,89,5,2,deep)
 // terracotta pot and succulent
 for(let [x,y,X,Y] of [[23,91,14,74],[23,91,23,66],[24,91,33,75]]){
 line(x-3,y-3,X-3,Y-3,ink,7);line(x-1,y-2,X-1,Y-2,shadow,4);line(x-2,y-1,X-2,Y-1,light,2)}
 rect(11,90,25,8,1,ink);rect(13,96,21,17,3,ink)
 box(15,97,17,12,red);box(17,108,13,3,red);box(15,99,13,9,pink);box(17,107,11,4,pink);box(13,92,21,4,pink);box(14,92,16,1,'#ffcec1');box(17,100,2,6,'#ffc6ac')
 // keyboard
 for(let i=0;i<13;i++){let x=47-i;box(x,102+i,68+i,6,ink);box(x+2,104+i,64+i,2,mint)}
 box(37,116,76,2,deep)
 for(let j=0;j<4;j++)for(let i=0;i<11;i++){
 let x=49-j*3+i*6,y=104+j*3
 box(x,y,5,3,deep);box(x,y,5,2,i===10&&j===2?pink:white)}
 box(57,113,28,2,light)
 rect(130,111,21,10,3,ink);rect(132,112,17,7,2,shadow);rect(133,112,14,5,2,light);box(140,112,1,3,ink)
 // floating heart
 ;['01100110','12211221','13222221','12222221','01222210','00122100','00011000'].forEach((row,j)=>[...row].forEach((v,i)=>{if(+v)box(124+i*2,5+j*2,2,2,[null,ink,pink,'#ffdbcd'][v])}))
 for(let t of [[25,34,6,shadow],[37,12,3,pink],[11,54,2,deep],[148,53,6,pink],[158,73,3,deep],[146,83,2,shadow],[56,15,2,deep],])star(...t)
}
draw()
c.addEventListener('pointerenter',()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){draw(true);setTimeout(()=>draw(),220)}})
