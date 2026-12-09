/* GEB — agenda interna simulada. Matriz editorial espelhada da planilha privada.
   Datas civis America/Sao_Paulo. Sem inscrição, transmissão ou consulta de e-mail real. */
(function(root){
"use strict";
const MATRIX=[
  [
    "GF01",
    1,
    20,
    "GEB Global Forum",
    "O mundo em 2027",
    "Economia, sociedade e tecnologia",
    "Grande auditório",
    "Abertura; panorama econômico; tendências sociais; síntese"
  ],
  [
    "TK02",
    2,
    20,
    "GEB Talks",
    "A sociedade da informação",
    "Conhecimento e cidadania",
    "Auditório executivo",
    "Palestra; exemplos; síntese"
  ],
  [
    "IM03",
    3,
    20,
    "GEB Impact",
    "Mulheres e desenvolvimento socioeconômico",
    "Responsabilidade social",
    "Auditório executivo",
    "Contexto; iniciativas documentadas; síntese"
  ],
  [
    "RT04",
    4,
    20,
    "GEB Roundtable",
    "Inteligência artificial e sociedade",
    "Tecnologia e trabalho",
    "Sala de conferências",
    "Introdução; perspectivas simuladas; síntese"
  ],
  [
    "TK05",
    5,
    20,
    "GEB Talks",
    "As transformações nas relações de trabalho",
    "Trabalho e sociedade",
    "Auditório executivo",
    "Palestra; tendências; síntese"
  ],
  [
    "FT06",
    6,
    20,
    "GEB Future",
    "Como viveremos em 2035?",
    "Inovação e cenários",
    "Centro de inovação",
    "Cenários; demonstração conceitual; síntese"
  ],
  [
    "GF07",
    7,
    20,
    "GEB Global Forum",
    "Educação, economia e desenvolvimento",
    "Desenvolvimento global",
    "Grande auditório",
    "Abertura; educação; economia; síntese"
  ],
  [
    "RT08",
    8,
    20,
    "GEB Roundtable",
    "O futuro das cidades",
    "Urbanismo e sociedade",
    "Sala de conferências",
    "Introdução; mobilidade; inclusão; síntese"
  ],
  [
    "IM09",
    9,
    20,
    "GEB Impact",
    "Acessibilidade e participação social",
    "Cidadania e inclusão",
    "Auditório executivo",
    "Contexto; acessibilidade; iniciativas documentadas"
  ],
  [
    "TK10",
    10,
    20,
    "GEB Talks",
    "O conhecimento como patrimônio da humanidade",
    "Conhecimento e cultura",
    "Auditório executivo",
    "Palestra; exemplos; síntese"
  ],
  [
    "FT11",
    11,
    20,
    "GEB Future",
    "Inovação e os próximos desafios globais",
    "Ciência e inovação",
    "Centro de inovação",
    "Cenários; tendências; síntese"
  ],
  [
    "GF12",
    12,
    10,
    "GEB Global Forum",
    "Retrospectiva e perspectivas para 2028",
    "Economia e sociedade",
    "Grande auditório",
    "Retrospectiva; perspectivas; encerramento"
  ]
];
const START_YEAR=2027;
const fmt=new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"});
function civil(now=new Date()){
 const p=Object.fromEntries(fmt.formatToParts(now).map(x=>[x.type,x.value]));
 return Date.UTC(+p.year,+p.month-1,+p.day);
}
function date(year,month,day){return Date.UTC(year,month-1,day);}
function yearOf(day){return new Date(day).getUTCFullYear();}
function opening(day){
 const d=new Date(day), target=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-6,1));
 const max=new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate();
 return Date.UTC(target.getUTCFullYear(),target.getUTCMonth(),Math.min(d.getUTCDate(),max));
}
function status(day,today){return day<today?"past":today<opening(day)?"future":"window";}
function edition(row,year,today){
 const [id,month,day,name,topic,axis,venue,program]=row;
 const when=date(year,month,day);
 return {id:id+"-"+year,year,month,day,name,topic:year===START_YEAR?topic:"Tema a definir",axis,venue,program,when,opens:opening(when),state:status(when,today)};
}
function calendar(today){
 const year=Math.max(START_YEAR,yearOf(today));
 const current=MATRIX.map(r=>edition(r,year,today)).sort((a,b)=>a.when-b.when);
 const next=MATRIX.filter(r=>date(year,r[1],r[2])<today).map(r=>edition(r,year+1,today)).sort((a,b)=>a.when-b.when);
 return {year,current,next};
}
const api={civil,date,opening,status,calendar,MATRIX};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof document==="undefined")return;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const fullDate=n=>new Intl.DateTimeFormat("pt-BR",{timeZone:"UTC",day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date(n));
const monthName=n=>new Intl.DateTimeFormat("pt-BR",{timeZone:"UTC",month:"long"}).format(new Date(n));
function card(item){
 const article=el("article","ev-card"+(item.state==="past"?" past":""));
 const head=el("div","ev-date"), time=el("time","");
 time.dateTime=new Date(item.when).toISOString().slice(0,10);
 time.append(el("span","ev-day",String(item.day).padStart(2,"0")),el("div","ev-month",monthName(item.when)+" / "+item.year));
 const pill=el("span","ev-pill",item.state==="past"?"Data encerrada":item.state==="future"?"Período ainda não iniciado":"Janela de acesso simulado");
 head.append(time,pill);
 article.append(head,el("h3","",item.name),el("p","ev-topic",item.topic),el("p","ev-meta",item.axis+" · Cenário: "+item.venue+" · Virtual"));
 const details=el("details","");details.append(el("summary","","Programação prevista"),el("p","",item.program+"."),el("p","ev-meta","Apresentação prevista: Vinicius Moreira (personagem virtual). Programação sujeita à produção editorial."));
 article.append(details);
 const btn=el("button","ev-button",item.state==="past"?"Período encerrado":item.state==="future"?"Consultar período":"Simular inscrição");
 btn.type="button";btn.disabled=item.state==="past";
 const panel=el("div","ev-panel");panel.hidden=true;panel.id="ev-access-"+item.id;
 btn.setAttribute("aria-controls",panel.id);btn.setAttribute("aria-expanded","false");
 if(item.state==="future"){
  panel.append(el("p","","O período de inscrição simulada ainda não começou."),el("p","ev-meta","Início previsto: "+fullDate(item.opens)+". Não haverá inscrição pública real."));
 }else if(item.state==="window"){
  const form=el("form","");form.autocomplete="off";
  const intro=el("p","","Demonstração de verificação de acesso interno. Utilize apenas o endereço fictício sugerido; não insira seu e-mail real.");
  const label=el("label","","E-mail corporativo de demonstração");label.htmlFor="ev-email-"+item.id;
  const input=el("input","");input.id=label.htmlFor;input.type="email";input.required=true;input.autocomplete="off";input.spellcheck=false;input.value="convidado@example.invalid";input.pattern="[^@\\s]+@example\\.invalid";
  const submit=el("button","ev-button","Verificar acesso simulado");submit.type="submit";
  const feedback=el("p","ev-feedback");feedback.hidden=true;feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
  input.addEventListener("input",()=>{feedback.hidden=true;});
  form.addEventListener("submit",e=>{
   e.preventDefault();
   if(status(item.when,civil())!=="window"){render();return;}
   if(!/^[^@\s]+@example\.invalid$/i.test(input.value.trim()))return;
   input.value="convidado@example.invalid";
   feedback.textContent="O e-mail não foi identificado na lista de convidados. Resultado demonstrativo: nenhuma lista real foi consultada e nenhum dado foi enviado.";
   feedback.hidden=false;
  });
  form.append(intro,label,input,submit,feedback);panel.append(form);
 }
 btn.addEventListener("click",()=>{
  if(status(item.when,civil())!==item.state){render();return;}
  panel.hidden=!panel.hidden;btn.setAttribute("aria-expanded",String(!panel.hidden));
  if(!panel.hidden)panel.querySelector("input")?.focus();
 });
 if(item.state==="future")article.append(el("p","ev-meta","Abertura da janela simulada: "+fullDate(item.opens)));
 article.append(btn,panel);return article;
}
let lastDay;
function render(){
 const today=civil(), view=calendar(today);
 const current=document.getElementById("ev-current"), next=document.getElementById("ev-next");
 if(!current||!next)return;
 document.getElementById("ev-year").textContent="Agenda "+view.year;
 current.replaceChildren(...view.current.map(card));
 document.getElementById("ev-next-title").textContent="Próximas edições · "+(view.year+1);
 document.getElementById("ev-next-section").hidden=!view.next.length;
 next.replaceChildren(...view.next.map(card));lastDay=today;
}
render();
setInterval(()=>{if(civil()!==lastDay)render();},60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&civil()!==lastDay)render();});
})(typeof globalThis!=="undefined"?globalThis:this);
