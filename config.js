/* ============================================================
   CONFIGURAÇÃO DO SITE FOTO EDSON JPG
   É só mudar o que está entre aspas. Não apagues vírgulas.
   ============================================================ */
window.SITE = {

  /* CONTACTOS  (WhatsApp: só números, com indicativo. Ex: "2389912345678") */
  whatsapp: "2385807498",                       // <- PREENCHER: ex. "238991234567"
  telefoneVisivel: "+238 580 74 98",                // <- como aparece no site: "+238 991 23 45"
  facebook: "https://www.facebook.com/EdsonJPGPhotography/",   // <- link da página Foto Edson JPG
  instagram: "https://www.instagram.com/edsonjpgphotography/",
  localizacao: "Cabo Verde",
  mensagemWhatsapp: "Olá! Vi o vosso portfólio e gostava de marcar uma sessão.",

  /* SERVIÇOS / GALERIAS
     "fotos": nomes dos ficheiros que estão na pasta  fotos/<pasta>/
     Exemplo: fotos: ["01.jpg","02.jpg"]  -> aparecem na galeria            */
  galerias: [
    { id: "femininas",  nome: "Sessões Femininas",       pasta: "femininas",  fotos: ["v3.jpg","v6.jpg","v1.jpg","v2.jpg","v4.jpg","v5.jpg","05.jpg","14.jpg","16.jpg","17.jpg","18.jpg","19.jpg","20.jpg","21.jpg"] },
    { id: "natal",      nome: "Campanha Bebés de Natal", pasta: "natal",      fotos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg","15.jpg","16.jpg","17.jpg","18.jpg","19.jpg","20.jpg","21.jpg"] },
    { id: "casal",      nome: "Casal",                   pasta: "casal",      fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { id: "familia",    nome: "Família",                 pasta: "familia",    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg"] },
    { id: "aniversario",nome: "Aniversário",             pasta: "aniversario",fotos: ["07.jpg", "08.jpg", "10.jpg", "12.jpg", "13.jpg", "14.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "01.jpg"] },
    { id: "mesversario",nome: "Mesversários",           pasta: "mesversario",fotos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg","15.jpg","16.jpg","17.jpg","18.jpg","19.jpg","20.jpg","21.jpg","22.jpg","23.jpg","24.jpg","25.jpg","26.jpg","27.jpg","28.jpg","29.jpg","30.jpg","31.jpg","32.jpg","33.jpg"] },
    { id: "gravidas",   nome: "Grávidas",                pasta: "gravidas",   fotos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg","18.jpg"] },
    { id: "aoarlivre", nome: "Ao Ar Livre", pasta: "aoarlivre", legendas: ["","","","","","","","","","","",""], /* <- escreve aqui a legenda de cada foto, por ordem */ fotos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg","12.jpg"] },
    { id: "eventos",    nome: "Eventos",                 pasta: "eventos",    fotos: [] },
    { id: "retratos",   nome: "Retratos Profissionais",  pasta: "retratos",   fotos: ["03.jpg", "04.jpg", "05.jpg", "06.jpg"] },
    { id: "mulheres",   nome: "Mulheres que Inspiram",   pasta: "mulheres-que-inspiram", fotos: [] }
  ],

  /* PACOTES E VALORES   (preco: "" -> mostra "Consultar valor")
     Exemplo de preço:  preco: "5.000 CVE"                                  */
  pacotes: [
    { nome: "Sessão Individual", desc: "Retratos femininos ou pessoais, com direção de pose e fotos editadas.", preco: "", incluso: ["Direção de poses","Fotos editadas","Entrega digital"] },
    { nome: "Casal / Família",   desc: "Momentos genuínos para guardar para sempre, em estúdio ou ao ar livre.", preco: "", incluso: ["Direção de poses","Fotos editadas","Entrega digital"] },
    { nome: "Aniversário",       desc: "Sessão de aniversário para todas as idades, com cenário e ambiente à medida.", preco: "", incluso: ["Cenário temático","Fotos editadas","Entrega digital"] },
    { nome: "Pacote VIP",        desc: "A experiência completa: mais tempo, mais looks e atenção total.", preco: "", destaque: true, incluso: ["Mais tempo de sessão","Mais fotos editadas","Prioridade na marcação"] }
  ],

  /* QUADROS, POSTERS E IMPRESSÕES (encomendas por WhatsApp)
     foto: "pasta/ficheiro" dentro de fotos/  ·  preco: "" mostra "Consultar valor" */
  produtos: [
    { nome: "Quadro com moldura", desc: "A tua foto impressa e emoldurada, pronta a pendurar.", preco: "", foto: "femininas/01.jpg", tamanhos: ["20x30 cm","30x40 cm","40x60 cm"] },
    { nome: "Poster",             desc: "Impressão de alta qualidade em papel fotográfico.",    preco: "", foto: "casal/01.jpg",     tamanhos: ["A4","A3","A2"] },
    { nome: "Foto impressa",      desc: "Revelação de fotos para álbum, carteira ou mesa.",     preco: "", foto: "familia/01.jpg",   tamanhos: ["10x15 cm","15x21 cm","20x30 cm"] }
  ],

  /* PAGAMENTO E ENCOMENDAS
     Nunca se pedem dados de cartão no site: a encomenda é confirmada por WhatsApp
     e os dados de pagamento são enviados em privado.
     Apaga ou acrescenta linhas conforme os métodos que aceitas.        */
  pagamentos: ["Transferência bancária","Numerário (no levantamento ou entrega)","Vinti4 / Pagali (a confirmar)"],
  sinalPercent: "50%",
  entrega: "Levantamento no estúdio ou entrega combinada.",

  /* TESTEMUNHOS (se estiver vazio, a secção mostra um convite)
     { texto: "…", nome: "Maria", servico: "Sessão Feminina" }               */
  testemunhos: [],

  /* SOBRE */
  sobreTitulo: "Fotografia que valoriza quem tu és",
  sobreTexto: [
    "Sou o Edson, fotógrafo em Cabo Verde. Acredito que cada pessoa tem uma história que merece ser contada com cuidado, luz e verdade.",
    "Cada sessão é pensada ao pormenor: conversamos antes, escolhemos o estilo e eu guio-te durante todo o momento, para que te sintas à vontade e o resultado seja natural e elegante."
  ]
};


/* ADMINISTRAÇÃO: mudanças feitas em /admin.html (guardadas no Firebase) */
(function(){
var S=window.SITE,K=['whatsapp','telefoneVisivel','email','facebook','instagram','localizacao','mensagemWhatsapp','sobreTitulo','sobreTexto','pacotes','produtos','testemunhos','sinalPercent','entrega'];
function ap(o){if(!o)return;K.forEach(function(k){if(o[k]!==undefined&&o[k]!==null&&o[k]!=='')S[k]=o[k]});
if(o.legendas)(S.galerias||[]).forEach(function(g){if(o.legendas[g.id])g.legendas=o.legendas[g.id]})}
try{ap(JSON.parse(localStorage.getItem('fe_site')||'null'))}catch(e){}
try{fetch('https://foto-edson-jpg-crm-default-rtdb.firebaseio.com/siteConfig.json').then(function(r){return r.ok?r.json():null}).then(function(d){
var s=(d&&d.data)||'';var old=localStorage.getItem('fe_site')||'';
if(s===old)return;if(s)localStorage.setItem('fe_site',s);else localStorage.removeItem('fe_site');
if(!/admin/.test(location.pathname)&&!sessionStorage.getItem('fe_r')){sessionStorage.setItem('fe_r','1');location.reload()}}).catch(function(){})}catch(e){}
})();
