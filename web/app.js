const $ = id => document.getElementById(id);

const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const codes='.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----.'.split(' ');
let decode=false;
function render(){
 const raw=$('msg').value.trim().toUpperCase();
 const answer=decode ? raw.split('/').map(w=>w.trim().split(/\s+/).map(c=>letters[codes.indexOf(c)]||'?').join('')).join(' ')
 : raw.split(/\s+/).map(w=>Array.from(w,c=>codes[letters.indexOf(c)]||'?').join(' ')).join(' / ');
 $('result').replaceChildren(...(!raw?[]:decode?[answer]:answer.split(' ').flatMap((code,i)=>{const span=document.createElement('span');span.textContent=code;return i?[' ',span]:[span]})));
 const counts=new Map();
 for(const word of (decode?answer:raw).match(/[A-Z0-9]+/g)||[]) counts.set(word,(counts.get(word)||0)+1);
 $('stats').textContent=raw?(answer.includes('?')?'? marks an unknown symbol':Array.from(counts,([word,n])=>word+' × '+n).join('  ·  ')):'';
}
$('msg').oninput=render;
$('swap').onclick=()=>{
 decode=!decode;
 $('mode').textContent=decode?'Morse code':'Plain text';
 $('to').textContent=decode?'Plain text':'Morse code';
 $('msg').value=$('result').textContent;
 render();
};
render();
