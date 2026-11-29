const Store=(()=>{const K='speakeasy_v1';let d={};try{d=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
d=Object.assign({level:1,xp:0,streak:0,last:'',done:{},notes:''},d);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
const iso=t=>new Date(t).toISOString().slice(0,10);
function add(xp){d.xp+=xp;const t=iso(Date.now());if(d.last!==t){d.streak=d.last===iso(Date.now()-864e5)?d.streak+1:1;d.last=t}save()}
return{d,save,add}})();
