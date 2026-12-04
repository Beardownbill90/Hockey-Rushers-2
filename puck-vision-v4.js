'use strict';
let puckVisionMatrix=null,puckVisionTrail=[],puckVisionLast=0;
const puckVisionCanvas=document.createElement('canvas');puckVisionCanvas.id='puckVision';puckVisionCanvas.setAttribute('aria-hidden','true');hrGLCanvas.after(puckVisionCanvas);
const pv=puckVisionCanvas.getContext('2d');
function puckScreen(x,y,z=0){
 if(puckVisionMatrix&&hrGLCanvas.style.display!=='none'){
  let m=puckVisionMatrix,X=(x-280)/10,Y=z,Z=(y-740)/10,w=m[3]*X+m[7]*Y+m[11]*Z+m[15],cx=m[0]*X+m[4]*Y+m[8]*Z+m[12],cy=m[1]*X+m[5]*Y+m[9]*Z+m[13];
  if(w<=.01)return{behind:true,x:W/2-cx,y:H/2+cy};return{x:(cx/w*.5+.5)*W,y:(.5-cy/w*.5)*H,scale:Math.max(.4,Math.min(1.4,64/w))};
 }
 let q=project(x,y,z*10);return{x:q.x,y:q.y,scale:Math.max(.4,Math.min(1.4,q.s||1))};
}
function renderPuckVision(){
 let active=iceActive&&(state==='play'||state==='ready')&&!cinematicMode&&faceoffTimer<=0;
 puckVisionCanvas.style.display=active?'block':'none';if(!active||!pv)return;
 let ratio=Math.min(devicePixelRatio||1,2),w=Math.round(W*ratio),h=Math.round(H*ratio);if(puckVisionCanvas.width!==w||puckVisionCanvas.height!==h){puckVisionCanvas.width=w;puckVisionCanvas.height=h}
 pv.setTransform(ratio,0,0,ratio,0,0);pv.clearRect(0,0,W,H);
 let point=firstPersonPuckPoint(),q=puckScreen(point.x,point.y,.25);
 if(control&&!control.dead&&!firstPersonActive()){let c=puckScreen(control.x,control.y,.1);if(!c.behind&&c.x>6&&c.x<W-6&&c.y>6&&c.y<H-6){pv.beginPath();pv.arc(c.x,c.y,7,0,Math.PI*2);pv.lineWidth=1.5;pv.strokeStyle=holder===control?'#22e5ce':'#3b9dff';pv.stroke()}}
 if(q.behind||q.x<4||q.x>W-4||q.y<4||q.y>H-4)return;
 pv.beginPath();pv.arc(q.x,q.y,4,0,Math.PI*2);pv.lineWidth=1.25;pv.strokeStyle='#ffda38';pv.stroke();
}
const visionDraw=draw;draw=function(){visionDraw();renderPuckVision()};
const visionHud=iceHud;iceHud=function(){visionHud();if(!careerInGame&&iceActive&&holder){let el=$('bcPossession'),name=holder.stats?.name||'Player',text=(holder.side===0?'YOUR':'OPPONENT')+' PUCK · #'+holder.number+' '+name;if(el.textContent!==text)el.textContent=text}};hud=iceHud;
