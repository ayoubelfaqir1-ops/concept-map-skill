const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"noir",title:"Spring MVC, la carte",lede:"Le trajet d’une requête HTTP dans Spring MVC, du DispatcherServlet à la réponse JSON.",ui:Object.assign({},UIFR,{tabFull:"Config complète"}),
keyIdea:"Un seul servlet reçoit tout, puis délègue à des composants spécialisés.",
flow:["Le `DispatcherServlet` reçoit la requête.","Le `HandlerMapping` trouve la méthode du contrôleur.","Le `HandlerAdapter` l’appelle.","Un `HttpMessageConverter` écrit la réponse en JSON."],
legend:[["entry","Entrée"],["chain","Front controller"],["input","Résolution"],["core","Votre code"],["storage","Conversion"],["solid","Requête"],["dash","Réponse"]],
map:{viewBox:[0,0,1500,560],aria:"Pipeline Spring MVC",shapes:[
 {type:"box",k:"client",x:20,y:220,w:150,h:76,c:"code",l:"Client",sub:"GET /orders/42",a:.3},
 {type:"frame",x:220,y:60,w:1000,h:420,c:"neutral",l:"Spring MVC"},
 {type:"strip",k:"ds",x:250,y:110,w:40,h:340,c:"chain",l:"DispatcherServlet"},
 {type:"box",k:"hm",x:360,y:120,w:230,h:72,c:"input",l:"HandlerMapping",sub:"trouve la méthode"},
 {type:"box",k:"ha",x:360,y:320,w:230,h:72,c:"input2",l:"HandlerAdapter",sub:"appelle la méthode"},
 {type:"box",k:"ctrl",x:680,y:320,w:240,h:72,c:"core",l:"@RestController",sub:"getOrder(42)"},
 {type:"box",k:"conv",x:960,y:120,w:230,h:72,c:"storage",l:"HttpMessageConverter",sub:"objet → JSON",f:14},
 {type:"note",x:1180,y:520,t:"un seul servlet pour toute l’appli"}],
arrows:[
 {id:"req",p:[[170,258],[250,258]],n:["client","ds"],t:"requête",tx:210,ty:248},
 {id:"a1",p:[[290,160],[360,156]],n:["ds","hm"],num:1},
 {id:"a2",p:[[290,356],[360,356]],n:["ds","ha"],num:2},
 {id:"a3",p:[[590,356],[680,356]],n:["ha","ctrl"],t:"invoke",tx:635,ty:346},
 {id:"a4",p:[[920,340],[1000,260],[1075,192]],n:["ctrl","conv"],t:"Order",tx:1010,ty:300},
 {id:"res",p:[[1075,120],[700,40],[95,140],[95,220]],n:["conv","client"],dash:[7,6],t:"200 OK · JSON",tx:640,ty:44}]},
steps:["client","ds","hm","ha","ctrl","conv"],
nodes:{
client:N("Client","navigateur ou appli","Envoie la requête HTTP.","La requête arrive sur Tomcat, puis sur le seul servlet de Spring MVC.",["Toutes les URLs passent par le même servlet."],[["Spring MVC · DispatcherServlet","https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html"]],{anim:[{pill:"GET /orders/42",arrow:"req",c:"entry",to:"ds"}]}),
ds:N("DispatcherServlet","front controller","Le servlet central de Spring MVC.",["Il ne traite rien lui-même : il délègue à chaque étape."],["Pattern Front Controller."],[["DispatcherServlet","https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html"]],{anim:[{pill:"/orders/42",arrow:"a1",c:"chain",to:"hm"}]}),
hm:N("HandlerMapping","RequestMappingHandlerMapping","Associe une URL à une méthode.","Il lit les `@GetMapping` au démarrage.",["Résultat : une `HandlerMethod`."],[]),
ha:N("HandlerAdapter","RequestMappingHandlerAdapter","Sait appeler la méthode trouvée.","Il résout les arguments (`@PathVariable`, `@RequestBody`).",["Les arguments sont convertis avant l’appel."],[],{anim:[{draw:"a3"},{flash:"ctrl"}]}),
ctrl:N("@RestController","votre code","Votre méthode métier.","Elle renvoie un objet Java.",["Pas de HTML : `@ResponseBody` implicite."],[],{c:[`@GetMapping("/orders/{id}")
Order getOrder(@PathVariable long id) {
    return service.find(id);
}`],anim:[{pill:"Order",arrow:"a4",c:"core",to:"conv"}]}),
conv:N("HttpMessageConverter","Jackson","Convertit l’objet en JSON.","Choisi selon l’en-tête `Accept`.",["`MappingJackson2HttpMessageConverter` par défaut."],[],{anim:[{pill:"200 · JSON",arrow:"res",c:"storage",to:"client"}]})},
qa:[["Qu’est-ce que le DispatcherServlet ?","Le front controller de Spring MVC."]],full:{intro:"Config minimale.",blocks:[`@SpringBootApplication
class App {}`],note:""}};
