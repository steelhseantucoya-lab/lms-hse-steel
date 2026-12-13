const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const state = { view:"inicio", docFilter:"Todos", equipment:"Bulldozer", reportSent:false };
const docs = [
 {name:"Procedimientos de trabajo",group:"Procedimientos",detail:"Operaciones · Mantención · Shifting",code:"PRO-HSE",version:"Según control documental"},
 {name:"Estándares de seguridad",group:"Estándares",detail:"Requisitos y controles críticos",code:"EST-HSE",version:"Según control documental"},
 {name:"Afiches informativos HSE",group:"Difusión",detail:"Campañas y comunicaciones preventivas",code:"DIF-HSE",version:"Según control documental"},
 {name:"Reportes internos HSE",group:"Reportes",detail:"Informes y registros internos",code:"REG-HSE",version:"Según control documental"},
 {name:"Mapa geotécnico",group:"Operaciones",detail:"Condiciones y restricciones del área",code:"GEO",version:"Según control documental"},
 {name:"Plan de tránsito",group:"Operaciones",detail:"Circulación e interacción de equipos",code:"TRA",version:"Según control documental"},
 {name:"Reportes Flash APP",group:"Reportes",detail:"Alertas y difusión de eventos",code:"FLASH",version:"Según control documental"},
 {name:"ARTP aplicables",group:"Operaciones",detail:"Análisis de riesgos de tareas planificadas",code:"ARTP",version:"Según control documental"}
];
const risks = {
 Bulldozer:{task:"Operación en botadero de ripios",event:"Interacción equipo-persona / atropello",edc:"Equipos pesados",controls:["Segregación y delimitación del área de trabajo","Control de puntos ciegos y visibilidad","Comunicación radial y coordinación operacional","Inspección preoperacional y condiciones del equipo"]},
 "Camión tolva":{task:"Carga, traslado y descarga de material",event:"Colisión, volcamiento e interacción de equipos",edc:"Equipos pesados",controls:["Control de velocidad y rutas autorizadas","Segregación de zonas de carga y descarga","Inspección preoperacional","Comunicación y coordinación con equipos de apoyo"]},
 Motoniveladora:{task:"Perfilado y nivelación",event:"Atropello e interacción de equipos",edc:"Equipos pesados",controls:["Distancias de seguridad y segregación","Control de puntos ciegos","Señalización del área","Coordinación radial"]},
 Excavadora:{task:"Movimiento y carguío de material",event:"Golpeado por equipo o material",edc:"Equipos pesados",controls:["Control del radio de giro","Segregación del área de trabajo","Inspección del terreno","Coordinación de maniobras"]},
 "Rodillo compactador":{task:"Compactación de caminos",event:"Atropello o pérdida de control",edc:"Equipos pesados",controls:["Control de tránsito","Inspección preoperacional","Segregación del área","Control de pendientes"]}
};
const pageTitles={inicio:"Panel principal",documental:"Módulo 1 · Gestión documental",miper:"Módulo 2 · MIPER",autorreporte:"Módulo 3 · Autorreporte HSE inteligente"};
function header(kicker,title,desc){return `<div class="page-head"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div><span class="date-label">STEEL INGENIERÍA · ANTUCOYA</span></div>`}
function render(){
 $("#pageTitle").textContent=pageTitles[state.view];
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===state.view));
 $("#content").innerHTML=({inicio:dashboard,documental:documental,miper:miper,autorreporte:autorreporte}[state.view])();
 bind();
}
function dashboard(){return header("PORTAL INTEGRAL HSE","Gestión preventiva a la vista de todos","Información general, desempeño y compromisos de seguridad. Los indicadores se conectarán a datos reales en la siguiente etapa.")+`
 <section class="hero"><div><div class="eyebrow">SEGURIDAD · PREVENCIÓN · MEJORA CONTINUA</div><h2>La prevención se construye entre todos.</h2><p>Consulta la información preventiva, conoce el estado de la gestión HSE y participa reportando condiciones y eventos. La transparencia se basa en datos verificables y acciones trazables.</p></div><div class="hero-tag">IDENTIDAD <b>STEEL</b><br>GESTIÓN HSE</div></section>
 <div class="kpi-grid">
  ${kpi("▤","—","Documentos vigentes","Sin conexión a datos reales")}
  ${kpi("✓","—","Toma de conocimiento","Pendiente de integración")}
  ${kpi("✳","—","Autorreportes recibidos","Sin registros conectados")}
  ${kpi("↗","—","Acciones cerradas a tiempo","Sin registros conectados")}
 </div>
 <div class="grid-2">
  <section class="panel"><div class="panel-head"><div><h3>Indicadores de gestión HSE</h3><div class="panel-sub">Los porcentajes se calcularán desde registros validados.</div></div><span class="pill gray">EN PREPARACIÓN</span></div>
   ${bar("Gestión documental","—")} ${bar("Toma de conocimiento","—")} ${bar("Evaluaciones aprobadas","—")} ${bar("Cumplimiento de acciones","—")}
   <div class="notice">Los indicadores permanecerán sin cifras hasta conectar las fuentes oficiales. No publicaremos porcentajes ficticios como si fueran resultados reales.</div>
  </section>
  <section class="panel"><div class="panel-head"><div><h3>Transparencia y compromisos</h3><div class="panel-sub">Información general visible para todos.</div></div></div>
   <div class="status-list"><div class="status-item"><span>Documentos y estándares</span><span class="pill gray">Por integrar</span></div><div class="status-item"><span>Riesgos y controles MIPER</span><span class="pill gray">Por integrar</span></div><div class="status-item"><span>Autorreportes y alertas</span><span class="pill gray">Por integrar</span></div><div class="status-item"><span>Planes de acción</span><span class="pill gray">Por integrar</span></div></div>
  </section>
 </div>
 <div class="module-cards">
  ${moduleCard("MÓDULO 01","Gestión documental","Procedimientos, estándares, afiches, mapa geotécnico y toma de conocimiento.","documental")}
  ${moduleCard("MÓDULO 02","MIPER STEEL","Actividades, tareas, peligros, eventos no deseados, EDC y controles.","miper")}
  ${moduleCard("MÓDULO 03","Autorreporte HSE con IA","Reporte sencillo para trabajadores y análisis técnico asistido por IA.","autorreporte")}
 </div>`}
