(function(){
var S=[["inicio","Inicio"],["f1","1. Planificación"],["f2","2. Ejecución"],["f3","3. Autoevaluación"],["ia","Uso de IA"],["bib","Referencias"]],cur=0,K="guia-autorreg-v1",D={};
try{D=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){D={}}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
var nav=document.getElementById("nav");
S.forEach(function(s,i){var b=document.createElement("button");b.textContent=s[1];b.setAttribute("role","tab");b.onclick=function(){go(i)};nav.appendChild(b)});
function go(i){cur=Math.max(0,Math.min(S.length-1,i));S.forEach(function(s,j){document.getElementById(s[0]).classList.toggle("on",j===cur);nav.children[j].setAttribute("aria-selected",j===cur)});document.getElementById("pv").style.visibility=cur?"visible":"hidden";document.getElementById("nx").style.visibility=cur<S.length-1?"visible":"hidden";window.scrollTo(0,0)}
document.getElementById("pv").onclick=function(){go(cur-1)};document.getElementById("nx").onclick=function(){go(cur+1)};
// SMART
var sm=document.getElementById("smart"),h="";
for(var n=1;n<=3;n++){h+='<div class="card"><b class="ui">Objetivo '+n+'</b><div class="g2">'+
'<div><label for="e'+n+'">Específico: ¿qué lograré y en qué asignatura?</label><input id="e'+n+'" placeholder=""></div>'+
'<div><label for="m'+n+'">Medible: ¿con qué evidencia?</label><input id="m'+n+'" placeholder=""></div>'+
'<div><label for="a'+n+'">Alcanzable: ¿con qué recursos y frecuencia?</label><input id="a'+n+'" placeholder=""></div>'+
'<div><label for="r'+n+'">Relevante: ¿por qué me importa?</label><input id="r'+n+'" placeholder=""></div>'+
'<div><label for="t'+n+'">Temporal: ¿para cuándo?</label><input id="t'+n+'" placeholder=""></div></div>'+
'<div class="out" id="w'+n+'">Completa los campos para ver tu objetivo redactado.</div></div>'}
sm.innerHTML=h;
function sw(n){var v=function(p){return(document.getElementById(p+n).value||"").trim()},o=document.getElementById("w"+n);
if(v("e")&&v("m")&&v("t")){o.textContent="Voy a "+v("e").replace(/^./,function(c){return c.toLowerCase()})+", demostrándolo con "+v("m")+(v("a")?", mediante "+v("a"):"")+(v("r")?". Es relevante porque "+v("r"):"")+". Plazo: "+v("t")+"."}else o.textContent="Completa los campos para ver tu objetivo redactado."}
// plan
var d=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],b=["Hora 1","Hora 2","Hora 3","Hora 4"],t='<tr><th></th>';
d.forEach(function(x){t+="<th>"+x+"</th>"});t+="</tr>";
b.forEach(function(x,i){t+="<tr><th>"+x+"</th>";d.forEach(function(y,j){t+='<td><input aria-label="'+y+' '+x+'" id="p'+i+j+'"></td>'});t+="</tr>"});
document.getElementById("plan").innerHTML=t;
// autoevaluación
var T=["Lectura crítica","Toma de apuntes","Paráfrasis","Resumen","Planificación del tiempo","Objetivos SMART"],a="";
T.forEach(function(x,i){a+='<div class="card"><div class="g2"><div><label for="n'+i+'">'+x+'</label><select id="n'+i+'"><option value="">Elegir…</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></div><div><label for="c'+i+'">¿Por qué?</label><input id="c'+i+'"></div></div></div>'});
document.getElementById("auto").innerHTML=a;
function av(){var v=[];T.forEach(function(x,i){var z=+document.getElementById("n"+i).value;if(z)v.push([x,z])});
var o=document.getElementById("avg");if(!v.length){o.textContent="Promedio: complete las calificaciones.";return}
var s=v.reduce(function(p,c){return p+c[1]},0)/v.length,lo=v.slice().sort(function(p,c){return p[1]-c[1]})[0];
o.textContent="Promedio: "+s.toFixed(1)+" / 5. Técnica por reforzar primero: "+lo[0]+" ("+lo[1]+")."}
// progress
var cks=[].slice.call(document.querySelectorAll('[data-c]'));
cks.forEach(function(c,i){c.id="k"+i});
function pg(){var n=cks.filter(function(c){return c.checked}).length,p=Math.round(100*n/cks.length);document.getElementById("bar").style.width=p+"%";document.getElementById("pct").textContent=p}
// persist
var DEF={fort:"Aprendo con facilidad mediante la práctica.\nMe gusta investigar y buscar soluciones cuando no entiendo algo.\nSoy perseverante y trato de terminar lo que comienzo.\nPuedo trabajar de forma independiente y concentrarme en una tarea hasta resolverla.",dif:"Me cuesta organizar mi tiempo cuando tengo varias actividades pendientes.\nMe da inseguridad participar o expresar mis ideas frente a otras personas.\nA veces me cuesta comprender temas nuevos con demasiada teoría.\nPuedo distraerme si estudio mucho tiempo seguido.\nNo siempre sé por dónde empezar cuando una actividad es extensa.",
 e1:"Organizar mi tiempo dividiendo cada actividad extensa en tareas pequeñas, priorizando las de entrega más cercana",m1:"Cumplir al menos el 80 % de las tareas de mi cronograma semanal",a1:"Tengo 4 horas diarias",r1:"Me cuesta organizar el tiempo y saber por dónde empezar",t1:"En las próximas 4 semanas",
 e2:"Comprender temas con mucha teoría explicándolos con mis propias palabras",m2:"Escribir una explicación propia de un tema y resolver ejercicios sin guía ni repitiendo los mismos errores",a2:"Con videos explicativos, apuntes y ejercicios prácticos",r2:"Necesito esos conocimientos para desarrollar el proyecto integrador",t2:"En las próximas 4 semanas",
 e3:"Participar y expresar mis ideas por escrito, ya que casi no puedo asistir a las sesiones en vivo y veo las grabadas",m3:"Enviar al menos 2 aportes escritos por semana sobre lo visto en las grabaciones",a3:"Preparando antes mis ideas con apuntes",r3:"Mi inseguridad para expresar ideas limita mi participación, mi aprendizaje y mi desarrollo tanto personal como profesional.",t3:"En las próximas 4 semanas",
 prio:"Primero las actividades con fecha de entrega más cercana.",flex:"Dividir la actividad en tareas más pequeñas, reprogramarla y, si me distraigo, parar un momento y retomar.",
 why:"Los textos académicos me darán bases para el proyecto integrador y para mi perfil en el área tecnológica.",dud:"Señales para cambiar de estrategia: no comprendo un tema, cometo repetidamente los mismos errores o no consigo resolver una actividad. En ese caso busco otras explicaciones, practico de nuevo y, si aun así no lo logro, acudo a herramientas de IA para obtener explicaciones más claras.",
 aj:"Mejorar mi organización, dedicar más tiempo a los temas difíciles y buscar nuevas formas de estudiar.",pro:"Mi diagnóstico previo: aprendo practicando, investigo cuando no entiendo y valido mi comprensión explicando con mis palabras. Mis objetivos nacen de mis dificultades reales."};
DEF.ref="Santiago Moreno, A. (2026). La formación en ingeniería en la era de la inteligencia artificial y la analítica avanzada [Editorial]. Ingeniería e Innovación (RIINN), 14, 5-7. Contraste: Universidad de La Salle (15 de julio de 2026). Ciencia de Datos vs. Inteligencia Artificial: diferencias y oportunidades. https://lasalle.edu.co/es/noticias/ciencia-de-datos-vs-inteligencia-artificial-diferencias-y-oportunidades";
DEF.lit="La IA y la analítica avanzada están cambiando la ingeniería y por eso su formación debe ser más flexible, interdisciplinaria y centrada en datos. El autor demanda de profesionales que integren matemáticas, estadística y computación; la IA generativa ayuda a aprender si se usa con intención pedagógica; el aprendizaje por proyectos y los laboratorios de datos son estrategias clave; hay que actualizar los planes sin abandonar los fundamentos.";
DEF.inf="Se da por hecho que las universidades deben adaptarse con rapidez que la IA complementa y no reemplaza los conocimientos tradicionales y que, además de lo técnico, se necesita pensamiento crítico y ética.";
DEF.cue="¿Qué cambia en la formación del ingeniero?\n¿Qué competencias nuevas se piden?\n¿Qué riesgo y qué oportunidad trae la IA generativa?\n¿Qué metodologías se recomiendan?";
DEF.nts="• Cambio de fondo: ingeniería más flexible, interdisciplinaria y orientada a datos.\n• Competencias: alfabetización en IA, interpretar modelos de aprendizaje automático, análisis de datos y ética.\n• IA generativa: mejora el aprendizaje si se integra con criterio pedagógico exige pensamiento crítico.\n• Metodologías: proyectos, laboratorios de datos, simulación, colaboración interdisciplinaria.\n• Idea clave: complementar los fundamentos, no sustituirlos.";
DEF.sum1="La ingeniería debe integrar IA y analítica a sus fundamentos para formar profesionales capaces de diseñar y gobernar sistemas inteligentes.";
DEF.orig="«La integración de estas áreas no implica sustituir los conocimientos tradicionales, sino complementarlos con herramientas que amplían la capacidad de análisis y diseño de los ingenieros contemporáneos.» (Santiago Moreno, 2026, p. 6)";
DEF.cri = "Los argumentos son razonables y coherentes, pero parcialmente sólidos, porque se basan en citas y no en evidencia propia.";
DEF.par = "Según Santiago Moreno (2026), incorporar la inteligencia artificial y la analítica en la ingeniería no significa dejar de lado lo que ya se enseñaba, sino integrar nuevas herramientas que le den al ingeniero más capacidad para analizar y diseñar.";
DEF.lg  = "Logre identificar mis fortalezas y debilidades, convertirlas en objetivos y armar un plan para mejorar estas caracteristicas y virtudes";
DEF.di  = "Durante esta actividad lo más complicado fue analizar los textos, ya que no me podia concentrar porque el texto era muy extenso. Como casi no puedo asistir a las sesiones en vivo mi participación es limitada y noté que el análisis de un nivel crítico requiere más criterio que la lectura literal";
DEF.res="Sostiene que la expansión de la IA y la analítica avanzada obliga a la ingeniería a formar profesionales que combinen fundamentos científicos con competencias en datos, aprendizaje automático, ética y pensamiento crítico. Propone metodologías activas tales como proyectos, laboratorios de datos, simulación, etc y una actualización constante de los planes de estudio. Concluye que las universidades que se adapten podrán formar quienes lideren la transformación tecnológica. ";
DEF.her="Claude y ChatGPT";
DEF.prm="1) Subí el material del curso y pedí que me explicara de forma más sencilla y acertada los temas. 2) Subí el editorial de Santiago Moreno (2026) y un enlace de La Salle como textos de la Fase 2 y le pedí que me describiera de que trata el texto. 3) Pedí que mejorara mi redacción de una forma más técnica y formal";
DEF.apo="La estructura de la página interactiva, una propuesta de redacción de los tres objetivos SMART a partir de mi diagnóstico, y un borrador de lectura literal, apuntes y resumen del editorial.";
DEF.ver="Contrasté el editorial con la nota de la Universidad de La Salle (2026), que presenta la ciencia de datos y la IA como disciplinas complementarias coincide con la idea de complementar y no sustituir.";
var PG=[["O1","O2","P","O3"],["O2","L","P","D"],["O1","O2","P","O3"],["O2","L","P","D"],["Repaso","Revisión semanal","O3","D"],["P","P","D",""],["Planear semana","D","",""]];
for(var i=0;i<4;i++)for(var j=0;j<7;j++)DEF["p"+i+j]=PG[j][i];
var fs=[].slice.call(document.querySelectorAll("input[id],textarea[id],select[id]"));
fs.forEach(function(f){
if(D[f.id]!==undefined){if(f.type==="checkbox")f.checked=D[f.id];else f.value=D[f.id]}else if(DEF[f.id]!==undefined)f.value=DEF[f.id];
f.addEventListener("input",function(){D[f.id]=f.type==="checkbox"?f.checked:f.value;save();if(f.id.match(/^[emart]\d$/))sw(f.id.slice(1));if(f.type==="range")document.getElementById("o"+f.id.slice(1)).textContent=f.value+"%";if(f.id[0]==="n")av();pg()})});
[1,2,3].forEach(function(n){sw(n);var r=document.getElementById("s"+n);document.getElementById("o"+n).textContent=r.value+"%"});
av();pg();
document.getElementById("pr").onclick=function(){try{window.print()}catch(e){}};
document.getElementById("rs").onclick=function(){if(this.dataset.s!=="1"){this.dataset.s="1";this.textContent="Confirmar: borrar todo";return}
D={};save();location.reload()};
go(0);
})();
