// The Office Quiz - MVP. Configure Supabase in this file before publishing.
const SUPABASE_URL = "https://stwhfzwcxpmurmwkhqjj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yn33m6AfxXxAVC9m12ZEHA_7L9YiqRr";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("PEGAR_");
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const questions = [
 {q:"¿En qué ciudad está ubicada la sucursal de Dunder Mifflin?",a:["Scranton","Albany","Buffalo","Utica"],c:0},
 {q:"¿Cuál es el segundo nombre de Michael Scott?",a:["Gary","Garry","George","Gareth"],c:1},
 {q:"¿Cómo se llama el alter ego de Dwight?",a:["Agent Schrute","Date Mike","Recyclops","The Hay King"],c:2},
 {q:"¿Qué instrumento toca Andy Bernard?",a:["Guitarra","Banjo","Ukelele","Violín"],c:1},
 {q:"¿Cuál es el apellido de soltera de Pam?",a:["Beesly","Halpert","Martin","Flenderson"],c:0},
 {q:"¿Qué vende Dunder Mifflin?",a:["Papel","Impresoras","Muebles","Material informático"],c:0},
 {q:"¿Cómo se llama el gato de Angela?",a:["Sprinkles","Garfield","Bandit","Mittens"],c:0},
 {q:"¿Qué personaje es conocido por su pasión por la remolacha?",a:["Kevin","Creed","Dwight","Stanley"],c:2},
 {q:"¿Cuál es el nombre de la empresa que compra Dunder Mifflin?",a:["Sabre","Staples","Nashua","WUPHF"],c:0},
 {q:"¿Qué deporte practica Michael en el episodio de la oficina olímpica?",a:["Básquetbol","Vóleibol","Fútbol","Bolos"],c:1},
 {q:"¿Cómo se llama el documentalista que aparece en la serie?",a:["Brian","Clark","Danny","Roy"],c:0},
 {q:"¿Qué apodo usa Jim para Dwight en sus bromas?",a:["D-Money","Dwigt","Big Tuna","Schrutey"],c:1},
 {q:"¿En qué lugar se casan Jim y Pam?",a:["Niagara Falls","Scranton","New York","Philadelphia"],c:0},
 {q:"¿Qué bebida derrama Kevin sobre el suelo y trata de limpiar?",a:["Café","Sopa","Chili","Chocolate caliente"],c:2},
 {q:"¿Cómo se llama la compañía de Michael Scott Paper Company?",a:["Scott Paper Co.","Michael Scott Paper Company","Dunder Scott","Scranton Paper"],c:1},
 {q:"¿Qué personaje suele decir 'Bears. Beets. Battlestar Galactica.'?",a:["Jim","Michael","Andy","Ryan"],c:0},
 {q:"¿Cuál es el nombre del gerente de recursos humanos?",a:["Toby Flenderson","David Wallace","Charles Miner","Gabe Lewis"],c:0},
 {q:"¿Qué personaje tiene una granja de remolachas?",a:["Mose","Dwight","Creed","Oscar"],c:1},
 {q:"¿Cómo se llama el programa de radio/podcast de Ryan?",a:["The Ryan Show","WUPHF.com","DunderCast","Scranton Live"],c:1},
 {q:"¿Qué canción canta Michael en su despedida de la oficina?",a:["Goodbye Stranger","Tiny Dancer","American Pie","Closing Time"],c:0}
];
const $=id=>document.getElementById(id);
let room=null, player=null, isHost=false, hostToken=null, channel=null, timer=null, seconds=20, answered=false, seenAnswers=new Set();

