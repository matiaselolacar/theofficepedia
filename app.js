// The Office Quiz - MVP. Configure Supabase in this file before publishing.
const SUPABASE_URL = "https://stwhfzwcxpmurmwkhqjj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yn33m6AfxXxAVC9m12ZEHA_7L9YiqRr";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("PEGAR_");
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const questionSets = {
  facil: [
 {q:"¿En qué ciudad está la sucursal principal de la serie?",a:["Scranton", "Albany", "Buffalo", "Utica"],c:0},
 {q:"¿Qué vende Dunder Mifflin?",a:["Papel", "Computadoras", "Muebles", "Café"],c:0},
 {q:"¿Quién es el gerente regional al comienzo?",a:["Michael Scott", "Jim Halpert", "Dwight Schrute", "Andy Bernard"],c:0},
 {q:"¿Cómo se apellida Pam?",a:["Beesly", "Martin", "Kapoor", "Flenderson"],c:0},
 {q:"¿Qué animal cría Dwight en su granja?",a:["Remolachas", "Manzanas", "Llamas", "Caballos"],c:0},
 {q:"¿Quién es el mejor amigo de Jim en la oficina?",a:["Pam", "Ryan", "Toby", "Creed"],c:0},
 {q:"¿Qué instrumento toca Andy?",a:["Banjo", "Batería", "Saxofón", "Piano"],c:0},
 {q:"¿Cómo se llama el gato de Angela?",a:["Sprinkles", "Bandit", "Garfield", "Mittens"],c:0},
 {q:"¿Qué comida derrama Kevin en el piso?",a:["Chili", "Sopa", "Pizza", "Puré"],c:0},
 {q:"¿Qué apodo recibe Jim en Stamford?",a:["Big Tuna", "Little Bear", "D-Money", "Ace"],c:0},
 {q:"¿Quién trabaja en Recursos Humanos?",a:["Toby", "Stanley", "Meredith", "Phyllis"],c:0},
 {q:"¿Qué frase dice Dwight sobre osos y remolachas?",a:["Bears. Beets. Battlestar Galactica.", "Bears love paper.", "Beets are life.", "Fact: bears eat beets."],c:0},
 {q:"¿Cómo se llama la esposa de Michael?",a:["Holly", "Jan", "Carol", "Donna"],c:0},
 {q:"¿Qué empresa compra Dunder Mifflin?",a:["Sabre", "Staples", "Nashua", "WUPHF"],c:0},
 {q:"¿Dónde se casan Jim y Pam?",a:["Niagara Falls", "Scranton Mall", "New York", "Philadelphia"],c:0},
 {q:"¿Qué personaje es conocido por sus bromas a Dwight?",a:["Jim", "Oscar", "Kevin", "Stanley"],c:0},
 {q:"¿Cuál es el apellido de Angela?",a:["Martin", "Beesly", "Kapoor", "Palmer"],c:0},
 {q:"¿Qué deporte organiza Michael en los Juegos de oficina?",a:["Vóleibol", "Tenis", "Fútbol", "Básquetbol"],c:0},
 {q:"¿Qué personaje suele dormir en reuniones?",a:["Stanley", "Ryan", "Oscar", "Toby"],c:0},
 {q:"¿Cómo se llama el edificio donde trabajan?",a:["Oficinas de Dunder Mifflin", "Scranton Plaza", "Penn Paper", "Steamtown"],c:0}
],
  medio: [
 {q:"¿Cuál es el segundo nombre de Michael?",a:["Gary", "Garry", "George", "Gareth"],c:1},
 {q:"¿Cuál es el alter ego navideño de Dwight?",a:["Belsnickel", "Recyclops", "Date Mike", "Prison Mike"],c:1},
 {q:"¿Cómo se llama la empresa de papel que funda Michael?",a:["Michael Scott Paper Company", "Scott & Sons", "Scranton Paper", "Dunder Scott"],c:0},
 {q:"¿Qué personaje crea el sitio WUPHF.com?",a:["Ryan", "Jim", "Andy", "Creed"],c:0},
 {q:"¿Cómo se llama el documentalista que se involucra con Pam?",a:["Brian", "Clark", "Danny", "Roy"],c:0},
 {q:"¿Qué nombre usa Michael en su alter ego carcelario?",a:["Prison Mike", "Date Mike", "Agent Michael", "Mike the Boss"],c:0},
 {q:"¿Cuál es el nombre del programa de mejora de la calidad de Dwight?",a:["Hay Place", "Schrute Farms", "Dwight's World", "Beet Academy"],c:0},
 {q:"¿Quién es el gerente de la sucursal de Stamford antes de la fusión?",a:["Josh Porter", "Charles Miner", "David Wallace", "Todd Packer"],c:0},
 {q:"¿Qué personaje es dueño de una tienda de karate?",a:["Andy", "Dwight", "Michael", "Darryl"],c:0},
 {q:"¿Cómo se llama el novio de Pam antes de Jim?",a:["Roy", "Danny", "Mark", "Pete"],c:0},
 {q:"¿Qué apodo le pone Michael a Ryan?",a:["The Temp", "The Intern", "Wonderboy", "Fire Guy"],c:0},
 {q:"¿Quién gana el Dundie por ser el más blanco de zapatillas?",a:["Pam", "Angela", "Kelly", "Phyllis"],c:0},
 {q:"¿Qué personaje se muda a Costa Rica tras un accidente?",a:["Andy", "Michael", "Dwight", "Oscar"],c:0},
 {q:"¿Cómo se llama el perro de Dwight?",a:["Sprinkles", "Lumpy", "Bandit", "Princess Lady"],c:1},
 {q:"¿Qué personaje tiene una relación con Jan?",a:["Michael", "Jim", "Toby", "Kevin"],c:0},
 {q:"¿Quién es el director financiero de Dunder Mifflin?",a:["David Wallace", "Robert California", "Charles Miner", "Ed Truck"],c:0},
 {q:"¿Qué personaje tiene una relación con Gabe?",a:["Erin", "Kelly", "Angela", "Pam"],c:0},
 {q:"¿Cuál es el nombre real de la empresa de Michael en la temporada 5?",a:["Michael Scott Paper Company", "Scott Paper Unlimited", "MS Paper", "Scranton Paper Works"],c:0},
 {q:"¿Qué personaje fue conocido como el Nard Dog?",a:["Andy", "Jim", "Ryan", "Darryl"],c:0},
 {q:"¿Qué juego inventa Jim para entretenerse en la oficina?",a:["Desk golf", "Paper football", "Stapler toss", "Chair racing"],c:1}
],
  dificil: [
 {q:"¿Qué número de habitación ocupa Michael en el hotel durante la convención?",a:["Room  s  2", "No se especifica", "Room 12", "Room 308"],c:1},
 {q:"¿Cuál es el nombre del personaje interpretado por Idris Elba?",a:["Charles Miner", "David Wallace", "Robert California", "Danny Cordray"],c:0},
 {q:"¿Qué nombre adopta Robert California al hablar con Jo Bennett?",a:["The Lizard King", "The Cobra", "The Serpent", "The King"],c:0},
 {q:"¿Cómo se llama el episodio donde Michael conoce a Holly?",a:["Goodbye, Toby", "The Job", "Fun Run", "Weight Loss"],c:0},
 {q:"¿Qué canción interpreta Andy en su audición para Sweeney Todd?",a:["I Try", "Closing Time", "American Pie", "Tiny Dancer"],c:0},
 {q:"¿Qué personaje aparece como primo de Mose?",a:["Dwight", "No hay parentesco confirmado", "Todd Packer", "Rolf"],c:1},
 {q:"¿Cuál es el nombre del fundador de Dunder Mifflin mencionado en la serie?",a:["Robert Dunder", "Morris Mifflin", "Ed Truck", "No se revela claramente"],c:3},
 {q:"¿Qué nombre tiene el barco en el que Jim y Pam se casan simbólicamente?",a:["Maid of the Mist", "Niagara Queen", "Scranton Belle", "The Dundie"],c:0},
 {q:"¿Qué personaje interpreta a Date Mike?",a:["Michael Scott", "Jim Halpert", "Ryan Howard", "Andy Bernard"],c:0},
 {q:"¿Cuál es el nombre de la banda de Andy en Cornell?",a:["Here Comes Treble", "The Nard Dogs", "Scrantonicity", "The Office Boys"],c:0},
 {q:"¿Qué personaje se hace pasar por un empleado llamado Lloyd Gross?",a:["Jim y Dwight", "Michael y Ryan", "Andy y Kevin", "Oscar y Creed"],c:0},
 {q:"¿Qué nombre tiene la empresa que compra Sabre?",a:["No se menciona una compradora posterior", "Athlead", "Nashua", "Staples"],c:0},
 {q:"¿Quién dirige el episodio webisodio The Accountants?",a:["Randall Einhorn", "Ken Kwapis", "Paul Feig", "Greg Daniels"],c:0},
 {q:"¿Cuál es el nombre de la empresa de impresión de formularios de Bob Vance?",a:["Vance Refrigeration", "Vance Paper Co.", "Vance Supply", "Vance Industries"],c:0},
 {q:"¿Qué personaje fue campeón regional de lucha libre en la secundaria?",a:["Dwight", "Michael", "Stanley", "Creed"],c:0},
 {q:"¿Qué personaje tiene el alias de agente especial Michael Scarn?",a:["Michael", "Dwight", "Jim", "Andy"],c:0},
 {q:"¿Cómo se llama la película de acción escrita por Michael?",a:["Threat Level Midnight", "Agent Scarn", "The Paper Chase", "Midnight in Scranton"],c:0},
 {q:"¿Qué actriz interpreta a Karen Filippelli?",a:["Rashida Jones", "Ellie Kemper", "Amy Ryan", "Mindy Kaling"],c:0},
 {q:"¿Cuál es el nombre del personaje interpretado por Will Ferrell?",a:["Deangelo Vickers", "Nellie Bertram", "Clark Green", "Pete Miller"],c:0},
 {q:"¿Qué personaje termina como gerente regional al final de la serie?",a:["Dwight Schrute", "Jim Halpert", "Darryl Philbin", "Andy Bernard"],c:0}
]
};
questionSets.facil.push(
 {q:"¿Cómo se llama el jefe de Michael en la oficina corporativa?",a:["David Wallace","Charles Miner","Robert California","Josh Porter"],c:0},
 {q:"¿Quién es la recepcionista al comienzo de la serie?",a:["Pam","Erin","Kelly","Angela"],c:0},
 {q:"¿Qué personaje forma parte del departamento de contabilidad junto con Angela y Oscar?",a:["Oscar","Kevin","Creed","Stanley"],c:1},
 {q:"¿Cuál es el apellido de Kelly?",a:["Kapoor","Beesly","Martin","Palmer"],c:0},
 {q:"¿Quién es el compañero de Dwight en las ventas durante un tiempo?",a:["Jim","Toby","Creed","Stanley"],c:0},
 {q:"¿Qué personaje trabaja en el almacén y luego asciende?",a:["Darryl","Roy","Nate","Gabe"],c:0},
 {q:"¿Qué personaje es famoso por su frase sobre ser el mejor jefe del mundo?",a:["Michael","Jim","Andy","Dwight"],c:0},
 {q:"¿Cómo se llama la secretaria de Michael que luego trabaja en ventas?",a:["Pam","Erin","Phyllis","Meredith"],c:1},
 {q:"¿Qué personaje suele hablar de su vida en prisión?",a:["Creed","Michael","Dwight","Kevin"],c:0},
 {q:"¿Qué color tiene el famoso suéter de Michael que usa en el episodio de Navidad?",a:["Rojo","Azul","Verde","Amarillo"],c:0}
);
questionSets.medio.push(
 {q:"¿Qué personaje funda Athlead junto con otros?",a:["Jim","Dwight","Andy","Ryan"],c:0},
 {q:"¿Cómo se llama la esposa de Bob Vance?",a:["Phyllis","Angela","Jan","Holly"],c:0},
 {q:"¿Qué personaje reemplaza a Pam en recepción durante su ausencia?",a:["Erin","Kelly","Nellie","Karen"],c:0},
 {q:"¿Quién es el gerente que reemplaza a Michael antes de que vuelva?",a:["Charles Miner","Josh Porter","Deangelo Vickers","Andy Bernard"],c:0},
 {q:"¿Qué personaje tiene un hermano llamado Jeb?",a:["Dwight","Jim","Michael","Kevin"],c:0},
 {q:"¿Qué nombre usa Dwight para su simulacro de incendio?",a:["Fire Drill","Safety First","Disaster Day","Code Schrute"],c:0},
 {q:"¿Cuál es el nombre de la hija de Jim y Pam?",a:["Cecelia","Phillip","Astrid","Sasha"],c:0},
 {q:"¿Qué personaje se convierte en gerente de la sucursal de Scranton por un período?",a:["Andy","Oscar","Darryl","Ryan"],c:0},
 {q:"¿Qué personaje se hace llamar el mejor vendedor de la sucursal?",a:["Dwight","Stanley","Kevin","Toby"],c:0},
 {q:"¿Qué personaje tiene una relación sentimental con Holly antes de Michael?",a:["A.J.","Roy","Danny","Gabe"],c:0}
);
questionSets.dificil.push(
 {q:"¿Cómo se llama el episodio en que Dwight hace una simulación de incendio?",a:["Stress Relief","Safety Training","The Injury","Survivor Man"],c:0},
 {q:"¿Qué actriz interpreta a Erin Hannon?",a:["Ellie Kemper","Amy Ryan","Mindy Kaling","Rashida Jones"],c:0},
 {q:"¿Qué personaje gana el concurso de chili de la oficina?",a:["Kevin","Stanley","Oscar","Creed"],c:0},
 {q:"¿Cómo se llama la hija de Jan?",a:["Astrid","Cecelia","Phillip","Sasha"],c:0},
 {q:"¿Qué personaje compra el condominio de Michael?",a:["Oscar","Jim y Pam","Dwight","Andy"],c:2},
 {q:"¿Qué personaje aparece como el hermano de Pam?",a:["Tom","Roy","Pete","Clark"],c:0},
 {q:"¿Cuál es el nombre del personaje interpretado por Kathy Bates?",a:["Jo Bennett","Nellie Bertram","Jan Levinson","Holly Flax"],c:0},
 {q:"¿Qué personaje tiene una relación con Isabel, la dama de honor de Pam?",a:["Dwight","Jim","Andy","Ryan"],c:0},
 {q:"¿Qué nombre tiene el episodio final de la serie?",a:["Finale","Goodbye, Michael","The Last Day","Office Forever"],c:0},
 {q:"¿Qué personaje es interpretado por Zach Woods?",a:["Gabe Lewis","Pete Miller","Clark Green","Nate Nickerson"],c:0}
);
let questions = questionSets.medio;
let questionOrder = [];
let difficulty = "medio";
function currentQuestion(i){return questions[questionOrder[i] ?? i]}
function shuffledIndexes(n){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function shuffleArray(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;}
async function prepareGameQuestions(level){
 const {data:custom,error}=await db.from("custom_questions").select("id,question,answer,difficulty").eq("difficulty",level);
 if(error)throw new Error("No se pudieron cargar las preguntas nuevas: "+error.message);
 const pool=[...questionSets[level].map((q,i)=>({...q,_id:"base:"+q.q})),...(custom||[]).map(row=>{
  const distractors=shuffleArray(questionSets[level].flatMap(q=>q.a).filter(a=>a.toLowerCase()!==row.answer.toLowerCase()));
  const opts=shuffleArray([row.answer,...[...new Set(distractors)].slice(0,3)]);
  return {q:row.question,a:opts,c:opts.indexOf(row.answer),_id:"custom:"+row.id};
 })];
 if(pool.length<10)throw new Error("No hay suficientes preguntas para armar una partida de 10.");
 const key="officepedia_question_queue_"+level;
 let queue=[];try{queue=JSON.parse(localStorage.getItem(key)||"[]")}catch{}
 const valid=new Set(pool.map(q=>q._id));queue=queue.filter(id=>valid.has(id));
 const known=new Set(queue);const added=pool.filter(q=>!known.has(q._id)).map(q=>q._id);queue.push(...shuffleArray(added));
 const chosen=[];
 while(chosen.length<10){
  if(!queue.length){queue=shuffleArray(pool.map(q=>q._id));}
  const id=queue.shift();if(!chosen.includes(id))chosen.push(id);
 }
 localStorage.setItem(key,JSON.stringify(queue));
 const byId=new Map(pool.map(q=>[q._id,q]));
 return chosen.map(id=>byId.get(id));
}

const $=id=>document.getElementById(id);
let room=null, player=null, isHost=false, isSolo=false, hostToken=null, channel=null, timer=null, seconds=10, answered=false, seenAnswers=new Set();
let questionStartedAt=null;
const PLAYER_KEY_STORAGE="officepedia_player_key";
let playerKey=localStorage.getItem(PLAYER_KEY_STORAGE);
if(!playerKey){playerKey=crypto.randomUUID?crypto.randomUUID():"p-"+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem(PLAYER_KEY_STORAGE,playerKey);}

function showNotice(msg){$("notice").textContent=msg;$("notice").classList.remove("hidden")}
function hideNotice(){$("notice").classList.add("hidden")}
function code(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function showOnly(id){["lobby","game","ranking"].forEach(x=>$(x).classList.toggle("hidden",x!==id));$("app").querySelector(".hero").classList.toggle("hidden",id!=="home")}
function resetHome(){clearInterval(timer);if(channel)db?.removeChannel(channel);room=null;player=null;isHost=false;isSolo=false;$("playSoloBtn").disabled=false;showOnly("home")}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

$("joinToggle").onclick=()=>$("joinBox").classList.toggle("hidden");
$("rankingNav").onclick=renderRanking;
$("addQuestionToggle").onclick=()=>$("addQuestionForm").classList.toggle("hidden");
$("addQuestionForm").onsubmit=async(e)=>{
 e.preventDefault();const question=$("customQuestionText").value.trim(),answer=$("customAnswerText").value.trim(),level=$("customDifficulty").value;
 if(!question||!answer)return;
 if(!db){$("customQuestionStatus").textContent="No hay conexión configurada con Supabase.";return}
 const submit=$("addQuestionForm").querySelector("button[type=submit]");submit.disabled=true;$("customQuestionStatus").textContent="Guardando…";
 try{const {error}=await db.from("custom_questions").insert({question,answer,difficulty:level});if(error)throw new Error(error.message);
  $("customQuestionText").value="";$("customAnswerText").value="";$("customQuestionStatus").textContent="¡Pregunta guardada! Se incluirá en próximas partidas de esa dificultad.";
 }catch(err){$("customQuestionStatus").textContent="No se pudo guardar: "+err.message}
 finally{submit.disabled=false}
};
$("playSoloBtn").onclick=async()=>{
 if(!db){showNotice("Antes de jugar, configurá las credenciales de Supabase en app.js y ejecutá schema.sql. Mirá README.md.");return}
 const nickname=(prompt("¿Cómo querés que aparezca tu nombre en el ranking?","")||"").trim();
 if(!nickname){showNotice("Ingresá tu nombre para comenzar.");return}
 $("playSoloBtn").disabled=true;
 try{
  const c=code();hostToken=crypto.randomUUID();localStorage.setItem("office_host_"+c,hostToken);
  difficulty=$("difficultySelect").value;questions=await prepareGameQuestions(difficulty);questionOrder=Array.from({length:10},(_,i)=>i);
  const {error}=await db.from("rooms").insert({code:c,host_token:hostToken,status:"lobby",question_index:0,difficulty,question_order:questionOrder,question_data:questions});
  if(error)throw new Error(error.message);
  const {data:p,error:pe}=await db.from("players").insert({room_code:c,nickname,score:0,last_answer:null,last_question:null}).select().single();
  if(pe){await db.from("rooms").delete().eq("code",c);throw new Error(pe.message)}
  room=c;player=p;isHost=true;isSolo=true;hideNotice();
  const started=new Date().toISOString();questionStartedAt=started;
  const {error:se}=await db.from("rooms").update({status:"playing",question_index:0,question_started_at:started}).eq("code",room).eq("host_token",hostToken);
  if(se)throw new Error(se.message);
  await enterGameSolo();
 }catch(e){showNotice("No se pudo iniciar la partida: "+e.message);$("playSoloBtn").disabled=false}
};
$("createBtn").onclick=async()=>{
 if(!db){showNotice("Antes de crear partidas, configurá las credenciales de Supabase en app.js y ejecutá schema.sql. Mirá README.md.");return}
 const nickname=(prompt("¿Con qué nombre querés aparecer en el ranking?","Anfitrión")||"").trim();
 if(!nickname){showNotice("Ingresá un nombre para crear la partida.");return}
 const c=code();hostToken=crypto.randomUUID();localStorage.setItem("office_host_"+c,hostToken);
 difficulty=$("difficultySelect").value;try{questions=await prepareGameQuestions(difficulty)}catch(e){showNotice(e.message);return}questionOrder=Array.from({length:10},(_,i)=>i);
 const {error}=await db.from("rooms").insert({code:c,host_token:hostToken,status:"lobby",question_index:0,difficulty,question_order:questionOrder,question_data:questions});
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
 room=c;player=p;isHost=false;difficulty=r.difficulty||"medio";questions=r.question_data||questionSets[difficulty]||questionSets.medio;questionOrder=r.question_order||Array.from({length:10},(_,i)=>i);await enterLobby();
};
async function enterGameSolo(){
 hideNotice();showOnly("game");
 channel=db.channel("room-"+room).on("postgres_changes",{event:"UPDATE",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>onRoomChange(payload.new)).subscribe();
 renderPlayerQuestion(0);
}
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
async function startGame(){const started=new Date().toISOString();questionStartedAt=started;await db.from("rooms").update({status:"playing",question_index:0,question_started_at:started}).eq("code",room).eq("host_token",hostToken)}
async function onRoomChange(r){if(r.difficulty){difficulty=r.difficulty;questions=r.question_data||questions||questionSets[difficulty]||questionSets.medio;questionOrder=r.question_order||Array.from({length:10},(_,i)=>i)}if(r.question_started_at)questionStartedAt=r.question_started_at;if(r.status==="playing"){if(isSolo||!isHost)renderPlayerQuestion(r.question_index);else renderHostQuestion(r.question_index)}if(r.status==="finished")showResults()}
function renderPlayerQuestion(i){
 showOnly("game");answered=false;seconds=10;
 const q=currentQuestion(i);if(!q){showResults();return}
 $("game").innerHTML=`<div class="questiontop"><span class="eyebrow">PREGUNTA ${i+1} / 10</span><span class="timer" id="timer">10</span></div><div class="progress"><div class="bar" style="width:${(i/10)*100}%"></div></div><div class="question">${esc(q.q)}</div><div class="answers">${q.a.map((a,n)=>`<button class="answer a${n}" data-n="${n}"><b>${"ABCD"[n]}</b>${esc(a)}</button>`).join("")}</div><div class="status" id="answerStatus">Elegí tu respuesta antes de que termine el tiempo.</div><div id="liveScores" class="liveScores"></div>${isSolo?`<button class="primary soloNext hidden" id="soloNextBtn">${i===9?"VER RESULTADOS":"SIGUIENTE PREGUNTA"}</button>`:""}`;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>submitAnswer(i,+b.dataset.n));
 if(isSolo){const next=$("soloNextBtn");if(next)next.onclick=()=>advance(i)}
 refreshLiveScores();
 db.channel("scores-"+room+"-"+i).on("postgres_changes",{event:"UPDATE",schema:"public",table:"players",filter:"room_code=eq."+room},refreshLiveScores).subscribe();
 db.from("rooms").select("question_started_at").eq("code",room).single().then(({data})=>{questionStartedAt=data?.question_started_at||questionStartedAt;runTimer(()=>{document.querySelectorAll(".answer").forEach(b=>b.disabled=true);$("answerStatus").textContent=isSolo?"¡Se terminó el tiempo!":"¡Se terminó el tiempo! Esperá la siguiente pregunta.";if(isSolo){const next=$("soloNextBtn");if(next)next.classList.remove("hidden")}},questionStartedAt)});
}
async function submitAnswer(i,n){
 if(answered)return;answered=true;clearInterval(timer);
 const q=currentQuestion(i);
 if(!questionStartedAt){const {data}=await db.from("rooms").select("question_started_at").eq("code",room).single();questionStartedAt=data?.question_started_at||new Date().toISOString();}
 const elapsed=Math.max(0,Date.now()-new Date(questionStartedAt).getTime());
 const correct=n===q.c;const points=correct?(elapsed<5000?5:3):0;
 const {data:current}=await db.from("players").select("score").eq("id",player.id).single();
 const {error}=await db.from("players").update({last_answer:n,last_question:i,score:(current?.score||0)+points}).eq("id",player.id);
 document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;const option=+b.dataset.n;if(option===q.c)b.classList.add("correct");if(option===n&&!correct)b.classList.add("wrong","selected")});
 const correctText=q.a[q.c];
 $("answerStatus").textContent=error?"No se pudo enviar la respuesta.":(correct?`¡Correcto! +${points} puntos${points===5?" (antes de 5 segundos)":""}.`:`Incorrecto. La respuesta correcta era: ${correctText}.`)+(isSolo?"":" Esperá al resto.");
 if(isSolo){const next=$("soloNextBtn");if(next)next.classList.remove("hidden")}
}
function renderHostQuestion(i){
 showOnly("game");clearInterval(timer);seconds=10;answered=false;seenAnswers=new Set();
 const q=currentQuestion(i);
 $("game").innerHTML=`<div class="questiontop"><span class="eyebrow">PREGUNTA ${i+1} / 10 · ANFITRIÓN</span><span class="timer" id="timer">10</span></div><div class="progress"><div class="bar" style="width:${(i/10)*100}%"></div></div><div class="question">${esc(q.q)}</div><div class="answers">${q.a.map((a,n)=>`<button class="answer a${n}" data-n="${n}"><b>${"ABCD"[n]}</b>${esc(a)}</button>`).join("")}</div><div class="status" id="answerStatus">Elegí tu respuesta. Respuestas recibidas: 0</div><div id="liveScores" class="liveScores"></div><div class="row" style="margin-top:18px"><span class="muted">También podés jugar como participante.</span><button class="primary" id="nextBtn">${i===9?"VER RESULTADOS":"SIGUIENTE PREGUNTA"}</button></div>`;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>submitAnswer(i,+b.dataset.n));
 $("nextBtn").onclick=()=>advance(i);
 db.from("rooms").select("question_started_at").eq("code",room).single().then(({data})=>{questionStartedAt=data?.question_started_at||questionStartedAt;runTimer(async()=>{$("answerStatus").textContent="Tiempo terminado. Puntajes actualizados.";document.querySelectorAll(".answer").forEach(b=>b.disabled=true);},questionStartedAt)});
 monitorAnswers(i);refreshLiveScores();
 db.channel("scores-host-"+room+"-"+i).on("postgres_changes",{event:"UPDATE",schema:"public",table:"players",filter:"room_code=eq."+room},refreshLiveScores).subscribe();
}
function runTimer(done, startedAt){clearInterval(timer);const start=startedAt?new Date(startedAt).getTime():Date.now();let expired=false;const tick=async()=>{const left=Math.max(0,10-Math.floor((Date.now()-start)/1000));const el=$("timer");if(el)el.textContent=left;if(left<=0&&!expired){expired=true;clearInterval(timer);await done()}};tick();timer=setInterval(tick,200)}

