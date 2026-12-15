function esc(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}

function page(site,term,options){
const {key,title,description,body,root="../",termPath="",isArchive=false}=options;
const course=esc(site.course), semester=esc(term.semester), asset=root+"assets/";
const navLink=(href,label,id,prefix="")=>`<a href="${esc(href)}"${key===id?' class="active" aria-current="page"':''}>${prefix?`<span>${esc(prefix)}</span>`:""}${esc(label)}</a>`;
const currentBase=isArchive?root+site.currentSemester+"/":termPath;
const activeHome=key==="home"?' active':'';
const weekNav=term.weeks.map(w=>navLink(currentBase+`week${w.number}.html`,w.shortTitle,`week${w.number}`,`W${w.number}`)).join("\n");
return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(description)}">
  <title>${esc(title)} · ${course} · ${semester}</title>
  <link rel="icon" type="image/svg+xml" href="${asset}img/favicon.svg">
  <link rel="stylesheet" href="${asset}css/style.css">
</head>
<body data-page="${esc(key)}">
<a class="skip-link" href="#main-content">Skip to content</a>
<aside class="sidebar" id="sidebar">
  <div class="sidebar-header">
    <img src="${asset}img/uni_logo.png" alt="University of Vienna" class="sidebar-logo">
    <div class="eyebrow">VU Course</div>
    <h2>${course}</h2>
    <div class="semester">${semester} · ${esc(site.institution)}</div>
  </div>
  <nav aria-label="Course navigation">
    <div class="nav-title">Overview</div>
    <a class="nav-home${activeHome}" href="${currentBase}index.html"${key==="home"?' aria-current="page"':''}>Home</a>
    <div class="week-nav">${navLink(currentBase+"getting-started.html","Getting Started","getting-started")}${navLink(currentBase+"assessment.html","Assessment","assessment")}</div>
    <div class="nav-title">Lectures &amp; Labs</div>
    <div class="week-nav">${weekNav}</div>
    <div class="nav-title nav-project-title">Course Editions</div>
    <div class="week-nav">${navLink(root+site.currentSemester+"/",`${site.currentSemester} · Current`,"current-semester")}${site.archivedSemesters.map(a=>navLink(root+a.path,`${a.semester} · Archive`,"archive-"+a.semester)).join("")}${navLink(root+"archive/","All Editions","archive")}</div>
  </nav>
</aside>
<div class="backdrop" id="backdrop" aria-hidden="true"></div>
<main class="main" id="main-content">
  <div class="topbar"><span class="topbar-label">VU · ${course}</span><button class="icon-btn menu-toggle" id="menuToggle" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">☰</button><button class="icon-btn" id="themeToggle" aria-label="Toggle colour theme">☾</button></div>
  <div class="content">
    ${body}
    <footer class="footer">${course} · ${esc(site.institution)} · ${semester}</footer>
  </div>
</main>
<script src="${asset}js/site.js"></script>
</body>
</html>
`;
}

function hero(title,subtitle,eyebrow=""){return `<header class="hero">${eyebrow?`<span class="hero-eyebrow">${esc(eyebrow)}</span>`:""}<h1>${esc(title)}</h1><p>${esc(subtitle)}</p></header>`}

function homeBody(site,term){
const a=term.instructor;
return `<header class="hero hero-home">
  <div class="hero-copy"><span class="hero-eyebrow">${esc(site.institution)} · ${esc(term.semester)}</span>
    <h1>${esc(site.course)}</h1><p>${esc(term.question)}</p>
    <div class="hero-actions"><a class="button button-light" href="#schedule">Explore the course</a><a class="button button-ghost" href="${esc(term.moodleCourseUrl||site.moodle)}" target="_blank" rel="noopener">Open Moodle ↗</a></div>
  </div>
  <div class="hero-visual java-visual" aria-hidden="true"><div class="java-window"><div class="java-window-bar"><i></i><i></i><i></i></div><div class="java-window-code"><b>{</b><span>class</span><em>Point</em><b>}</b></div><div class="java-window-lines"><i></i><i></i><i></i></div></div></div>
