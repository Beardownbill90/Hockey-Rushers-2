'use strict';
let homeFogStart=-Infinity;
function homeFogActive(){return iceActive&&!championshipActive&&(state==='play'&&faceoffTimer>0||state==='final'&&cinematicMode==='postgame')&&performance.now()-homeFogStart<5400}
const fogGoal=scoreGoal;
scoreGoal=function(side){let home=exhibitionMode?0:(leagueGame?.homeTeam??userPair()?.[0]??0);if(side===(home===0?0:1))homeFogStart=performance.now();else homeFogStart=-Infinity;fogGoal(side)};
const fogNew=newMatch;newMatch=function(){homeFogStart=-Infinity;fogNew()};
