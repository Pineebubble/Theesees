'use strict';
/* Projects, what you see: the switcher next to "Theesees", New project, Rename, and the one-time notice when
   a workspace from before projects became its first project. The rules are in projects-core.js; the current
   project is remembered per browser (projectKey in workspace.js). Switching reloads the page, so every view
   starts clean in the other project. */
function projectSwitcherHTML(){
 const cur=data.project,all=alpha(data.projects,'name');
 return `<details class="project-switch more-menu"><summary title="Switch project"><span>${esc(cur.name)}</span><small>${esc(PROJECT_TYPES[cur.type]||'')}</small></summary><div class="more-items">
  <small class="project-menu-label">Projects</small>
  ${all.map(p=>p.id===cur.id?`<button class="project-current" aria-current="true" disabled><span>${esc(p.name)}</span><small>${esc(PROJECT_TYPES[p.type]||'')}</small></button>`:`<button data-project-open="${esc(p.id)}"><span>${esc(p.name)}</span><small>${esc(PROJECT_TYPES[p.type]||'')}</small></button>`).join('')}
  <hr><button data-project-new>New project…</button><button data-project-rename>Rename or change type…</button><button class="danger" data-project-delete>Delete this project…</button></div></details>`;
}
function renderProjectSwitcher(){const el=$('#project-switcher');if(el)el.innerHTML=projectSwitcherHTML();}
function projectOpen(id){try{localStorage.setItem(projectKey,id);}catch{}location.reload();}
const PROJECT_TYPE_NOTES={thesis:'Chapters, many themes and a long outline.',essay:'One argument, a few themes, a short outline.',review:'Organised around themes and how sources relate.',reading:'Papers, passages and thoughts; no outline or draft.'};
const projectTypeField=selected=>`<fieldset class="project-types"><legend>What are you working on?</legend><div>${Object.entries(PROJECT_TYPES).map(([k,v])=>`<label class="project-type-${k}"><input type="radio" name="type" value="${k}" ${k===selected?'checked':''}><strong>${esc(v)}</strong><small>${esc(PROJECT_TYPE_NOTES[k])}</small></label>`).join('')}</div></fieldset>`;
function projectCreate(){
 modal('New project',`<p>A project has its own themes, thoughts, outline and draft. Your papers, passages and discussions stay in one shared library, so you can use them in any project.</p><form><label>Project name<input name="name" required maxlength="120" placeholder="e.g. Seminar essay on feminist translation"></label>${projectTypeField('essay')}<p class="help">For now every paper in your library shows in every project; choosing papers for each project comes next.</p>${actions('Create project')}</form>`,f=>{
  const p=projectNew({name:f.get('name'),type:f.get('type')},uid);
  data.projects.push(p);if(!save()){data.projects.pop();return;}
  projectOpen(p.id);
 });
}
function projectRename(){
 const p=data.project;
 modal('Rename project',`<form><label>Project name<input name="name" required maxlength="120" value="${esc(p.name)}"></label>${projectTypeField(p.type)}${actions('Save')}</form>`,f=>{
  const before={name:p.name,type:p.type},name=f.get('name').trim();if(!name)throw Error('Enter a name.');
  Object.assign(p,{name,type:PROJECT_TYPES[f.get('type')]?f.get('type'):p.type});
  if(!save()){Object.assign(p,before);return;}
  closeModal();renderProjectSwitcher();toast('Project renamed.');
 });
}
/* Deleting a project moves it, with its themes, thoughts, outline and its own Trash, into the Trash of the
   project you land in; restoring it there brings it back whole. Papers, passages and discussions stay. */
function projectDelete(){
 const p=data.project;
 if(data.projects.length<2){toast('This is your only project. Create another one before deleting it, or rename this one.',6000);return;}
 const next=[...data.projects].filter(x=>x.id!==p.id).sort((a,b)=>String(b.updated).localeCompare(String(a.updated)))[0];
 const parts=[plural(p.keywords.length,'theme'),plural(p.claims.filter(c=>c.status!=='Abandoned').length,'thought'),plural((p.outline?.parts||[]).length,'outline section')];
 modal('Delete project?',`<p>Delete <strong>${esc(p.name)}</strong> and its ${parts.join(', ')}? It goes to the Trash of “${esc(next.name)}” for 30 days, where you can restore it whole.</p><p class="help">Your papers, passages and discussions are in the shared library and are not deleted.</p><form>${actions('Move to Trash')}</form>`,()=>{
  const before=data.projects.slice(),now=Date.now();
  next.trash.push({id:uid(),type:'project',item:p,at:new Date(now).toISOString(),expiresAt:now+trashLifetime});
  data.projects=data.projects.filter(x=>x.id!==p.id);
  try{localStorage.setItem(projectKey,next.id);}catch{}
  if(!save()){next.trash.pop();data.projects=before;try{localStorage.setItem(projectKey,p.id);}catch{}return;}
  location.reload();
 });
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-project-open],[data-project-new],[data-project-rename],[data-project-delete]');if(!el)return;
 el.closest('details')?.removeAttribute('open');
 const d=el.dataset;
 if(d.projectOpen)projectOpen(d.projectOpen);else if('projectNew' in d)projectCreate();else if('projectDelete' in d)projectDelete();else projectRename();
});
// Once, after a workspace from before projects became "My thesis": say so, and download a backup of it as it was.
async function projectsMovedNotice(){
 if(!projectsMoved)return;
 let old=null;try{old=JSON.parse(projectsMoved);}catch{}
 if(!old||!(old.papers?.length||old.passages?.length||old.threads?.length||projectsHaveContent(old))){toast(`Theesees now has projects. Your workspace is the project “${data.project.name}”.`,6000);return;}
 try{const b=await buildBackup(old);bkSave(b.blob,b.name.replace('theesees-backup','theesees-before-projects'));
  toast(`Theesees now has projects: all your work is in the project “${data.project.name}”. A backup from before the change was downloaded.`,9000);}
 catch{toast(`Theesees now has projects: all your work is in the project “${data.project.name}”. A copy from before the change is kept in this browser.`,9000);}
}
renderProjectSwitcher();
setTimeout(projectsMovedNotice,800);