</header>
<div class="quick-facts"><div class="fact"><strong>Semester</strong><span>${esc(term.label)}</span></div><div class="fact"><strong>Environment</strong><span>${esc(term.environment)}</span></div><div class="fact"><strong>Schedule</strong><span>${esc(term.meeting)}</span></div></div>
<div class="callout preparation-note"><strong>2027S course website in preparation.</strong><p>Teaching dates, assessment details and course materials will be announced here and on Moodle.</p></div>
<h2>About the Course</h2><p>${esc(term.description)}</p>
<h2>Learning Outcomes</h2><p class="muted">Provisional learning outcomes; to be confirmed for ${esc(term.semester)}.</p><ol>${term.outcomes.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
<h2>Instructor</h2><div class="instructor-card"><img src="../assets/img/Yingjing.jpg" alt="${esc(a.name)}"><div><h3><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name)}</a></h3><p>${esc(a.department)}<br>${esc(site.institution)}<br><a href="mailto:${esc(a.email)}">${esc(a.email)}</a></p></div></div>
<h2 id="schedule">Weekly Schedule</h2><p class="muted">${esc(term.scheduleNote)}</p>
<div class="schedule-wrap schedule-gir"><table><thead><tr><th scope="col">Week</th><th scope="col">Date</th><th scope="col">Topic</th></tr></thead><tbody>
${term.weeks.map(w=>`<tr${w.kind==="assessment"?' class="schedule-highlight"':''}><td>Week ${w.number}</td><td>${esc(w.date)}</td><td><a href="week${w.number}.html">${esc(w.title)}</a>${w.kind==="assessment"?' <span class="muted">· provisional</span>':""}</td></tr>`).join("\n")}
</tbody></table></div>
<h2>Course Information</h2><div class="meta-grid"><div class="meta-card"><strong>Format</strong>${esc(term.format)}</div><div class="meta-card"><strong>Class meetings</strong>${esc(term.meeting)}</div><div class="meta-card"><strong>Location</strong>${esc(term.location)}</div></div>
<div class="card-grid"><article class="card"><h3><a href="getting-started.html">Getting Started</a></h3><p>Java development environment, project setup and how to run examples. Setup instructions will be published before the course starts.</p></article><article class="card"><h3><a href="assessment.html">Assessment &amp; Assignments</a></h3><p>${esc(term.assessment)}. Details of grading, submission and assessment will be published here.</p></article></div>
<h2>Tools &amp; Data</h2><div class="tool-grid"><div class="tool-card"><div class="tool-symbol" aria-hidden="true">{ }</div><div><strong>Java</strong><span>Object-oriented programming</span></div></div><div class="tool-card"><div class="tool-symbol" aria-hidden="true">⌘</div><div><strong>Development environment</strong><span>Setup details to be announced</span></div></div></div>
<h2>Course Platforms</h2><div class="card-grid"><article class="card"><h3>This website</h3><p>Public course overview, weekly topics and published teaching resources.</p></article><article class="card"><h3><a href="${esc(term.moodleCourseUrl||site.moodle)}" target="_blank" rel="noopener">Moodle</a></h3><p>Course communication, official announcements and submissions. Course-specific link to be announced.</p></article></div>
<h2>Previous Course Editions</h2><div class="card-grid">${site.archivedSemesters.map(a=>`<article class="card"><h3><a href="../${esc(a.path)}">${esc(a.semester)} · ${esc(a.label)}</a></h3><p>${esc(a.description)}</p></article>`).join("")}</div><p><a href="../archive/">Browse all course editions →</a></p>`;
}

function weekBody(term,w,fragment=""){
const resources=w.resources.length?w.resources.map(r=>`<a class="resource" href="${esc(r.href)}">${esc(r.label)}</a>`).join("\n"):`<div class="callout"><strong>To be announced.</strong> ${w.kind==="assessment"?"Assessment materials and instructions will be announced.":"Lecture slides, Java examples and lab resources will be published here when ready."}</div>`;
return `${hero(`Week ${w.number}: ${w.title}`,w.summary,`${term.semester} · Provisional`)}
<div class="meta-grid"><div class="meta-card"><strong>Date</strong>${esc(w.date)}</div><div class="meta-card"><strong>Format</strong>${w.kind==="assessment"?"Assessment · TBD":"Lecture & Lab · TBD"}</div><div class="meta-card"><strong>Materials</strong>${w.resources.length?"Published":"To be announced"}</div></div>
<h2>${w.kind==="assessment"?"Assessment Details":"Week Content"}</h2>
${fragment||`<div class="callout"><strong>To be announced.</strong> ${w.kind==="assessment"?"Coverage, format and instructions are not yet confirmed.":"Detailed learning goals, lecture content and lab activities will be added before this week."}</div>`}
<h2>Materials</h2>${resources}
<h2>${w.kind==="assessment"?"Instructions":"Lab & Assignment"}</h2><p>To be announced.</p>
<div class="week-pager">${w.number>1?`<a href="week${w.number-1}.html">← Week ${w.number-1}</a>`:'<a href="index.html#schedule">← Schedule</a>'}${w.number<term.weeks.length?`<a href="week${w.number+1}.html">Week ${w.number+1} →</a>`:'<a href="index.html#schedule">Schedule →</a>'}</div>`;
}

function gettingStartedBody(term,fragment=""){return `${hero("Getting Started","Prepare your Java development environment before the course begins.",term.semester)}
<div class="callout"><strong>To be announced.</strong> The supported JDK version, IDE and installation instructions will be confirmed for ${esc(term.semester)}.</div>
${fragment||`<h2>Java Development Environment</h2><div class="card-grid"><article class="card"><h3>JDK</h3><p>Supported version and installation instructions: TBD.</p></article><article class="card"><h3>IDE</h3><p>Recommended development environment and project setup: TBD.</p></article></div><h2>Run Your First Program</h2><p>Setup walkthrough and example project: to be announced.</p><h2>Working with Course Code</h2><p>Instructions for downloading, importing and running Java examples will be published here.</p>`}
<p><a href="index.html#schedule">Back to the weekly schedule →</a></p>`}

function assessmentBody(term,fragment=""){return `${hero("Assessment & Assignments","Assessment requirements, grading and submissions.",term.semester)}
<div class="callout"><strong>To be announced.</strong> ${esc(term.semester)} assessment arrangements are not yet confirmed. The previous edition's grading rules and deadlines do not automatically apply.</div>
${fragment||`<h2>Grading</h2><p>${esc(term.assessment)}.</p><h2>Assessments</h2><p>Format, dates, coverage and permitted materials: TBD.</p><h2>Assignments &amp; Submission</h2><p>Assignment requirements, submission instructions and deadlines: TBD.</p><h2>Course Policies</h2><p>Attendance and other course policies: to be announced.</p>`}
<p><a href="index.html#schedule">Back to the weekly schedule →</a></p>`}

function archiveBody(site,term){return `${hero("Course Editions","Browse the current semester and archived course websites.",site.institution)}
<h2>Current Semester</h2><div class="card-grid"><article class="card"><h3><a href="../${esc(site.currentSemester)}/">${esc(site.currentSemester)} · ${esc(term.label)}</a></h3><p>Current course website · ${esc(term.status)}.</p></article></div>
<h2>Archived Semesters</h2><div class="card-grid">${site.archivedSemesters.map(a=>`<article class="card"><h3><a href="../${esc(a.path)}">${esc(a.semester)} · ${esc(a.label)}</a></h3><p>${esc(a.description)}</p></article>`).join("")}</div>`}

function redirect(target,title){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0; url=${esc(target)}"><link rel="canonical" href="${esc(target)}"><title>${esc(title)}</title></head><body><main><h1>${esc(title)}</h1><p><a href="${esc(target)}">Continue to the course website</a>.</p></main></body></html>\n`}

