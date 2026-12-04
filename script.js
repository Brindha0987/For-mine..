// /* ═══════════════════════════════════════════
//    BIRTHDAY SURPRISE — script.js
//    Brindha ❤️ Deeban
// ═══════════════════════════════════════════ */

// /* ── 0. MOBILE SCROLL FIX + BLACK CONTINUE TEXT (injected styles) ── */
// (function(){
//   const st=document.createElement('style');
//   st.textContent=`
//     .screen{overscroll-behavior:contain;touch-action:pan-y}
//     .screen-content{margin:auto}
//     @media(max-width:480px){.letter-scroll{max-height:none!important}}
//     #letter-next-btn{color:#000!important;font-weight:600}
//   `;
//   document.head.appendChild(st);
// })();

// /* ── 1. ROSE PETALS ── */
// (function(){
//   const c = document.getElementById('petals');
//   const sym = ['🌸','🌺','✿','❋','🌷','❤'];
//   const n = window.innerWidth < 480 ? 9 : 15;
//   for(let i=0;i<n;i++){
//     const p = document.createElement('div');
//     p.className='petal';
//     p.textContent=sym[Math.floor(Math.random()*sym.length)];
//     const sz=0.65+Math.random()*.8, lf=Math.random()*100,
//           dl=Math.random()*14, dr=9+Math.random()*10;
//     p.style.cssText=`left:${lf}%;font-size:${sz}rem;animation-duration:${dr}s;animation-delay:${dl}s;`;
//     c.appendChild(p);
//   }
// })();

// /* ── 2. DAY DROPDOWN ── */
// const monthSel=document.getElementById('month-select');
// const daySel=document.getElementById('day-select');
// const daysInMonth=m=>[0,31,29,31,30,31,30,31,31,30,31,30,31][m]||31;

// monthSel.addEventListener('change',()=>{
//   const m=parseInt(monthSel.value), prev=daySel.value;
//   daySel.innerHTML='<option value="">── Day ──</option>';
//   if(m) for(let d=1;d<=daysInMonth(m);d++){
//     const o=document.createElement('option');
//     o.value=d;o.textContent=d;daySel.appendChild(o);
//   }
//   if(prev) daySel.value=prev;
// });

// /* ── 3. SCREEN NAV ── */
// let cur=1;
// function goToScreen(n){
//   const from=document.getElementById(`screen-${cur}`);
//   const to=document.getElementById(`screen-${n}`);
//   from.classList.add('exit');
//   setTimeout(()=>{
//     from.classList.remove('active','exit');
//     to.classList.add('active');
//     cur=n;
//     if(n===5) initFinale();
//   },700);
// }

// /* ── 4. DATE VALIDATION ── */
// function validateDate(){
//   const m=parseInt(monthSel.value), d=parseInt(daySel.value);
//   const err=document.getElementById('error-msg');
//   const wrap=document.getElementById('date-picker-wrap');
//   if(m===11&&d===17){
//     err.classList.remove('show');
//     document.getElementById('open-btn').style.boxShadow='0 0 32px rgba(168,131,42,.5)';
//     setTimeout(()=>goToScreen(2),500);
//   } else {
//     err.classList.add('show');
//     wrap.classList.remove('shake');
//     void wrap.offsetWidth;
//     wrap.classList.add('shake');
//     setTimeout(()=>wrap.classList.remove('shake'),500);
//   }
// }
// [monthSel,daySel].forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter')validateDate()}));

// /* ── 5. ENVELOPE OPEN ── */
// let envOpened=false;
// function openEnvelope(){
//   if(envOpened)return;
//   envOpened=true;

//   const flap=document.getElementById('env-flap-wrap');
//   const seal=document.getElementById('env-seal');
//   const peek=document.getElementById('env-letter-peek');
//   const hint=document.getElementById('env-hint');
//   const scene=document.getElementById('envelope-scene');

//   hint.style.opacity='0';
//   seal.style.opacity='0';

//   // Open flap
//   setTimeout(()=>{ flap.classList.add('open'); },100);

//   // Letter peeks out
//   setTimeout(()=>{ peek.classList.add('slide-out'); },600);

//   // Fade envelope, show letter
//   setTimeout(()=>{
//     scene.style.transition='opacity .6s,transform .6s';
//     scene.style.opacity='0';
//     scene.style.transform='scale(.93) translateY(-10px)';
//   },1400);

