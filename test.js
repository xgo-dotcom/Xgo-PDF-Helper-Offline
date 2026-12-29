const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));

// --- structural / content checks ---
["Xgo PDF Helper Offline","v1000.0","A$20/month","Joel Garland","Honest limits","100% local","Metadata only",
 "No cloud","Ask first","moelzy merges","All Rights Reserved","localStorage","Guide","step by step",
 "does not edit","merge / split","Rename planner","reading checklist","Annotation notes","sample",
 "Pick files","Add notes","Order plan","Export plan","How it works — picture guide",
 "pages","fonts","images","cross-reference","AI-generated illustration","Preview before going live"
].forEach(p=>ok(html.includes(p)||readme.includes(p),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp']
 .forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
ok(fs.readdirSync(__dirname).length===9,'exactly 9 files, got '+fs.readdirSync(__dirname).join(','));
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=7,'at least 7 sections');
ok((html.match(/data-go=/g)||[]).length>=7,'rail buttons wired');
['home','docs','plan','rename','learn','data','guide'].forEach(id=>ok(html.includes('id="'+id+'"'),'section '+id));
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'')),'no external links (Stripe/PayPal subscription allowlisted)');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket|FileReader|readAsArrayBuffer|readAsText/.test(html),'no network / no file-content reading');
ok(html.includes('accept=".pdf,application/pdf"'),'pdf file input');
ok(html.includes('multiple'),'multiple file pick');
ok(html.includes('lastModified'),'metadata lastModified used');
ok(!/page count is|pages: \d+ detected/i.test(html),'no faked page count claim');
ok(html.includes('aria-label'),'aria labels');ok(html.includes('aria-live'),'aria live status');
ok(html.includes('prefers-reduced-motion'),'reduced motion');
ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');
ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('line-height:1.55'),'line height 1.55');
ok(html.includes('xgo-watermark'),'watermark');
ok((html.match(/data:image\/webp;base64,/g)||[]).length>=2,'embedded icon favicon + watermark');
ok(html.includes('rel="icon"'),'favicon embedded');
ok(html.includes('xgo-diagram'),'picture diagram');
ok((html.match(/<svg/g)||[]).length>=2,'guide + learn SVG diagrams');
ok(html.includes('confirm('),'delete confirm');
ok(readme.includes('step by step'),'readme steps');
ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('does not edit'),'readme honest no-edit limit');
const icon=fs.readFileSync(__dirname+'/icon.webp');
ok(icon.length>1000,'icon.webp non-trivial size '+icon.length);
ok(icon.slice(0,4).toString()==='RIFF'&&icon.slice(8,12).toString()==='WEBP','icon.webp is webp');

// every button id referenced in JS exists in HTML, and vice versa for main actions
['filePick','manualName','manualSize','manualAdd','sampleBtn','sampleBtnHome','searchBox','docList',
 'planList','renameList','exportPlanTxt','exportPlanJson','exportRename','copyRename','exportJson',
 'exportNotes','exportTxt2','importText','importBtn','clearBtn','statDocs','statSize','statProgress','statNotes']
 .forEach(id=>{ok(html.includes('id="'+id+'"'),'id in html '+id);ok(html.includes("$('"+id+"')")||html.includes('id="'+id+'"'),'id referenced '+id)});

// --- extract logic and run it ---
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
['cleanFilename','uniqueCleanNames','formatSize','moveItem','checklistPercent','docsProgress',
 'totalKnownSize','searchDocs','cleanDocs','planText','notesText','renameText','sampleDocs']
 .forEach(fn=>ok(typeof ctx[fn]==='function','logic fn '+fn));

// cleanFilename
eq(ctx.cleanFilename('Tax Return 2026 (FINAL v2).pdf'),'tax-return-2026-final-v2.pdf','clean basic');
eq(ctx.cleanFilename('WorkCover & Recovery Plan.pdf'),'workcover-and-recovery-plan.pdf','clean ampersand');
eq(ctx.cleanFilename('scan_001.PDF'),'scan-001.pdf','clean uppercase ext');
eq(ctx.cleanFilename('  My   File--Name .pdf'),'my-file-name.pdf','clean spaces/dashes');
eq(ctx.cleanFilename("O'Brien's Notes.pdf"),'obriens-notes.pdf','clean apostrophes');
eq(ctx.cleanFilename(''),'document.pdf','clean empty fallback');
eq(ctx.cleanFilename(null),'document.pdf','clean null fallback');
eq(ctx.cleanFilename('!!!.pdf'),'document.pdf','clean symbols fallback');
eq(ctx.cleanFilename('no-extension'),'no-extension.pdf','clean adds pdf');
eq(ctx.cleanFilename('a.b.c.pdf'),'a-b-c.pdf','clean dots');
for(let i=0;i<15;i++)eq(ctx.cleanFilename('File '+i+' Test.pdf'),'file-'+i+'-test.pdf','clean numbered '+i);

// uniqueCleanNames
eq(ctx.uniqueCleanNames(['A B.pdf','a-b.pdf','A  B.pdf']),['a-b.pdf','a-b-2.pdf','a-b-3.pdf'],'unique dupes');
eq(ctx.uniqueCleanNames([]),[],'unique empty');
eq(ctx.uniqueCleanNames(['One.pdf','Two.pdf']),['one.pdf','two.pdf'],'unique distinct');

