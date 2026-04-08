self.addEventListener('install',e=>{self.skipWaiting();});
function closeSettings(){
 document.getElementById('settingsModal').style.display='none';
}
document.getElementById('settingsBtn').onclick=()=>{
 document.getElementById('settingsModal').style.display='block';
}

function toggleLang(){
 let lang = localStorage.getItem('lang') || 'ru';
 lang = lang === 'ru' ? 'en' : 'ru';
 localStorage.setItem('lang', lang);
 location.reload();
}

function showLevelUp(text="+1"){
 const el = document.createElement("div");
 el.innerText = text;
 el.style.position="absolute";
 el.style.fontSize="40px";
 el.style.color="gold";
 el.style.animation="pop 1s ease-out";
 document.getElementById("levelUpContainer").appendChild(el);
 setTimeout(()=>el.remove(),1000);
}
