/* GEB — agenda institucional de eventos digitais internos. Fuso: America/Sao_Paulo. */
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
    "Introdução; diferentes perspectivas; síntese"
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
    "Cenários; análise de tendências; síntese"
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
const PROGRAMS={
  "GF01": [
    "Economia global, mudanças sociais e inovação: uma leitura dos desafios que podem influenciar 2027.",
    [
      [
        "09:00–09:15",
        "Abertura institucional",
        "Perspectivas para o novo ciclo"
      ],
      [
        "09:15–10:00",
        "Painel econômico",
        "Crescimento, comércio e transformações produtivas"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Painel sociedade e tecnologia",
        "Trabalho, demografia e inovação"
      ],
      [
        "11:00–11:40",
        "Debate temático",
        "Riscos e oportunidades no cenário contemporâneo"
      ],
      [
        "11:40–12:00",
        "Síntese e encerramento",
        "Principais questões para acompanhamento"
      ]
    ]
  ],
  "TK02": [
    "Uma reflexão sobre a circulação de informações, o pensamento crítico e a participação na sociedade do conhecimento.",
    [
      [
        "14:00–14:10",
        "Abertura",
        "Contextualização do tema"
      ],
      [
        "14:10–14:45",
        "Palestra",
        "Informação, conhecimento e tomada de decisão"
      ],
      [
        "14:45–15:10",
        "Análise temática",
        "Desinformação, acesso e cidadania"
      ],
      [
        "15:10–15:30",
        "Síntese",
        "Perspectivas e encerramento"
      ]
    ]
  ],
  "IM03": [
    "Desenvolvimento econômico e social sob a perspectiva da autonomia, do trabalho e da igualdade de oportunidades.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Contextualização socioeconômica"
      ],
      [
        "09:15–10:00",
        "Painel",
        "Participação das mulheres na economia e no trabalho"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Análise de iniciativas",
        "Educação, autonomia e oportunidades"
      ],
      [
        "11:00–11:30",
        "Síntese",
        "Desafios e perspectivas"
      ]
    ]
  ],
  "RT04": [
    "Diferentes perspectivas sobre a inteligência artificial, seus impactos sociais e os desafios de sua adoção responsável.",
    [
      [
        "14:00–14:10",
        "Abertura",
        "Apresentação do problema central"
      ],
      [
        "14:10–14:40",
        "Mesa temática",
        "IA, produtividade e transformação profissional"
      ],
      [
        "14:40–15:10",
        "Mesa temática",
        "Ética, acesso e governança"
      ],
      [
        "15:10–15:30",
        "Conclusões",
        "Questões para reflexão"
      ]
    ]
  ],
  "TK05": [
    "Mudanças na organização do trabalho e nas competências demandadas por uma economia em transformação.",
    [
      [
        "14:00–14:10",
        "Abertura",
        "Contexto e tendências"
      ],
      [
        "14:10–14:45",
        "Palestra",
        "Novas formas de organização do trabalho"
      ],
      [
        "14:45–15:10",
        "Análise temática",
        "Competências, aprendizagem e adaptação"
      ],
      [
        "15:10–15:30",
        "Síntese",
        "Desafios para pessoas e organizações"
      ]
    ]
  ],
  "FT06": [
    "Cenários prospectivos para a próxima década, considerando tecnologia, cidades e desenvolvimento humano.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Introdução à análise de cenários"
      ],
      [
        "09:15–10:00",
        "Painel de futuro",
        "Tecnologias emergentes e vida cotidiana"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Cenários 2035",
        "Cidades, trabalho e aprendizagem"
      ],
      [
        "11:00–11:30",
        "Síntese",
        "Incertezas e possibilidades"
      ]
    ]
  ],
  "GF07": [
    "A relação entre formação, produtividade, oportunidades econômicas e desenvolvimento de longo prazo.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Contexto institucional"
      ],
      [
        "09:15–10:00",
        "Painel educação",
        "Formação e aprendizagem ao longo da vida"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Painel economia",
        "Capital humano, produtividade e mobilidade social"
      ],
      [
        "11:00–11:40",
        "Debate temático",
        "Desenvolvimento e desigualdade de oportunidades"
      ],
      [
        "11:40–12:00",
        "Síntese e encerramento",
        "Perspectivas"
      ]
    ]
  ],
  "RT08": [
    "Reflexão sobre os desafios urbanos e as relações entre mobilidade, inclusão, tecnologia e qualidade de vida.",
    [
      [
        "14:00–14:10",
        "Abertura",
        "Desafios das cidades contemporâneas"
      ],
      [
        "14:10–14:40",
        "Mesa temática",
        "Mobilidade, infraestrutura e sustentabilidade"
      ],
      [
        "14:40–15:10",
        "Mesa temática",
        "Acessibilidade, serviços e tecnologia urbana"
      ],
      [
        "15:10–15:30",
        "Conclusões",
        "Questões para acompanhamento"
      ]
    ]
  ],
  "IM09": [
    "A acessibilidade como condição para o acesso a serviços, à informação e à participação na sociedade.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Direitos e participação"
      ],
      [
        "09:15–10:00",
        "Painel",
        "Barreiras comunicacionais e digitais"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Análise de iniciativas",
        "Acessibilidade em educação e trabalho"
      ],
      [
        "11:00–11:30",
        "Síntese",
        "Perspectivas de inclusão"
      ]
    ]
  ],
  "TK10": [
    "O papel da educação, da cultura e da preservação da memória na circulação do conhecimento.",
    [
      [
        "14:00–14:10",
        "Abertura",
        "Contextualização"
      ],
      [
        "14:10–14:45",
        "Palestra",
        "Conhecimento, cultura e desenvolvimento"
      ],
      [
        "14:45–15:10",
        "Análise temática",
        "Acesso, memória e transmissão de saberes"
      ],
      [
        "15:10–15:30",
        "Síntese",
        "Encerramento"
      ]
    ]
  ],
  "FT11": [
    "Panorama das tendências científicas e tecnológicas e dos desafios associados à inovação responsável.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Contexto e tendências"
      ],
      [
        "09:15–10:00",
        "Painel",
        "Ciência, tecnologia e mudanças produtivas"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Cenários",
        "Inovação, governança e impactos sociais"
      ],
      [
        "11:00–11:30",
        "Síntese",
        "Prioridades de observação"
      ]
    ]
  ],
  "GF12": [
    "Análise retrospectiva das transformações do ano e perspectivas econômicas, sociais e tecnológicas para 2028.",
    [
      [
        "09:00–09:15",
        "Abertura",
        "Panorama do ciclo"
      ],
      [
        "09:15–10:00",
        "Retrospectiva",
        "Economia e sociedade"
      ],
      [
        "10:00–10:15",
        "Intervalo",
        ""
      ],
      [
        "10:15–11:00",
        "Painel",
        "Tecnologia e desenvolvimento"
      ],
      [
        "11:00–11:40",
        "Perspectivas 2028",
        "Riscos, tendências e oportunidades"
      ],
      [
        "11:40–12:00",
        "Síntese e encerramento",
        "Agenda de acompanhamento"
      ]
    ]
  ]
};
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
 return {id:id+"-"+year,year,month,day,name,topic:year===START_YEAR?topic:"Tema a definir",axis,venue,program,description:year===START_YEAR?PROGRAMS[id]?.[0]:"",sessions:year===START_YEAR?PROGRAMS[id]?.[1]||[]:[],when,opens:opening(when),state:status(when,today)};
}
function calendar(today){
 const year=Math.max(START_YEAR,yearOf(today));
 const current=MATRIX.map(r=>edition(r,year,today)).sort((a,b)=>a.when-b.when);
 const next=MATRIX.filter(r=>date(year,r[1],r[2])<today).map(r=>edition(r,year+1,today)).sort((a,b)=>a.when-b.when);
 return {year,current,next};
}
const api={civil,date,opening,status,calendar,MATRIX,PROGRAMS};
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
 const pill=el("span","ev-pill",item.state==="past"?"Data encerrada":item.state==="future"?"Inscrições em breve":"Consultar acesso");
 head.append(time,pill);
 article.append(head,el("h3","",item.name),el("p","ev-topic",item.topic),el("p","ev-meta",item.axis));
 if(item.description)article.append(el("p","ev-description",item.description));
 article.append(el("p","ev-meta","Informações complementares destinadas aos convidados."));
 if(item.sessions.length)article.append(el("p","ev-meta","Horário previsto: "+item.sessions[0][0].split("–")[0]+"–"+item.sessions.at(-1)[0].split("–")[1]+" (Brasília)"));
 const details=el("details","");details.append(el("summary","","Programação prevista"));
 if(item.sessions.length){const list=el("ol","ev-schedule");for(const [time,title,desc] of item.sessions){const li=el("li","ev-session");const content=el("div","ev-session-content");content.append(el("strong","",title));if(desc)content.append(el("span","",desc));li.append(el("span","ev-session-time",time),content);list.append(li);}details.append(list,el("p","ev-meta","Programação preliminar, sujeita a alterações."));}else details.append(el("p","ev-meta","Programação a definir."));
 article.append(details);
 const btn=el("button","ev-button",item.state==="past"?"Inscrições encerradas":item.state==="future"?"Consultar inscrições":"Consultar inscrição");
 btn.type="button";btn.disabled=item.state==="past";
 const panel=el("div","ev-panel");panel.hidden=true;panel.id="ev-access-"+item.id;
 btn.setAttribute("aria-controls",panel.id);btn.setAttribute("aria-expanded","false");
 if(item.state==="future"){
  panel.append(el("p","","O período de inscrições ainda não começou."),el("p","ev-meta","Início previsto: "+fullDate(item.opens)+"."));
 }else if(item.state==="window"){
  const form=el("form","");form.autocomplete="off";
  const label=el("label","","E-mail corporativo");label.htmlFor="ev-email-"+item.id;
  const input=el("input","");input.id=label.htmlFor;input.type="email";input.required=true;input.autocomplete="off";input.spellcheck=false;input.placeholder="nome@empresa.com.br";
  const submit=el("button","ev-button","Consultar disponibilidade");submit.type="submit";
  const feedback=el("p","ev-feedback");feedback.hidden=true;feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
  form.addEventListener("submit",e=>{
   e.preventDefault();
   if(status(item.when,civil())!=="window"){render();return;}
   if(!input.checkValidity()){input.reportValidity();return;}
   input.value="";
   feedback.textContent="Inscrição indisponível. A participação nesta edição é mediante convite; não há inscrição pública disponível.";
   feedback.hidden=false;
  });
  input.addEventListener("input",()=>{feedback.hidden=true;});
  form.append(el("p","","Informe seu e-mail corporativo para consultar as condições de acesso."),label,input,el("p","ev-meta","O e-mail não será enviado nem armazenado."),submit,feedback);
  panel.append(form);
 }
 btn.addEventListener("click",()=>{
  if(status(item.when,civil())!==item.state){render();return;}
  panel.hidden=!panel.hidden;btn.setAttribute("aria-expanded",String(!panel.hidden));
  if(!panel.hidden)panel.querySelector("input")?.focus();
 });
 if(item.state==="future")article.append(el("p","ev-meta","Abertura prevista das inscrições: "+fullDate(item.opens)));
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
