const root = document.querySelector("#viewRoot");
const requestedView = new URLSearchParams(location.search).get("view") || location.hash.slice(1);
const validViews = new Set(["home", "graph", "projects", "documents", "gallery"]);
const state = { catalog: null, view: validViews.has(requestedView) ? requestedView : "home", selectedProject: "GAME-001", selectedDoc: null, query: "" };
const $ = (selector, scope = document) => scope.querySelector(selector);
const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

async function loadCatalog() {
  const response = await fetch("/studio-gallery/catalog.json", { cache: "no-store" });
  if (!response.ok) throw new Error("No se pudo cargar el catálogo.");
  state.catalog = await response.json();
  $("#projectCount").textContent = String(state.catalog.projects.length).padStart(2, "0");
  renderSidebar();
  render();
}

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderSidebar() {
  const project = state.catalog.projects[0];
  $("#sidebarTree").innerHTML = `
    <button class="tree-button" data-view="graph"><span class="tree-bullet">◆</span> AndyDev Game Lab</button>
    <div class="tree-branch">
      <button class="tree-button" data-view="projects">▣ Projects (${state.catalog.projects.length})</button>
      ${state.catalog.projects.map((item) => `<button class="tree-button" data-project="${esc(item.id)}">↳ ${esc(item.id)} · ${esc(item.name)}</button>`).join("")}
      <button class="tree-button" data-view="documents">▤ Studio documents</button>
      <button class="tree-button" data-view="gallery">▧ Visual library (${state.catalog.images.length})</button>
    </div>`;
}

function go(view) {
  state.view = view;
  history.replaceState(null, "", `#${view}`);
  state.selectedDoc = null;
  render();
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $("#breadcrumb").textContent = view.toUpperCase();
}

function projectCard(project) {
  return `<button class="project-card" data-project="${esc(project.id)}">
    <div class="project-cover"><span class="project-id">${esc(project.id)}</span><span class="dino">🦖</span></div>
    <div class="project-body"><h3>${esc(project.name)}</h3><p>${esc(project.description)}</p><div class="card-meta"><span class="tag">${esc(project.status)}</span><span>${project.documents.length} DOCUMENTS ↗</span></div></div>
  </button>`;
}

function renderHome() {
  const catalog = state.catalog;
  root.innerHTML = `
    <div class="page-head"><div><div class="eyebrow">STUDIO / HOME</div><h1>Make worlds.<br>Build experiences.</h1><p>Un espacio visual para explorar los juegos, sus decisiones, documentos y recursos creativos.</p></div><div class="head-stat"><strong>${catalog.projects.length.toString().padStart(2, "0")}</strong>ACTIVE PROJECTS</div></div>
    <section class="hero"><div><div class="eyebrow">WELCOME TO THE LAB</div><h2>Ideas become worlds.<br><em>Worlds become games.</em></h2><p>Explora el estudio desde una vista general, entra a cada proyecto y navega por su documentación sin perder el contexto.</p><button class="primary-button" data-view="graph">Explorar el grafo ↗</button></div><div class="hero-art"><div class="orbit"><div class="orbit-core">AD</div><i class="orbit-node one"></i><i class="orbit-node two"></i><i class="orbit-node three"></i></div></div></section>
    <div class="stat-grid"><div class="stat-card"><strong>${catalog.projects.length.toString().padStart(2, "0")}</strong><span>ACTIVE PROJECTS</span></div><div class="stat-card"><strong>${catalog.studioDocuments.length + catalog.projects.reduce((n,p)=>n+p.documents.length,0)}</strong><span>DOCUMENTS INDEXED</span></div><div class="stat-card"><strong>${catalog.images.length.toString().padStart(2, "0")}</strong><span>VISUAL ASSETS</span></div></div>
    <div class="section-row"><h3>Active projects</h3><button class="text-link" data-view="projects">VIEW ALL ↗</button></div>
    <div class="project-grid">${catalog.projects.map(projectCard).join("")}</div>
    <div class="section-row"><h3>Ideas on the horizon</h3><button class="text-link" data-view="graph">EXPLORE STUDIO ↗</button></div>
    <div class="idea-grid">${catalog.ideas.map((idea)=>`<article class="idea-card"><span>${esc(idea.id)} / PARKED</span><h3>${esc(idea.title)}</h3><p>Idea registrada para explorarla en una futura etapa.</p></article>`).join("") || '<div class="empty-state">No hay ideas registradas.</div>'}</div>
    <p class="head-stat" style="margin-top:24px">CATALOG GENERATED · ${new Date(catalog.generatedAt).toLocaleString("es-MX")}</p>`;
}

