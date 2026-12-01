'use strict';
/* Projects: one Theesees workspace can hold several pieces of work (a thesis, an essay, a review…) that share
   one library. The rules are here, without any browser (tested in Node by projects-check.cjs).

   Shared by every project (stored at the top level): papers, passages, discussions, about, zoteroSeen.
   Each project's own (stored in data.projects[i]): themes (keywords) and how they connect (edges), thoughts
   (claims), the outline with its drafts, the reading summary, and Trash.

   The rest of the app keeps writing data.keywords, data.claims and so on: projectsBind gives the workspace
   object hidden properties with those names that point into the current project. Being hidden, they are
   left out when the workspace is saved, backed up, synced or copied with structuredClone, so the saved form
   is always {papers, passages, threads, …, projects:[…]}. Which project is current is a per-browser choice,
   not part of the workspace. */
const PROJECT_FIELDS={keywords:()=>[],edges:()=>[],claims:()=>[],outline:()=>({parts:[]}),summary:()=>'',trash:()=>[]};
const PROJECT_TYPES={thesis:'Thesis or dissertation',essay:'Essay or article',review:'Literature review',reading:'Just reading'};

function projectNew({name,type='thesis'},newId,now=new Date().toISOString()){
 const p={id:newId(),name:String(name||'').trim()||'Untitled project',type:PROJECT_TYPES[type]?type:'thesis',created:now,updated:now};
 for(const [f,make] of Object.entries(PROJECT_FIELDS))p[f]=make();
 return p;
}
/* Brings a saved workspace into the projects form. A workspace from before projects becomes one project,
   "My thesis", holding everything it had (or "My first project" when it is empty). Returns whether it
   changed; nothing is deleted. */
function projectsMigrate(d,newId,now=new Date().toISOString()){
 if(Array.isArray(d.projects)&&d.projects.length){
  for(const p of d.projects)for(const [f,make] of Object.entries(PROJECT_FIELDS))if(p[f]===undefined)p[f]=make();
  return false;
 }
 const had=['keywords','claims'].some(f=>(d[f]||[]).length)||(d.outline?.parts||[]).length||(d.papers||[]).length;
 const p=projectNew({name:had?'My thesis':'My first project',type:'thesis'},newId,now);
 for(const f of Object.keys(PROJECT_FIELDS)){if(d[f]!==undefined)p[f]=d[f];delete d[f];}
 d.projects=[p];
 return true;
}
// Points data.keywords, data.claims… (and data.project) at the current project; currentId() names it.
function projectsBind(d,currentId){
 const cur=()=>d.projects.find(p=>p.id===currentId())||d.projects[0];
 for(const f of Object.keys(PROJECT_FIELDS))Object.defineProperty(d,f,{get:()=>cur()[f],set:v=>{cur()[f]=v;},enumerable:false,configurable:true});
 Object.defineProperty(d,'project',{get:cur,enumerable:false,configurable:true});
 return d;
}
// A saved workspace can be read without binding: these count across every project (for summaries).
const projectsAll=(d,f)=>Array.isArray(d.projects)?d.projects.flatMap(p=>p[f]||[]):(d[f]||[]);
const projectsHaveContent=d=>projectsAll(d,'keywords').length>0||projectsAll(d,'claims').length>0||(Array.isArray(d.projects)?d.projects.some(p=>(p.outline?.parts||[]).length):(d.outline?.parts||[]).length>0);

if(typeof module!=='undefined')module.exports={PROJECT_FIELDS,PROJECT_TYPES,projectNew,projectsMigrate,projectsBind,projectsAll,projectsHaveContent};
