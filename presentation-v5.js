'use strict';
let homeEntrance=false,entranceStart=0,entranceCrowdPlayed=false;let cinematicMode='',cinematicTimer=0,cinematicUntil=0,camMode='Broadcast',camEye=null,camAt=null;
function displayPresentation(mode,seconds){clearTimeout(cinematicTimer);cinematicMode=mode;cinematicUntil=performance.now()+seconds*1000;let el=$('hrPresentation');el.classList.add('show');el.dataset.mode=mode;let home=broadcastTeam(0),away=broadcastTeam(1);$('hrPresTitle').textContent=mode==='pregame'?'TONIGHT ON THE ICE':mode==='postgame'?'FINAL SCORE':'GOAL CELEBRATION';$('hrPresMeta').textContent=mode==='pregame'?(venueBrand()?.stadium?.name||'Hockey Rush Arena'):mode==='postgame'?(youScore>cpuScore?home.name+' WINS':away.name+' WINS'):$('goalTeam').textContent;$('hrPresScore').textContent=mode==='pregame'?home.abbr+'  VS  '+away.abbr:home.abbr+' '+youScore+' – '+cpuScore+' '+away.abbr;$('hrSkip').textContent=mode==='pregame'?'SKIP INTRO':mode==='postgame'?'CONTINUE':'SKIP CELEBRATION';cinematicTimer=setTimeout(()=>finishPresentation(),seconds*1000)}
function finishPresentation(){let mode=cinematicMode;homeEntrance=false;clearTimeout(cinematicTimer);cinematicMode='';$('hrPresentation').classList.remove('show');if(mode==='pregame'&&state==='ready'){$('presnap').style.display='flex';}if(mode==='goal'&&state==='play'&&faceoffTimer>3){faceoffTimer=3;$('goalBroadcast').classList.remove('show')} }
$('hrSkip').onclick=finishPresentation;
const hrNewMatch=newMatch;newMatch=function(){hrNewMatch();if(state==='ready'){$('presnap').style.display='none';const pair=typeof userPair==='function'?userPair():null;homeEntrance=exhibitionMode||(leagueGame?.homeTeam??pair?.[0]??0)===0;entranceStart=performance.now();entranceCrowdPlayed=false;displayPresentation('pregame',homeEntrance?15:5);$('hrPresentation').classList.toggle('home-entrance',homeEntrance)}};
const hrSnap=snap;snap=function(){if(cinematicMode==='pregame'){finishPresentation();return}hrSnap()};
const hrGoalPresentation=scoreGoal;scoreGoal=function(side){hrGoalPresentation(side);if(state==='final'&&!championshipActive&&cinematicMode!=='postgame')displayPresentation('postgame',6);else if(state==='play'&&faceoffTimer>0)displayPresentation('goal',2.6)};
const hrMenuPresentation=mainMenu;mainMenu=function(){finishPresentation();hrMenuPresentation()};
function entranceTime(){return (performance.now()-entranceStart)/1000}
function hrCamera(aspect){let mobile=aspect<1,goal=cinematicMode==='goal'||faceoffTimer>0&&celebratingSide>=0,at=[0,0,0],eye=mobile?[0,115,150]:[0,105,123],fov=mobile?58:53;
 if(cinematicMode==='pregame'&&homeEntrance){let t=entranceTime();if(t<4){eye=[6,7,14];at=[0,3,0];fov=mobile?65:52}else if(t<8){eye=[0,13,25+(t-4)*3];at=[0,3,5+(t-4)*3];fov=mobile?65:55}else if(t<12){eye=[mobile?20:40,12,78];at=[0,3,35];fov=mobile?65:58}else{eye=mobile?[0,115,150]:[0,105,123];at=[0,0,0];fov=mobile?58:53}camEye=eye;camAt=at;return{eye,at,fov}}else if(cinematicMode==='pregame'){let t=1-(cinematicUntil-performance.now())/5000;eye=[Math.sin(t*2.1)*27,58+t*44,150];at=[0,2,-8];fov=mobile?62:55}
 else if(cinematicMode==='postgame'){eye=[35,70,125];at=[0,2,0]}
 else if(goal){let z=celebratingSide===0?-50:50;at=[0,2,z*.65];eye=[mobile?14:30,62,z+100];fov=mobile?63:50}
 else if(camMode==='Overhead'){eye=[0,190,35];fov=mobile?52:48}
 else if(camMode==='High Broadcast'){eye=[14,160,120];fov=mobile?52:47}
 else if(camMode==='Wide Arena'){eye=[0,145,205];fov=mobile?64:58}
 else if(camMode==='Ice Level'){let z=(control?.y||740)-740;at=[0,3,z*.008];eye=[0,42,155+z*.008];fov=mobile?67:57}
 else if(camMode==='Corner'){eye=[mobile?38:78,80,140];at=[0,0,0];fov=mobile?64:53}
 else if(camMode==='Bench Side'){eye=[mobile?44:108,95,110];at=[0,0,0];fov=mobile?65:54}
 else if(camMode==='Follow'&&control){let x=(control.x-280)/10,z=(control.y-740)/10;at=[x*.55,0,z*.6];eye=[x*.45,mobile?88:78,z*.6+(mobile?123:105)];fov=mobile?62:55}
 else{let z=(puck.y-740)/10,x=(puck.x-280)/10;at=[x*.12,0,z*.18];eye=[x*.10,mobile?115:105,(mobile?150:123)+z*.18]}
 if(!camEye){camEye=eye;camAt=at}else{camEye=camEye.map((v,i)=>v+(eye[i]-v)*.075);camAt=camAt.map((v,i)=>v+(at[i]-v)*.075)}return{eye:camEye,at:camAt,fov}}
$('hrCameraBtn').onclick=()=>{let modes=['Broadcast','Follow','Overhead','High Broadcast','Wide Arena','Ice Level','Corner','Bench Side'];camMode=modes[(modes.indexOf(camMode)+1)%modes.length];$('hrCameraBtn').textContent='CAM: '+camMode.toUpperCase()};

function entranceStage(){if(!homeEntrance||cinematicMode!=='pregame')return;let t=entranceTime(),team=broadcastTeam(0);let label=t<4?'LOCKER ROOM · TEAM HUDDLE':t<8?'PLAYER TUNNEL · THE WALKOUT':t<12?'HOME ICE · MAKE SOME NOISE':'TONIGHT’S MATCHUP';if($('hrPresTitle').textContent!==label)$('hrPresTitle').textContent=label;$('hrPresMeta').textContent=t<12?team.name.toUpperCase():(venueBrand()?.stadium?.name||'Hockey Rush Arena');if(t>=8&&!entranceCrowdPlayed){entranceCrowdPlayed=true;try{crowdSound('goal',0)}catch{}}}

let lastGoalSide=-1;
const blackoutGoal=scoreGoal;scoreGoal=function(side){lastGoalSide=side;blackoutGoal(side)};
function homeGoalBlackout(){let home=exhibitionMode?0:(leagueGame?.homeTeam??(typeof userPair==='function'?userPair()?.[0]:0)??0),side=faceoffTimer>0?celebratingSide:lastGoalSide;return (faceoffTimer>0&&celebratingSide>=0||cinematicMode==='postgame')&&side===(home===0?0:1)}
const blackoutDraw=draw;draw=function(){document.body.classList.toggle('home-goal-blackout',iceActive&&homeGoalBlackout());blackoutDraw()};