function renderProjects() {
  root.innerHTML = `<div class="page-head"><div><div class="eyebrow">STUDIO / PORTFOLIO</div><h1>Projects</h1><p>Proyectos activos del estudio. Selecciona uno para abrir su galería y documentación.</p></div><div class="head-stat"><strong>${state.catalog.projects.length}</strong>PROJECTS</div></div><div class="project-grid">${state.catalog.projects.map(projectCard).join("")}</div>`;
}

function renderGraph() {
  const nodes = [
    { id:"studio", x:24,y:185,w:160,h:64,kind:"root",title:"AndyDev Game Lab",sub:"STUDIO ROOT" },
    { id:"projects",x:230,y:70,w:145,h:62,title:"Projects",sub:`${state.catalog.projects.length} ACTIVE` },
    { id:"game",x:435,y:70,w:155,h:62,title:"GAME-001",sub:"DESIGN · IN PROGRESS" },
    { id:"docs",x:230,y:300,w:145,h:62,title:"Studio docs",sub:`${state.catalog.studioDocuments.length} DOCUMENTS` },
    { id:"ideas",x:435,y:300,w:155,h:62,title:"Ideas backlog",sub:`${state.catalog.ideas.length} PARKED IDEAS` },
    { id:"visuals",x:640,y:300,w:145,h:62,title:"Visual library",sub:`${state.catalog.images.length} ASSETS` }
  ];
  root.innerHTML = `
    <div class="page-head"><div><div class="eyebrow">STUDIO / MAP</div><h1>Studio graph</h1><p>El mapa conecta el estudio, sus proyectos y sus recursos. Selecciona un nodo para abrir su contenido.</p></div><div class="head-stat"><strong>06</strong>GRAPH NODES</div></div>
    <div class="graph-layout"><div class="panel graph-panel"><div class="graph-toolbar"><span>INTERACTIVE STRUCTURE / MAIN BRANCHES</span><span>CLICK A NODE TO EXPLORE</span></div><div class="graph-canvas">
      <svg class="graph-svg" viewBox="0 0 820 440" preserveAspectRatio="none"><path class="graph-edge" d="M184 217 C205 217 210 101 230 101"/><path class="graph-edge" d="M375 101 L435 101"/><path class="graph-edge" d="M184 217 C205 217 210 331 230 331"/><path class="graph-edge" d="M375 331 L435 331"/><path class="graph-edge" d="M590 331 L640 331"/></svg>
      ${nodes.map((node)=>`<button class="graph-node ${node.kind||""}" data-node="${node.id}" style="left:${node.x}px;top:${node.y}px;width:${node.w}px"><span class="node-kicker">${node.kind?"ROOT":"BRANCH"}</span><strong>${node.title}</strong><small>${node.sub}</small></button>`).join("")}
    </div></div><aside class="panel graph-side" id="graphInfo"><div class="eyebrow">NODE INSPECTOR</div><h3>AndyDev Game Lab</h3><p>La raíz del estudio. Desde aquí puedes entrar a proyectos activos, documentación compartida e ideas futuras.</p><div class="side-number">01</div><button data-view="projects">Open projects ↗</button></aside></div>`;
}

function renderDocuments() {
  const docs = [...state.catalog.studioDocuments, ...state.catalog.projects.flatMap((project)=>project.documents)];
  const filtered = docs.filter((doc)=>doc.path.toLowerCase().includes(state.query.toLowerCase()) || doc.title.toLowerCase().includes(state.query.toLowerCase()));
  root.innerHTML = `<div class="page-head"><div><div class="eyebrow">STUDIO / KNOWLEDGE BASE</div><h1>Documents</h1><p>Documentación indexada desde el repositorio. Abre cualquier archivo para leerlo dentro de la galería.</p></div><input id="docSearch" class="filter-input" placeholder="Search documents..." value="${esc(state.query)}"></div><div class="section-row"><h3>${filtered.length} documents found</h3><span class="head-stat">MARKDOWN INDEX</span></div><div class="doc-list">${filtered.map((doc)=>`<button class="doc-card" data-doc="${esc(doc.path)}"><div class="doc-icon">▤</div><strong>${esc(doc.title)}</strong><small>${esc(doc.path)}</small></button>`).join("") || '<div class="empty-state">No hay documentos que coincidan.</div>'}</div>`;
}