//   setTimeout(()=>{
//     scene.style.display='none';
//     const card=document.getElementById('letter-card');
//     card.classList.add('visible');
//     typeLetter();
//   },2000);
// }

// /* ── 6. WORD-BY-WORD LETTER TYPEWRITER ── */
// const LETTER_PARAGRAPHS = [
//   { text: 'Happy Birthday, My Happy Place! ❤️', cls: 'letter-salutation' },
//   { text: 'Thank you for coming into my life. You have no idea how special your presence has become to me.' },
//   { text: "If there is one beautiful and special thing this year has given me, it's YOU. Among all the unexpected things life has brought my way, meeting you is something I will always be grateful for." },
//   { text: 'I never imagined that someone could become such an important part of my everyday happiness. Somehow, you became a part of my thoughts, my smiles, my little moments and even my prayers. These days, whenever I pray for my happiness, your name finds its way into those prayers too.' },
//   { text: "I don't know what the future holds for us, or where life will take us, but whatever happens, I wish to always be a part of your journey. I want to be there through your happiest moments, your little achievements, your difficult days, and all the beautiful memories yet to come. No matter how life changes, I hope I will always have a special little place in your world, just as you have in mine." },
//   { text: 'And you know what? I have one little dream for your next birthday. I don\'t want to wish you through a screen or a message. I want to stand right in front of you, hold your hand, look into your eyes and say "Happy Birthday!" with the biggest smile on my face.' },
//   { text: 'Until that day comes, I hope this little surprise makes you feel how special you are to me.' },
//   { text: 'Keep smiling, keep shining, and never forget that someone out here is genuinely happy to have you in their life.' },
//   { text: 'Happy Birthday, Deeban! ❤️', cls: 'letter-closing' },
//   { text: 'With all my love and countless little wishes,', cls: 'letter-sign' },
//   { text: 'Yours, Brindha Deeban ❤️', cls: 'letter-sign-name', inline: true }
// ];

// function typeLetter(){
//   const body   = document.getElementById('letter-body');
//   const screen = document.getElementById('screen-2');
//   let globalDelay = 0;

//   // Auto-follow the text, but stop as soon as the user touches/scrolls,
//   // and resume only if they scroll back down to the bottom.
//   let follow = true;
//   const pause = ()=>{ follow = false; };
//   screen.addEventListener('touchstart', pause, {passive:true});
//   screen.addEventListener('wheel', pause, {passive:true});
//   screen.addEventListener('scroll', ()=>{
//     if(screen.scrollHeight - screen.scrollTop - screen.clientHeight < 40) follow = true;
//   }, {passive:true});
//   const scrollToBottom = ()=>{
//     screen.scrollTo({ top: screen.scrollHeight, behavior:'smooth' });
//   };
//   const WORD_DELAY  = 220;  // ms per word — slow & readable
//   const PARA_PAUSE  = 550;  // extra pause between paragraphs

//   LETTER_PARAGRAPHS.forEach((para, pi) => {
//     setTimeout(()=>{
//       let el;
//       if(para.inline){
//         const existing = body.querySelector('.letter-sign');
//         if(existing){
//           existing.appendChild(document.createElement('br'));
//           el = document.createElement('span');
//           el.className = para.cls || '';
//           existing.appendChild(el);
//         }
//       } else {
//         el = document.createElement('p');
//         el.className = 'letter-para ' + (para.cls || '');
//         body.appendChild(el);
//       }
//       if(!el) return;

//       const words = para.text.split(' ');
//       words.forEach((word, wi) => {
//         setTimeout(()=>{
//           const span = document.createElement('span');
//           span.className = 'letter-word';
//           span.style.animationDelay = '0s';
//           span.textContent = word + (wi < words.length - 1 ? ' ' : '');
//           el.appendChild(span);

//           // Keep the newest word visible (only while the user isn't scrolling)
//           if(follow && span.getBoundingClientRect().bottom > screen.clientHeight - 60){
//             scrollToBottom();
//           }
//         }, wi * WORD_DELAY);
//       });

//       if(pi === LETTER_PARAGRAPHS.length - 1){
//         setTimeout(()=>{
//           const btn = document.getElementById('letter-next-btn');
//           if(btn){ btn.style.display='inline-flex'; }
//           // Final scroll to show button
//           setTimeout(()=>{ if(follow) scrollToBottom(); }, 200);
//         }, words.length * WORD_DELAY + 600);
//       }

//     }, globalDelay);

//     globalDelay += para.text.split(' ').length * WORD_DELAY + PARA_PAUSE;
//   });
// }

