const assert=require('node:assert/strict');
const {projectNew,projectsMigrate,projectsBind,projectsAll,projectsHaveContent}=require('./dist/projects-core.js');
let n=0;const newId=()=>'id'+(++n);

// A workspace from before projects becomes one project holding all its themes, thoughts, outline, summary and
// Trash; papers, passages, discussions and About stay shared at the top. Nothing is lost.
const before={keywords:[{id:'k1',title:'Theme'}],edges:[{a:'k1',b:'k1'}],papers:[{id:'p1',keywords:['k1']}],passages:[{id:'h1'}],threads:[{id:'t1'}],summary:'notes',claims:[{id:'c1'}],outline:{parts:[{id:'o1'}]},trash:[{id:'x'}],about:{name:'Me'},zoteroSeen:['A1']};
const d=structuredClone(before);
assert.equal(projectsMigrate(d,newId,'2026-12-01'),true);
assert.deepEqual(Object.keys(d).sort(),['about','papers','passages','projects','threads','zoteroSeen']);
const [p]=d.projects;
assert.equal(p.name,'My thesis');assert.equal(p.type,'thesis');
for(const f of ['keywords','edges','summary','claims','outline','trash'])assert.deepEqual(p[f],before[f],f);
// Moving twice changes nothing; an empty workspace gets a neutral name.
assert.equal(projectsMigrate(d,newId),false);assert.equal(d.projects.length,1);
const empty={papers:[],passages:[],threads:[]};projectsMigrate(empty,newId);assert.equal(empty.projects[0].name,'My first project');assert.deepEqual(empty.projects[0].outline,{parts:[]});
// A project saved by an older version of this code gets any missing parts.
const partial={papers:[],passages:[],threads:[],projects:[{id:'q',name:'Q',type:'essay'}]};projectsMigrate(partial,newId);assert.deepEqual(partial.projects[0].claims,[]);

// The app keeps using data.keywords, data.claims…: they point at the current project.
let current=null;projectsBind(d,()=>current);
assert.equal(d.keywords,p.keywords);assert.equal(d.project,p,'unknown or missing current project: the first');
const essay=projectNew({name:'  Essay ',type:'essay'},newId,'2026-12-02');d.projects.push(essay);
assert.equal(essay.name,'Essay');assert.deepEqual(essay.keywords,[]);assert.equal(projectNew({name:'',type:'nonsense'},newId).type,'thesis');
current=essay.id;
d.keywords.push({id:'k2',title:'Essay theme'});d.claims=[{id:'c2'}];d.summary='essay notes';
assert.deepEqual(essay.keywords.map(k=>k.id),['k2']);assert.deepEqual(essay.claims,[{id:'c2'}]);assert.equal(p.summary,'notes','the other project is untouched');
current=p.id;assert.deepEqual(d.keywords.map(k=>k.id),['k1']);

// Saved, backed up, synced or copied, the workspace has the projects form: no per-project copies at the top.
const saved=JSON.parse(JSON.stringify(d)),copy=structuredClone(d);
for(const w of [saved,copy]){assert.equal('keywords' in w,false);assert.equal('project' in w,false);assert.equal(w.projects.length,2);}
// An undo copy is bound again and works the same.
projectsBind(copy,()=>essay.id);assert.equal(copy.summary,'essay notes');

// Counting across every project, for saved records with or without projects.
assert.deepEqual(projectsAll(saved,'claims').map(c=>c.id),['c1','c2']);assert.deepEqual(projectsAll(before,'claims').map(c=>c.id),['c1']);
assert.ok(projectsHaveContent(saved));assert.ok(!projectsHaveContent(empty));assert.ok(projectsHaveContent(before));
console.log('PASS: projects (old workspace becomes the first project, per-project parts follow the current project, saved form)');