function renderAll(site,term,fragments={}){
const out={},dir=term.semester+"/";
out["index.html"]=redirect(dir,site.course+" · "+term.semester);
out[dir+"index.html"]=page(site,term,{key:"home",title:term.label,description:term.description,body:homeBody(site,term)});
out[dir+"getting-started.html"]=page(site,term,{key:"getting-started",title:"Getting Started",description:"Prepare for Java programming.",body:gettingStartedBody(term,fragments["getting-started"])});
out[dir+"assessment.html"]=page(site,term,{key:"assessment",title:"Assessment & Assignments",description:"Course assessment and assignment information.",body:assessmentBody(term,fragments.assessment)});
for(const w of term.weeks)out[dir+`week${w.number}.html`]=page(site,term,{key:`week${w.number}`,title:`Week ${w.number}: ${w.title}`,description:w.summary,body:weekBody(term,w,fragments[`week${w.number}`])});
out["archive/index.html"]=page(site,term,{key:"archive",title:"Course Editions",description:"Current and archived course editions.",body:archiveBody(site,term),isArchive:true});
if(site.legacySemester) for(let n=1;n<=11;n++)out[`week${n}.html`]=redirect(`${site.legacySemester}/week${n}.html`,`Week ${n} · ${site.legacySemester} archive`);
return out;
}

export { renderAll };