function renderGallery() {
  const images = state.catalog.images;
  root.innerHTML = `<div class="page-head"><div><div class="eyebrow">STUDIO / ASSET LIBRARY</div><h1>Visual library</h1><p>Imágenes y recursos visuales encontrados dentro del repositorio. El catálogo se actualiza automáticamente al iniciar la web.</p></div><div class="head-stat"><strong>${images.length.toString().padStart(2,"0")}</strong>ASSETS FOUND</div></div><div class="visual-grid">${images.map((image)=>`<a class="visual-tile" href="/${esc(image.path)}" target="_blank"><img src="/${esc(image.path)}" alt="${esc(image.name)}" loading="lazy"><span>${esc(image.name)}</span></a>`).join("") || '<div class="empty-visual"><strong>Your visual library starts here.</strong>No se encontraron imágenes dentro del repositorio todavía. Cuando agregues concept art, capturas o referencias visuales, aparecerán aquí automáticamente.</div>'}</div>`;
}

function renderProject(projectId) {
  const project = state.catalog.projects.find((item)=>item.id===projectId);
  if (!project) return;
  state.view = "project";
  $("#breadcrumb").textContent = project.id;
  root.innerHTML = `<div class="page-head"><div><div class="eyebrow">PROJECT / ${esc(project.id)}</div><h1>${esc(project.name)}</h1><p>${esc(project.description)}</p></div><div class="head-stat"><strong>${project.documents.length.toString().padStart(2,"0")}</strong>DOCUMENTS</div></div><div class="hero" style="margin-bottom:22px"><div><div class="eyebrow">PROJECT STATUS / ${esc(project.status.toUpperCase())}</div><h2>Explore the design.<br><em>Understand the world.</em></h2><p>Una vista concentrada del proyecto, con acceso a sus documentos, sistemas y recursos visuales.</p><button class="primary-button" data-doc="${esc(project.root)}/PROJECT_BRIEF.md">Open project brief ↗</button></div><div class="hero-art"><div class="orbit"><div class="orbit-core">🦖</div><i class="orbit-node one"></i><i class="orbit-node two"></i><i class="orbit-node three"></i></div></div></div><div class="section-row"><h3>Project documents</h3><span class="head-stat">${project.documents.length} FILES</span></div><div class="doc-list">${project.documents.map((doc)=>`<button class="doc-card" data-doc="${esc(doc.path)}"><div class="doc-icon">▤</div><strong>${esc(doc.title)}</strong><small>${esc(doc.path)}</small></button>`).join("")}</div><div class="section-row"><h3>Project visuals</h3></div><div class="visual-grid">${project.images.map((image)=>`<a class="visual-tile" href="/${esc(image.path)}" target="_blank"><img src="/${esc(image.path)}" alt="${esc(image.name)}"><span>${esc(image.name)}</span></a>`).join("") || '<div class="empty-visual"><strong>No visual assets yet.</strong>La galería se llenará al añadir imágenes al directorio del proyecto.</div>'}</div>`;
}

function resolveMarkdownTarget(target) {
  if (/^(https?:|mailto:|#|\/)/i.test(target)) return target;
  const folder = state.selectedDoc ? state.selectedDoc.split("/").slice(0,-1).join("/") : "";
  return "/" + [folder, target].filter(Boolean).join("/");
}

function inlineMarkdown(text) {
  let value = esc(text);
  value = value.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_match, alt, target) => `<img alt="${alt}" src="${esc(resolveMarkdownTarget(target))}" style="max-width:100%;border-radius:10px">`);
  value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, target) => {
    const href = resolveMarkdownTarget(target);
    const external = /^https?:/i.test(href);
    return `<a href="${esc(href)}" ${external ? 'target="_blank" rel="noreferrer"' : ""}>${label}</a>`;
  });
  value = value.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  value = value.replace(/`([^`]+)`/g, "<code>$1</code>");
  return value;
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g,"").split("\n");
  const out = [];
  let list = null, code = false, codeLines = [], quote = false, table = false;
  const closeList = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      closeList();
      if (code) { out.push(`<pre><code>${esc(codeLines.join("\n"))}</code></pre>`); codeLines=[]; code=false; }
      else code=true;
      continue;
    }
    if (code) { codeLines.push(line); continue; }
    if (!line.trim()) { closeList(); continue; }
    if (/^\|?\s*:?-{3,}/.test(line)) continue;
    if (line.startsWith("|")) {
      closeList();
      const cells = line.split("|").slice(1,-1).map((cell)=>cell.trim());
      if (!table) { out.push("<table><tbody>"); table=true; }
      out.push("<tr>"+cells.map((cell)=>`<td>${inlineMarkdown(cell)}</td>`).join("")+"</tr>");
      continue;
    } else if (table) { out.push("</tbody></table>"); table=false; }
    const heading = line.match(/^(#{1,6})\s+(.+)/);
    if (heading) { closeList(); const level=heading[1].length; out.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`); continue; }
    if (/^\s*---+\s*$/.test(line)) { closeList(); out.push("<hr>"); continue; }
    if (line.startsWith(">")) { closeList(); out.push(`<blockquote>${inlineMarkdown(line.replace(/^>\s?/,""))}</blockquote>`); continue; }
    const item = line.match(/^\s*[-*+]\s+(.+)/);
    if (item) { if (list!=="ul") { closeList(); list="ul"; out.push("<ul>"); } out.push(`<li>${inlineMarkdown(item[1])}</li>`); continue; }
    const ordered = line.match(/^\s*\d+\.\s+(.+)/);
    if (ordered) { if (list!=="ol") { closeList(); list="ol"; out.push("<ol>"); } out.push(`<li>${inlineMarkdown(ordered[1])}</li>`); continue; }
    closeList();
    out.push(`<p>${inlineMarkdown(line)}</p>`);
  }
  closeList();
  if (table) out.push("</tbody></table>");
  if (code) out.push(`<pre><code>${esc(codeLines.join("\n"))}</code></pre>`);
  return out.join("\n");
}