function kpi(ic,value,label,note){return `<article class="kpi"><div class="kpi-top"><span class="kpi-icon">${ic}</span><span class="pill gray">SIN DATOS</span></div><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-note">${note}</div></article>`}
function bar(name,val){return `<div class="bar-row"><span>${name}</span><div class="bar-track"></div><span class="bar-value">${val}</span></div>`}
function moduleCard(n,t,d,target){return `<article class="module-card"><div class="number">${n}</div><h3>${t}</h3><p>${d}</p><button data-go="${target}">INGRESAR AL MÓDULO →</button></article>`}
function documental(){const groups=["Todos","Procedimientos","Estándares","Difusión","Reportes","Operaciones"];return header("MÓDULO 01","Gestión documental","Repositorio centralizado de documentación HSE, con control de vigencia, versiones y toma de conocimiento.")+`
 <div class="panel"><div class="panel-head"><div><h3>Biblioteca documental STEEL</h3><div class="panel-sub">Documentos oficiales que deberán ser cargados y aprobados por HSE.</div></div><span class="pill gray">CATÁLOGO BASE</span></div>
 <div class="toolbar"><input id="docSearch" class="field" placeholder="Buscar documento..."></div>
 <div class="filter-row">${groups.map(g=>`<button class="filter ${state.docFilter===g?"active":""}" data-doc-filter="${g}">${g}</button>`).join("")}</div>
 <div class="doc-list" id="docList">${docRows(docs)}</div></div>
 <div class="grid-2"><section class="panel"><h3>Toma de conocimiento</h3><p class="panel-sub">Registro de lectura, versión consultada, fecha y usuario.</p><span class="pill gray">PENDIENTE DE INTEGRACIÓN</span></section><section class="panel"><h3>Evaluaciones</h3><p class="panel-sub">Evaluaciones asociadas a documentos y estándares, con exigencia definida por HSE.</p><span class="pill gray">PENDIENTE DE INTEGRACIÓN</span></section></div>`}
function docRows(list){return list.map(d=>`<article class="doc-row"><span class="doc-icon">▤</span><div class="doc-info"><strong>${d.name}</strong><small>${d.detail}</small></div><div class="doc-meta"><b>${d.code}</b><br>${d.version}</div></article>`).join("")||'<div class="empty">No se encontraron documentos.</div>'}
function miper(){const names=Object.keys(risks),r=risks[state.equipment];return header("MÓDULO 02","MIPER STEEL Ingeniería","Consulta estructurada de actividades, tareas, eventos no deseados, EDC y controles preventivos.")+`
 <section class="panel"><div class="panel-head"><div><h3>Consulta por equipo y actividad</h3><div class="panel-sub">Contenido demostrativo; debe reemplazarse por la MIPER oficial aprobada.</div></div><span class="pill amber">MATRIZ POR VALIDAR</span></div>
 <div class="toolbar"><select class="field" id="equipmentSelect">${names.map(n=>`<option ${state.equipment===n?"selected":""}>${n}</option>`).join("")}</select></div>
 <div class="risk-detail"><div class="risk-box"><h4>ACTIVIDAD / TAREA</h4><p>${r.task}</p><h4>EVENTO NO DESEADO</h4><p>${r.event}</p><h4>EDC RELACIONADO</h4><span class="pill gray">${r.edc}</span></div><div class="risk-box"><h4>CONTROLES A VERIFICAR</h4><ul>${r.controls.map(c=>`<li>${c}</li>`).join("")}</ul></div></div>
 <div class="notice">La probabilidad, consecuencia y nivel de riesgo no se estiman en esta maqueta. Se incorporarán usando la metodología oficial STEEL / Antucoya, sin inventar puntajes ni controles.</div></section>
 <div class="grid-2"><section class="panel"><h3>Relación con EDC</h3><p class="panel-sub">Vinculación con estándares y controles críticos aplicables a la tarea.</p><span class="pill gray">POR VALIDAR CON DOCUMENTACIÓN OFICIAL</span></section><section class="panel"><h3>Conexión con Autorreporte IA</h3><p class="panel-sub">La IA consultará esta matriz para fundamentar la clasificación y proponer acciones coherentes con los controles aprobados.</p><span class="pill gray">INTEGRACIÓN PENDIENTE</span></section></div>`}