// formatSize
eq(ctx.formatSize(0),'0 B','size 0');
eq(ctx.formatSize(512),'512 B','size bytes');
eq(ctx.formatSize(1024),'1 KB','size 1KB');
eq(ctx.formatSize(1536),'1.5 KB','size 1.5KB');
eq(ctx.formatSize(1048576),'1 MB','size 1MB');
eq(ctx.formatSize(3400000),'3.2 MB','size MB rounding');
eq(ctx.formatSize(1073741824),'1 GB','size 1GB');
eq(ctx.formatSize(null),'Size unknown','size null');
eq(ctx.formatSize(undefined),'Size unknown','size undefined');
eq(ctx.formatSize(-5),'Size unknown','size negative');
eq(ctx.formatSize('nope'),'Size unknown','size NaN');
for(let i=0;i<10;i++)ok(ctx.formatSize(i*1024).endsWith(i===0?'B':'KB'),'size sweep '+i);

// moveItem / reorder
eq(ctx.moveItem(['a','b','c'],1,-1),['b','a','c'],'move up');
eq(ctx.moveItem(['a','b','c'],1,1),['a','c','b'],'move down');
eq(ctx.moveItem(['a','b','c'],0,-1),['a','b','c'],'move up at top no-op');
eq(ctx.moveItem(['a','b','c'],2,1),['a','b','c'],'move down at bottom no-op');
eq(ctx.moveItem([],0,1),[],'move empty');
const orig=['a','b'];ctx.moveItem(orig,0,1);eq(orig,['a','b'],'move does not mutate');
for(let i=0;i<8;i++){const arr=[0,1,2,3,4,5,6,7,8];const moved=ctx.moveItem(arr,i,1);ok(moved[i]===i+1&&moved[i+1]===i,'reorder sweep '+i)}

// checklist %
eq(ctx.checklistPercent(0,4),0,'pct 0/4');
eq(ctx.checklistPercent(1,4),25,'pct 1/4');
eq(ctx.checklistPercent(2,4),50,'pct 2/4');
eq(ctx.checklistPercent(4,4),100,'pct 4/4');
eq(ctx.checklistPercent(0,0),0,'pct empty total');
eq(ctx.checklistPercent(99,4),100,'pct clamped high');
eq(ctx.checklistPercent(-1,4),0,'pct clamped low');
eq(ctx.docsProgress([]),0,'progress no docs');
eq(ctx.docsProgress([{checks:[true,true,false,false]}]),50,'progress one doc half');
eq(ctx.docsProgress([{checks:[true,true,true,true]},{checks:[false,false,false,false]}]),50,'progress two docs');
eq(ctx.docsProgress(ctx.sampleDocs()),25,'progress samples 3/12');
for(let n=0;n<=4;n++)eq(ctx.checklistPercent(n,4),n*25,'pct sweep '+n);

// totals, search, cleanDocs
eq(ctx.totalKnownSize([{size:100},{size:null},{size:50},{size:-1}]),150,'total known size');
eq(ctx.totalKnownSize([]),0,'total empty');
const docs=ctx.cleanDocs([
 {name:'Alpha Report.pdf',size:1024,notes:'budget',checks:[true],group:'A',range:'1-2'},
 {name:'Beta Scan.pdf',size:null,notes:'',group:'B'},
 {name:'  '},{nope:true},'junk'
]);
eq(docs.length,2,'cleanDocs drops junk');
eq(docs[0].checks,[true,false,false,false],'cleanDocs pads checks');
eq(docs[1].size,null,'cleanDocs null size kept');
eq(docs[1].type,'application/pdf','cleanDocs default type');
eq(ctx.searchDocs(docs,'').length,2,'search empty returns all');
eq(ctx.searchDocs(docs,'alpha').length,1,'search by name');
eq(ctx.searchDocs(docs,'BUDGET').length,1,'search notes case-insensitive');
eq(ctx.searchDocs(docs,'beta-scan').length,1,'search by clean name');
eq(ctx.searchDocs(docs,'zzz').length,0,'search no match');
eq(ctx.cleanDocs('nope'),[],'cleanDocs non-array');

// exports contain honest plan wording
const plan=ctx.planText(docs);
ok(plan.includes('PLAN (not a merged PDF)'),'plan honest header');
ok(plan.includes('[Group A] Alpha Report.pdf'),'plan group + name');
ok(plan.includes('alpha-report.pdf'),'plan clean name');
ok(plan.includes('pages: 1-2'),'plan range note');
ok(plan.includes('pages: all / not noted'),'plan no-range wording');
ok(ctx.planText([]).includes('(no documents yet)'),'plan empty');
const notes=ctx.notesText(docs);
ok(notes.includes('checklist 1/4 (25%)'),'notes checklist');
ok(notes.includes('Notes: budget'),'notes body');
ok(ctx.renameText(docs).includes('Alpha Report.pdf  ->  alpha-report.pdf'),'rename line');
ok(ctx.renameText(docs).includes('nothing was renamed'),'rename honest wording');
const samples=ctx.sampleDocs();
eq(samples.length,3,'three samples');
ok(samples.every(d=>d.notes.includes('Sample')),'samples labelled');
ok(samples.every(d=>d.checks.length===4),'samples have 4 checks');

console.log('Xgo PDF Helper Offline: '+pass+'/'+(pass+fail)+' tests passed');
process.exit(fail?1:0);