async function openDocument(filePath) {
  state.selectedDoc = filePath;
  state.view = "document";
  $("#breadcrumb").textContent = filePath.split("/").pop().toUpperCase();
  root.innerHTML = '<div class="loading">Loading document…</div>';
  try {
    const response = await fetch("/" + filePath);
    if (!response.ok) throw new Error("Document not found");
    const markdown = await response.text();
    root.innerHTML = `<div class="page-head"><div><div class="eyebrow">DOCUMENT / REPOSITORY SOURCE</div><h1>${esc(filePath.split("/").pop().replace(".md","").replaceAll("-"," "))}</h1><p>${esc(filePath)}</p></div><button class="secondary-button" data-view="documents">← All documents</button></div><article class="panel document-preview">${markdownToHtml(markdown)}</article>`;
  } catch (error) {
    root.innerHTML = `<div class="empty-state">No se pudo abrir el documento: ${esc(error.message)}</div>`;
  }
}

function render() {
  if (!state.catalog) return;
  const views = { home:renderHome, graph:renderGraph, projects:renderProjects, documents:renderDocuments, gallery:renderGallery };
  (views[state.view] || renderHome)();
  document.querySelectorAll(".nav-item").forEach((button)=>button.classList.toggle("active",button.dataset.view===state.view));
  $("#breadcrumb").textContent = state.view.toUpperCase();
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  const projectButton = event.target.closest("[data-project]");
  const docButton = event.target.closest("[data-doc]");
  const nodeButton = event.target.closest("[data-node]");
  if (viewButton) { go(viewButton.dataset.view); return; }
  if (projectButton) { renderProject(projectButton.dataset.project); return; }
  if (docButton) { openDocument(docButton.dataset.doc); return; }
  if (nodeButton) {
    const node = nodeButton.dataset.node;
    document.querySelectorAll(".graph-node").forEach((item)=>item.classList.toggle("selected",item===nodeButton));
    const info = $("#graphInfo");
    const details = {
      studio:["AndyDev Game Lab","Raíz del estudio: portafolio, reglas compartidas y documentación.","01","home"],
      projects:["Projects","Proyectos activos y su estructura documental.",""+state.catalog.projects.length,"projects"],
      game:["GAME-001 · Cacería de dinosaurios","Diseño de exploración, cacería, fauna y supervivencia.",""+state.catalog.projects[0].documents.length,"project"],
      docs:["Studio documents","Metodología, procesos, plantillas y operación del estudio.",""+state.catalog.studioDocuments.length,"documents"],
      ideas:["Ideas backlog","Conceptos capturados que todavía no son proyectos activos.",""+state.catalog.ideas.length,"home"],
      visuals:["Visual library","Imágenes y recursos visuales localizados en el repositorio.",""+state.catalog.images.length,"gallery"]
    }[node];
    info.innerHTML = `<div class="eyebrow">NODE INSPECTOR</div><h3>${esc(details[0])}</h3><p>${esc(details[1])}</p><div class="side-number">${esc(details[2])}</div><button id="nodeOpen">Open branch ↗</button>`;
    $("#nodeOpen").addEventListener("click",()=>details[3]==="project"?renderProject("GAME-001"):go(details[3]));
    return;
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "docSearch") {
    const position = event.target.selectionStart;
    state.query = event.target.value;
    renderDocuments();
    const input = $("#docSearch");
    input.focus();
    input.setSelectionRange(position,position);
  }
});

$("#refreshButton").addEventListener("click", async () => {
  try { await loadCatalog(); notify("Catálogo actualizado desde el repositorio."); }
  catch (error) { notify(error.message); }
});
document.querySelectorAll(".nav-item").forEach((button)=>button.addEventListener("click",()=>go(button.dataset.view)));
loadCatalog().catch((error)=>{root.innerHTML=`<div class="empty-state">${esc(error.message)}</div>`;});
