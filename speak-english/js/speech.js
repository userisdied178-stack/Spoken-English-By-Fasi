const Speech={
 canSpeak:'speechSynthesis' in window,
 SR:window.SpeechRecognition||window.webkitSpeechRecognition,
 speak(t,rate=1){if(!this.canSpeak)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate;speechSynthesis.speak(u)},
 listen(ok,fail){if(!this.SR)return fail('Voice input is not supported here. Please type your answer.');
  try{const r=new this.SR();r.lang='en-US';r.interimResults=false;r.onresult=e=>ok(e.results[0][0].transcript);r.onerror=()=>fail('Could not hear you (voice may need internet). Please type.');r.start()}catch(e){fail('Please type your answer.')}}
};