async function refreshLiveScores(){const el=$("liveScores");if(!el)return;const ps=await getPlayers();ps.sort((a,b)=>b.score-a.score);el.innerHTML='<div class="scoreTitle">PUNTAJES EN VIVO</div>'+ps.map(p=>'<div class="scoreLine"><span>'+esc(p.nickname)+'</span><b>'+p.score+' pts</b></div>').join("")}
function monitorAnswers(i){
 const sub=db.channel("answers-"+room+"-"+i).on("postgres_changes",{event:"UPDATE",schema:"public",table:"players",filter:"room_code=eq."+room},async payload=>{
  const p=payload.new;if(p.last_question===i&&!seenAnswers.has(p.id)){seenAnswers.add(p.id);$("answerStatus").textContent="Respuestas recibidas: "+seenAnswers.size}
 }).subscribe();
 setTimeout(()=>db.removeChannel(sub),25000);
}
async function scoreAnswers(i){ /* Los puntos se acreditan al responder, para mostrarlos en vivo. */ }

async function advance(i){
 clearInterval(timer);await scoreAnswers(i);
 if(i===9){await db.from("rooms").update({status:"finished"}).eq("code",room).eq("host_token",hostToken)}
 else {const started=new Date().toISOString();questionStartedAt=started;await db.from("rooms").update({question_index:i+1,question_started_at:started}).eq("code",room).eq("host_token",hostToken);}
}
async function saveGameResult(){
 if(!player||!room)return;
 const {data:latest}=await db.from("players").select("score,nickname").eq("id",player.id).single();
 const {error}=await db.rpc("record_game_result",{p_room_code:room,p_player_id:player.id,p_player_key:playerKey,p_nickname:latest?.nickname||player.nickname,p_score:latest?.score||0});
 if(error)console.warn("No se pudo guardar el ranking acumulado:",error.message);
}
async function showResults(){
 clearInterval(timer);showOnly("game");await saveGameResult();const ps=await getPlayers();ps.sort((a,b)=>b.score-a.score);
 $("game").innerHTML=`<div class="eyebrow">FIN DE LA PARTIDA</div><h2>¡Eso fue todo, gente!</h2><p class="muted">Puntajes de esta partida. Tu resultado también se suma al Ranking general.</p>${ps.map((p,i)=>`<div class="rank"><b>${["🥇","🥈","🥉"][i]||"#"+(i+1)} ${esc(p.nickname)}</b><strong>${p.score} pts</strong></div>`).join("")}<div class="resultActions"><button class="primary" id="rankingBtn">VER RANKING TOP 10</button><button class="secondary" id="homeBtn">VOLVER AL INICIO</button></div>`;
 $("homeBtn").onclick=()=>{if(channel)db.removeChannel(channel);isSolo=false;$("playSoloBtn").disabled=false;location.href=location.pathname};
 $("rankingBtn").onclick=renderRanking;
}
async function renderRanking(){
 if(!db){showNotice("El ranking requiere conexión con Supabase.");return;}
 clearInterval(timer);showOnly("ranking");
 $("ranking").innerHTML='<div class="eyebrow">SALÓN DE LA FAMA</div><h2>Ranking The OfficePedia</h2><p class="muted">Los puntos se acumulan cada vez que jugás.</p><div class="rankingLoading">Cargando ranking…</div><button class="secondary" id="rankingHome">VOLVER</button>';
 const {data,error}=await db.from("leaderboard").select("nickname,total_score,games_played").order("total_score",{ascending:false}).order("updated_at",{ascending:true}).limit(10);
 const box=$("ranking").querySelector(".rankingLoading");
 if(error){box.textContent="No se pudo cargar el ranking. Verificá que hayas ejecutado la última versión de schema.sql.";}
 else if(!data?.length){box.textContent="Todavía no hay jugadores en el ranking. ¡Creá la primera partida!";}
 else box.innerHTML=data.map((p,i)=>`<div class="rank"><b>${["🥇","🥈","🥉"][i]||"#"+(i+1)} ${esc(p.nickname)}</b><span><strong>${p.total_score} pts</strong><small>${p.games_played} partidas</small></span></div>`).join("");
 $("rankingHome").onclick=()=>{isSolo=false;$("playSoloBtn").disabled=false;showOnly("home")};
}
(async function init(){
 const c=new URLSearchParams(location.search).get("room");
 if(c){$("joinBox").classList.remove("hidden");$("roomInput").value=c.toUpperCase();$("nameInput").focus()}
})();