// /* ── 7. TAMIL REVEAL ── */
// let tamilDone=false;
// function revealTamil(){
//   if(tamilDone)return;
//   tamilDone=true;
//   const heart=document.getElementById('secret-heart');
//   const hint=document.getElementById('s3-hint');
//   const card=document.getElementById('tamil-card');
//   const next=document.getElementById('s3-next');
//   const burst=document.getElementById('petal-burst');

//   heart.style.transition='transform .3s,opacity .4s';
//   heart.style.transform='scale(1.5)';
//   setTimeout(()=>{ heart.style.opacity='0'; heart.style.transform='scale(0)'; hint.style.opacity='0'; },200);
//   setTimeout(()=>{
//     heart.style.display='none';
//     card.classList.add('visible');
//     // Burst petals
//     const pts=['🌸','🌺','❤️','🌷','✿','❋','💕'];
//     for(let i=0;i<14;i++){
//       const bp=document.createElement('div');
//       bp.className='burst-petal';
//       bp.textContent=pts[i%pts.length];
//       const ang=(i/14)*360, dist=55+Math.random()*65;
//       bp.style.setProperty('--tx',`${Math.cos(ang*Math.PI/180)*dist}px`);
//       bp.style.setProperty('--ty',`${Math.sin(ang*Math.PI/180)*dist}px`);
//       bp.style.left='50%'; bp.style.top='50%';
//       bp.style.animationDelay=`${Math.random()*.25}s`;
//       burst.appendChild(bp);
//     }
//     setTimeout(()=>next.classList.remove('hidden'),900);
//   },700);
// }

// /* ── 8. AUDIO PLAYER ── */
// const audio=document.getElementById('voice-audio');
// const playIcon=document.getElementById('play-icon');
// const ring=document.getElementById('player-ring');
// const outerRing=ring?.parentElement;
// const waves=document.getElementById('player-waves');
// const fillEl=document.getElementById('progress-fill');
// const curEl=document.getElementById('time-current');
// const totEl=document.getElementById('time-total');
// const replayBtn=document.getElementById('replay-btn');

// const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;

// audio.addEventListener('loadedmetadata',()=>{ totEl.textContent=fmt(audio.duration); });
// audio.addEventListener('timeupdate',()=>{
//   if(!audio.duration)return;
//   fillEl.style.width=`${(audio.currentTime/audio.duration)*100}%`;
//   curEl.textContent=fmt(audio.currentTime);
// });
// audio.addEventListener('ended',()=>{
//   playIcon.textContent='▶';
//   ring.classList.remove('playing');
//   if(outerRing)outerRing.classList.remove('playing');
//   waves.classList.remove('active');
//   replayBtn.classList.remove('hidden');
// });

// function toggleAudio(){
//   if(audio.paused){
//     audio.play().catch(()=>{});
//     playIcon.textContent='⏸';
//     ring.classList.add('playing');
//     if(outerRing)outerRing.classList.add('playing');
//     waves.classList.add('active');
//   } else {
//     audio.pause();
//     playIcon.textContent='▶';
//     ring.classList.remove('playing');
//     if(outerRing)outerRing.classList.remove('playing');
//     waves.classList.remove('active');
//   }
// }
// function replayAudio(){
//   audio.currentTime=0;
//   replayBtn.classList.add('hidden');
//   audio.play().catch(()=>{});
//   playIcon.textContent='⏸';
//   ring.classList.add('playing');
//   if(outerRing)outerRing.classList.add('playing');
//   waves.classList.add('active');
// }

// /* ── 9. FINALE ── */
// function initFinale(){
//   document.querySelectorAll('.s5-letter').forEach((el,i)=>{
//     el.style.animationDelay=`${0.9+i*0.13}s`;
//   });
//   const c=document.getElementById('heart-particles');
//   const sym=['❤️','💕','🌸','🌺','✨','💗','🌷'];
//   const n=window.innerWidth<480?12:22;
//   for(let i=0;i<n;i++){
//     const hp=document.createElement('div');
//     hp.className='hp';
//     hp.textContent=sym[Math.floor(Math.random()*sym.length)];
//     const lf=2+Math.random()*96, dl=Math.random()*9, dr=5+Math.random()*7, sz=.65+Math.random()*.8;
//     hp.style.cssText=`left:${lf}%;font-size:${sz}rem;animation-duration:${dr}s;animation-delay:${dl}s;`;
//     c.appendChild(hp);
//   }
// }
