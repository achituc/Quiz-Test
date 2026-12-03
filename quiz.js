/* The Brussels Times Weekly Quiz. Shows the quiz directly inside an article (no frame).
   Usage in a WordPress Custom HTML block:
   <script src="https://achituc.github.io/Quiz-Test/quiz.js" data-quiz="2026-11-23"></script> */
(function(){
var me=document.currentScript;
if(!me){
  /* Some speed plugins load scripts in a way that hides which script is running, so look for it. */
  var found=document.querySelectorAll('script[data-quiz][src*="quiz.js"]');
  for(var f=0;f<found.length;f++){if(!found[f].getAttribute("data-btq-done")){me=found[f];break;}}
}
if(!me){return;}
me.setAttribute("data-btq-done","1");
var name=me.getAttribute("data-quiz")||"";
var base=me.src.replace(/[^\/]*$/,"");
var host=document.createElement("div");
me.parentNode.insertBefore(host,me);
var shadow=host.attachShadow?host.attachShadow({mode:"open"}):host;
var CSS=`
:host{display:block}
*{box-sizing:border-box}
.wrap{max-width:640px;margin:1.5em auto;color:var(--ink);font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
--red:#862623;--ink:#161616;--card:#faf8f5;--line:#d9d4cc;--ok:#1e8e4e;--okbg:#e6f4ec;--bad:#862623;--badbg:#fbe9ec}
@media (prefers-color-scheme:dark){.wrap{--red:#ff4d5e;--ink:#f3f0eb;--card:#1f1f1f;--line:#3a3733;--ok:#4cc27f;--okbg:#14291e;--bad:#ff6b79;--badbg:#341a1e}}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
.banner{background:#862623;color:#fff;text-align:center;font:700 13px/1 Georgia,serif;letter-spacing:.18em;text-transform:uppercase;padding:12px;border-radius:10px}
.title{font:800 clamp(28px,8vw,40px)/1.05 Georgia,"Times New Roman",serif;margin:14px 0 6px;text-align:center}
.title span{color:var(--red)}
.tag{text-align:center;opacity:.7;margin:0 0 18px;line-height:1.25}
.tag small{display:block;font-size:13px;margin-top:2px}
.head{text-align:center;margin:0 0 12px}
.head b{display:block;font:700 12px Georgia,serif;letter-spacing:.16em;text-transform:uppercase;color:var(--red)}
.head span{font-size:13px;opacity:.7}
.dots{display:flex;gap:5px;margin-bottom:14px}
.dots i{flex:1;height:6px;border-radius:3px;background:var(--line)}
.dots i.on{background:var(--red)}.dots i.ok{background:var(--ok)}.dots i.no{background:var(--bad)}
.slot{font:700 12px system-ui;letter-spacing:.1em;text-transform:uppercase;color:var(--red);margin-bottom:6px}
.chip{display:inline-block;font:700 11px system-ui;letter-spacing:.08em;text-transform:uppercase;border:1px solid currentColor;border-radius:20px;padding:4px 9px;margin-bottom:10px;opacity:.75}
.q{font:700 21px/1.3 Georgia,serif;margin:0 0 16px}
.opt{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:transparent;border:2px solid var(--line);border-radius:10px;padding:12px 14px;margin:0 0 10px;cursor:pointer}
.opt:hover:not(:disabled){border-color:var(--red)}
.opt:disabled{cursor:default}
.opt.ok{border-color:var(--ok);background:var(--okbg)}.opt.no{border-color:var(--bad);background:var(--badbg)}
.fun{margin:12px 0 0;padding:12px;border-left:4px solid var(--red);border-radius:4px;font-size:15px;background:rgba(127,127,127,.08)}
.src{margin:8px 0 0;font-size:14px}
.src a,.more a{color:var(--red);font-weight:700;text-decoration:none}
.btn{display:block;width:100%;text-align:center;font:700 16px system-ui;background:var(--red);color:#fff;border:0;border-radius:10px;padding:13px 20px;margin-top:14px;cursor:pointer}
.btn.alt{background:transparent;color:var(--ink);border:2px solid var(--line)}
.score{font:800 60px/1 Georgia,serif;text-align:center;margin:4px 0}
.sq{font-size:26px;text-align:center;letter-spacing:3px}
.verdict{font:700 22px Georgia,serif;text-align:center;margin:10px 0 14px}
.row{display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid var(--line);font-size:15px}
.more{margin-top:16px;padding-top:10px;border-top:1px solid var(--line)}
.more a{display:block;margin:8px 0;font-size:15px}
.toast{text-align:center;color:var(--ok);font-size:14px;min-height:20px;margin-top:8px}
.credit{font-size:12px;opacity:.7;margin:14px 2px 0}
.credit a{color:inherit}
.warn{background:var(--badbg);border:1px solid var(--bad);border-radius:10px;padding:10px 12px;font-size:14px;margin-bottom:12px}
`;
var st=document.createElement("style");st.textContent=CSS;shadow.appendChild(st);
var wrap=document.createElement("div");wrap.className="wrap";shadow.appendChild(wrap);
var banner=document.createElement("div");banner.className="banner";banner.textContent="The Brussels Times";wrap.appendChild(banner);
var title=document.createElement("h1");title.className="title";title.appendChild(document.createTextNode("Weekly "));var tsp=document.createElement("span");tsp.textContent="Quiz";title.appendChild(tsp);wrap.appendChild(title);
var tag=document.createElement("p");tag.className="tag";tag.appendChild(document.createTextNode("The News, the city, and the EU"));var tagSmall=document.createElement("small");tag.appendChild(tagSmall);wrap.appendChild(tag);
var root=document.createElement("div");wrap.appendChild(root);
var cr=document.createElement("p");cr.className="credit";
cr.innerHTML='The EU questions in this quiz are based on <em>The ABC of EU Law</em> (Publications Office of the European Union, March 2023), available at <a href="https://op.europa.eu/webpub/com/abc-of-eu-law/en/" target="_blank" rel="noopener">op.europa.eu</a>. © European Union, reused under the <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution 4.0</a> licence.';
wrap.appendChild(cr);

var Q=[],T=0,i=0,res=[],week="",warnings=[];
function el(t,c,x){var e=document.createElement(t);if(c){e.className=c;}if(x!=null){e.textContent=x;}return e;}
function parse(text){
  text.split("\n").forEach(function(raw,n){
    var l=raw.trim();
    if(!l||l.charAt(0)==="#"){return;}
    if(/^WEEK:/i.test(l)){week=l.slice(5).trim();return;}
    var p=l.split("|").map(function(s){return s.trim();});
    var o=(p[2]||"").split(";").map(function(s){return s.trim();}).filter(Boolean);
    var a="ABCD".indexOf((p[3]||"").toUpperCase());
    if(p.length<5||!p[0]||!p[1]||o.length<2||o.length>4||a<0||a>=o.length){warnings.push("Line "+(n+1)+" was skipped because it is not in the right format.");return;}
    Q.push({c:p[0],q:p[1],o:o,a:a,f:p[4],t:p[5]||"",u:p[6]||""});
  });
  T=Q.length;
}
function header(c){}
function setTag(){
  var nw=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve"];
  var n=T<nw.length?nw[T]:String(T);
  var line=n+" "+(T===1?"question":"questions")+(week?", "+week.charAt(0).toLowerCase()+week.slice(1):"");
  if(!/[.!?]$/.test(line)){line+=".";}
  tagSmall.textContent=line;
}
function warn(c){warnings.forEach(function(w){c.appendChild(el("div","warn",w));});}
function dots(){var d=el("div","dots");for(var k=0;k<T;k++){d.appendChild(el("i",k<res.length?(res[k]?"ok":"no"):(k===i?"on":"")));}return d;}
function link(q,short){var a=document.createElement("a");a.href=q.u;a.target="_blank";a.rel="noopener";a.textContent=short?"Read the Brussels Times story →":q.t||q.u;return a;}
function start(){i=0;res=[];ask();}
function ask(){
  var q=Q[i],c=el("div","card");root.replaceChildren(c);
  header(c);warn(c);c.appendChild(dots());
  c.appendChild(el("div","slot","Question "+(i+1)+" of "+T));
  c.appendChild(el("div","chip",q.c));
  c.appendChild(el("div","q",q.q));
  var box=el("div");c.appendChild(box);
  q.o.forEach(function(t,k){var b=el("button","opt",t);b.type="button";b.onclick=function(){answer(k,box,c);};box.appendChild(b);});
}
function answer(k,box,c){
  var q=Q[i],ok=k===q.a;res.push(ok);
  Array.prototype.forEach.call(box.children,function(b,n){b.disabled=true;if(n===q.a){b.classList.add("ok");}else if(n===k){b.classList.add("no");}});
  var old=c.querySelector(".dots");c.replaceChild(dots(),old);
  c.appendChild(el("div","fun",(ok?"Correct! ":"Not quite. ")+q.f));
  if(q.u){var s=el("div","src");s.appendChild(link(q,true));c.appendChild(s);}
  var n=el("button","btn",i<T-1?"Next question":"See my result");n.type="button";
  n.onclick=function(){i++;if(i<T){ask();}else{done();}};c.appendChild(n);
}
function done(){
  var sc=res.filter(Boolean).length,r=sc/T;
  var v=r<=0.25?"Stick to the frites":r<=0.5?"Ça va":r<=0.75?"Promising transplant":r<1?"Brussels insider":"Front-page material";
  var sq=res.map(function(x){return x?"🟥":"⬜";}).join("");
  var txt="The Brussels Times Weekly Quiz "+sc+"/"+T+"\n"+sq+"\n"+v;
  var c=el("div","card");root.replaceChildren(c);
  header(c);
  c.appendChild(el("div","slot","Your result"));
  c.appendChild(el("div","score",sc+"/"+T));
  c.appendChild(el("div","sq",sq));
  c.appendChild(el("div","verdict",v));
  var cats=[];Q.forEach(function(q){if(cats.indexOf(q.c)<0){cats.push(q.c);}});
  cats.forEach(function(cat){var t=0,g=0;Q.forEach(function(q,k){if(q.c===cat){t++;if(res[k]){g++;}}});var row=el("div","row");row.appendChild(el("span",null,cat));row.appendChild(el("span",null,g+"/"+t));c.appendChild(row);});
  var wl=Q.filter(function(q){return q.u;});
  if(wl.length){var m=el("div","more");m.appendChild(el("div","slot","Read more in the Brussels Times"));wl.forEach(function(q){m.appendChild(link(q,false));});c.appendChild(m);}
  var sh=el("button","btn","Share my score"),tt=el("div","toast","");sh.type="button";
  sh.onclick=function(){
    function fallback(){
      var ok=false;
      try{var ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,99999);ok=document.execCommand("copy");document.body.removeChild(ta);}catch(e){ok=false;}
      tt.textContent=ok?"Copied! Paste it anywhere.":txt;
    }
    function copy(){
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){tt.textContent="Copied! Paste it anywhere.";},fallback);}
      else{fallback();}
    }
    tt.textContent="";
    if(navigator.share){navigator.share({text:txt}).catch(function(e){if(!e||e.name!=="AbortError"){copy();}});}
    else{copy();}
  };
  c.appendChild(sh);c.appendChild(tt);
  var again=el("button","btn alt","Play again");again.type="button";again.onclick=start;c.appendChild(again);
}
function msg(t){root.replaceChildren(el("div","card",t));}
if(!/^[A-Za-z0-9_-]+$/.test(name)){msg("No quiz selected. The embed code needs data-quiz=\"2026-11-23\" (the name of a file in the quizzes folder).");return;}
msg("Loading the quiz…");
fetch(base+"quizzes/"+name+".txt?v="+Date.now()).then(function(r){if(!r.ok){throw new Error("not found");}return r.text();}).then(function(t){
  parse(t);setTag();
  if(!T){msg("No questions were found in this quiz file.");return;}
  start();
}).catch(function(){msg("This quiz could not be loaded. Please try again later.");});
})();