function autorreporte(){return header("MÓDULO 03","Autorreporte HSE inteligente","El trabajador describe el evento y adjunta una fotografía. La IA realizará el análisis técnico en la versión conectada.")+`
 <div class="grid-2"><section class="panel"><div class="panel-head"><div><h3>Nuevo autorreporte</h3><div class="panel-sub">Formulario simplificado para trabajadores.</div></div><span class="pill gray">MAQUETA</span></div>
 <form id="reportForm" class="form-grid">
  <div class="form-field"><label for="eventType">TIPO DE EVENTO</label><select id="eventType" class="field"><option>Condición insegura</option><option>Acción subestándar</option><option>Casi accidente</option><option>Accidente</option><option>Otro evento</option></select></div>
  <div class="form-field"><label for="reportArea">ÁREA DE TRABAJO (SI SE CONOCE)</label><input id="reportArea" class="field" placeholder="Ej. Botadero de ripios"></div>
  <div class="form-field full"><label for="reportDescription">¿QUÉ OCURRIÓ?</label><textarea id="reportDescription" class="field" required placeholder="Describe brevemente lo que observaste o sucedió..."></textarea></div>
  <div class="form-field full"><label>FOTOGRAFÍA DEL EVENTO</label><div class="upload-box">Adjunta una fotografía como evidencia<input type="file" id="reportPhoto" accept="image/*"></div></div>
  <div class="form-field full"><button class="btn" type="submit">SIMULAR ENVÍO DEL REPORTE →</button></div>
 </form><div id="reportResult" class="report-result hidden"></div></section>
 <section class="panel"><h3>¿Qué realizará la IA?</h3><div class="status-list" style="margin-top:17px"><div class="status-item"><span>Analizar descripción y fotografía</span><span class="pill gray">IA</span></div><div class="status-item"><span>Clasificar el evento</span><span class="pill gray">IA</span></div><div class="status-item"><span>Consultar MIPER y EDC</span><span class="pill gray">IA</span></div><div class="status-item"><span>Evaluar riesgo preliminar</span><span class="pill gray">IA + validación</span></div><div class="status-item"><span>Proponer plan de acción</span><span class="pill gray">IA</span></div><div class="status-item"><span>Generar folio y respaldo PDF</span><span class="pill gray">Sistema</span></div><div class="status-item"><span>Enviar correo a HSE y supervisores</span><span class="pill gray">Sistema</span></div></div><div class="notice">La IA entregará una propuesta técnica para revisión humana. Eventos graves o críticos activarán el protocolo de escalamiento sin esperar al análisis automatizado.</div></section></div>`}
function bind(){
 $$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
 $("#docSearch")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();$("#docList").innerHTML=docRows(filteredDocs().filter(d=>(d.name+" "+d.detail+" "+d.code).toLowerCase().includes(q)))});
 $$("[data-doc-filter]").forEach(b=>b.addEventListener("click",()=>{state.docFilter=b.dataset.docFilter;render()}));
 $("#equipmentSelect")?.addEventListener("change",e=>{state.equipment=e.target.value;render()});
 $("#reportForm")?.addEventListener("submit",e=>{e.preventDefault();const desc=$("#reportDescription").value.trim();if(!desc)return;const file=$("#reportPhoto").files[0];$("#reportResult").classList.remove("hidden");$("#reportResult").innerHTML=`<h3>Reporte preparado · DEMO-0001</h3><p><b>Tipo:</b> ${escapeHtml($("#eventType").value)}<br><b>Área:</b> ${escapeHtml($("#reportArea").value||"No indicada")}<br><b>Descripción:</b> ${escapeHtml(desc)}<br><b>Fotografía:</b> ${file?escapeHtml(file.name):"No adjuntada"}</p><p>En la versión conectada, la IA analizará la evidencia, consultará la MIPER, generará el plan de acción y enviará el respaldo a HSE y a todos los supervisores de Operaciones.</p><span class="pill amber">SIMULACIÓN · NO SE GUARDÓ NI ENVIÓ</span>`});
}
function filteredDocs(){return state.docFilter==="Todos"?docs:docs.filter(d=>d.group===state.docFilter)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function go(view){state.view=view;$("#sidebar").classList.remove("open");render()}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
render();