function showNotice(msg){$("notice").textContent=msg;$("notice").classList.remove("hidden")}
function hideNotice(){$("notice").classList.add("hidden")}
function code(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function showOnly(id){["lobby","game"].forEach(x=>$(x).classList.toggle("hidden",x!==id));$("app").querySelector(".hero").classList.add("hidden")}
function resetHome(){clearInterval(timer);if(channel)db?.removeChannel(channel);room=null;player=null;isHost=false;$("app").querySelector(".hero").classList.remove("hidden");$("lobby").classList.add("hidden");$("game").classList.add("hidden")}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

$("joinToggle").onclick=()=>$("joinBox").classList.toggle("hidden");
$("createBtn").onclick=async()=>{
 if(!db){showNotice("Antes de crear partidas, configurá las credenciales de Supabase en app.js y ejecutá schema.sql. Mirá README.md.");return}
 const nickname=(prompt("¿Con qué nombre querés aparecer en el ranking?","Anfitrión")||"").trim();
 if(!nickname){showNotice("Ingresá un nombre para crear la partida.");return}
 const c=code();hostToken=crypto.randomUUID();localStorage.setItem("office_host_"+c,hostToken);
 const {error}=await db.from("rooms").insert({code:c,host_token:hostToken,status:"lobby",question_index:0});
 if(error){showNotice("No se pudo crear la sala: "+error.message);return}
 const {data:p,error:pe}=await db.from("players").insert({room_code:c,nickname,score:0,last_answer:null,last_question:null}).select().single();
 if(pe){await db.from("rooms").delete().eq("code",c);showNotice("Se creó la sala, pero no se pudo registrar al anfitrión: "+pe.message);return}
 room=c;player=p;isHost=true;await enterLobby();
};
$("joinBtn").onclick=async()=>{
 if(!db){showNotice("Primero hay que configurar Supabase. Consultá README.md.");return}
 const c=$("roomInput").value.trim().toUpperCase(), name=$("nameInput").value.trim();
 if(c.length!==6||!name){showNotice("Ingresá el código de 6 caracteres y tu nombre.");return}
 const {data:r,error}=await db.from("rooms").select("*").eq("code",c).maybeSingle();
 if(error||!r){showNotice("No encontramos esa sala.");return}
 if(r.status!=="lobby"){showNotice("La partida ya comenzó.");return}
 const {data:p,error:pe}=await db.from("players").insert({room_code:c,nickname:name,score:0}).select().single();
 if(pe){showNotice("No se pudo ingresar: "+pe.message);return}
 room=c;player=p;isHost=false;await enterLobby();
};
async function enterLobby(){
 hideNotice();showOnly("lobby");
 channel=db.channel("room-"+room).on("postgres_changes",{event:"*",schema:"public",table:"players",filter:"room_code=eq."+room},()=>refreshLobby())
 .on("postgres_changes",{event:"UPDATE",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>onRoomChange(payload.new))
 .subscribe();
 await refreshLobby();
}
async function getPlayers(){const {data}=await db.from("players").select("*").eq("room_code",room).order("joined_at");return data||[]}
async function refreshLobby(){
 const ps=await getPlayers();
 $("lobby").innerHTML=`<div class="row"><div><div class="eyebrow">SALA DE JUEGO</div><h2>¡Que empiece la reunión!</h2></div><div class="pill">${isHost?"ANFITRIÓN":"JUGADOR"}</div></div>
 <div class="muted">Compartí este código con tus amigos:</div><div class="roomcode">${room}</div>
 <button class="secondary" id="copyLink">COPIAR ENLACE DE INVITACIÓN</button>
 <div class="row" style="margin-top:25px"><b>Participantes (${ps.length})</b><span class="muted">Esperando jugadores…</span></div>
 <div class="players">${ps.map(p=>`<div class="player">${esc(p.nickname)}${player&&p.id===player.id?' <small>VOS</small>':''}</div>`).join("")}</div>
 ${isHost?'<button class="primary" id="startBtn">COMENZAR PARTIDA</button>':'<div class="status">Esperando a que el anfitrión comience…</div>'}`;
 $("copyLink").onclick=async()=>{const u=new URL(location.href);u.searchParams.set("room",room);await navigator.clipboard.writeText(u.toString());showNotice("¡Enlace copiado! Compartilo por WhatsApp.")};
 if(isHost)$("startBtn").onclick=startGame;
}
async function startGame(){await db.from("rooms").update({status:"playing",question_index:0,question_started_at:new Date().toISOString()}).eq("code",room).eq("host_token",hostToken)}
async function onRoomChange(r){if(r.status==="playing"){if(isHost)renderHostQuestion(r.question_index);else renderPlayerQuestion(r.question_index)}if(r.status==="finished")showResults()}
function renderPlayerQuestion(i){
 showOnly("game");answered=false;seconds=20;
 const q=questions[i];if(!q){showResults();return}
 $("game").innerHTML=`<div class="questiontop"><span class="eyebrow">PREGUNTA ${i+1} / 20</span><span class="timer" id="timer">20</span></div><div class="progress"><div class="bar" style="width:${(i/20)*100}%"></div></div><div class="question">${esc(q.q)}</div><div class="answers">${q.a.map((a,n)=>`<button class="answer a${n}" data-n="${n}"><b>${"ABCD"[n]}</b>${esc(a)}</button>`).join("")}</div><div class="status" id="answerStatus">Elegí tu respuesta antes de que termine el tiempo.</div>`;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>submitAnswer(i,+b.dataset.n));
 runTimer(()=>{document.querySelectorAll(".answer").forEach(b=>b.disabled=true);$("answerStatus").textContent="¡Se terminó el tiempo! Esperá la siguiente pregunta."});
}
async function submitAnswer(i,n){
 if(answered)return;answered=true;clearInterval(timer);
 const {error}=await db.from("players").update({last_answer:n,last_question:i}).eq("id",player.id);
 document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;if(+b.dataset.n===n)b.classList.add("selected")});
 $("answerStatus").textContent=error?"No se pudo enviar la respuesta.":"¡Respuesta enviada! Esperá al resto.";
}
function renderHostQuestion(i){
 showOnly("game");clearInterval(timer);seconds=20;answered=false;seenAnswers=new Set();
 const q=questions[i];
 $("game").innerHTML=`<div class="questiontop"><span class="eyebrow">PREGUNTA ${i+1} / 20 · ANFITRIÓN</span><span class="timer" id="timer">20</span></div><div class="progress"><div class="bar" style="width:${(i/20)*100}%"></div></div><div class="question">${esc(q.q)}</div><div class="answers">${q.a.map((a,n)=>`<button class="answer a${n}" data-n="${n}"><b>${"ABCD"[n]}</b>${esc(a)}</button>`).join("")}</div><div class="status" id="answerStatus">Elegí tu respuesta. Respuestas recibidas: 0</div><div class="row" style="margin-top:18px"><span class="muted">También podés jugar como participante.</span><button class="primary" id="nextBtn">${i===19?"VER RESULTADOS":"SIGUIENTE PREGUNTA"}</button></div>`;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>submitAnswer(i,+b.dataset.n));
 $("nextBtn").onclick=()=>advance(i);
 runTimer(async()=>{await scoreAnswers(i);$("answerStatus").textContent="Tiempo terminado. Puntajes actualizados.";document.querySelectorAll(".answer").forEach(b=>b.disabled=true);});
 monitorAnswers(i);
}
function runTimer(done){let left=20;$("timer").textContent=left;timer=setInterval(async()=>{left--;$("timer").textContent=left;if(left<=0){clearInterval(timer);await done()}},1000)}
function monitorAnswers(i){
 const sub=db.channel("answers-"+room+"-"+i).on("postgres_changes",{event:"UPDATE",schema:"public",table:"players",filter:"room_code=eq."+room},async payload=>{
  const p=payload.new;if(p.last_question===i&&!seenAnswers.has(p.id)){seenAnswers.add(p.id);$("answerStatus").textContent="Respuestas recibidas: "+seenAnswers.size}
 }).subscribe();
 setTimeout(()=>db.removeChannel(sub),25000);
}
async function scoreAnswers(i){
 const ps=await getPlayers(),correct=questions[i].c;
 for(const p of ps){if(p.last_question===i&&p.last_answer!==null){const pts=p.last_answer===correct?Math.max(500,1000):0;await db.from("players").update({score:p.score+pts,last_question:-1,last_answer:null}).eq("id",p.id)}}
}
async function advance(i){
 clearInterval(timer);await scoreAnswers(i);
 if(i===19){await db.from("rooms").update({status:"finished"}).eq("code",room).eq("host_token",hostToken)}
 else await db.from("rooms").update({question_index:i+1,question_started_at:new Date().toISOString()}).eq("code",room).eq("host_token",hostToken);
}
async function showResults(){
 clearInterval(timer);showOnly("game");const ps=await getPlayers();ps.sort((a,b)=>b.score-a.score);
 $("game").innerHTML=`<div class="eyebrow">FIN DE LA PARTIDA</div><h2>¡Eso fue todo, gente!</h2><p class="muted">Clasificación final de Dunder Mifflin.</p>${ps.map((p,i)=>`<div class="rank"><b>${["🥇","🥈","🥉"][i]||"#"+(i+1)} ${esc(p.nickname)}</b><strong>${p.score} pts</strong></div>`).join("")}<div style="margin-top:22px"><button class="primary" id="homeBtn">VOLVER AL INICIO</button></div>`;
 $("homeBtn").onclick=()=>{if(channel)db.removeChannel(channel);location.href=location.pathname};
}
(async function init(){
 const c=new URLSearchParams(location.search).get("room");
 if(c){$("joinBox").classList.remove("hidden");$("roomInput").value=c.toUpperCase();$("nameInput").focus()}
})();
