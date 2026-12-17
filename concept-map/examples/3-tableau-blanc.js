const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"blanc",title:"Que se passe-t-il quand on tape une URL ?",lede:"De la touche Entrée à la page affichée : DNS, connexion sécurisée, requête et réponse.",ui:UIFR,
keyIdea:"Trouver l’adresse (DNS), ouvrir un canal sûr (TCP + TLS), demander la page (HTTP), l’afficher.",
flow:["Le navigateur demande l’adresse IP au DNS.","Il ouvre une connexion TCP puis TLS avec le serveur.","Il envoie la requête HTTP.","Le serveur interroge la base et répond en HTML.","Le navigateur affiche la page."],
legend:[["entry","Navigateur"],["chain","Réseau"],["core","Serveur"],["storage","Données"]],
map:{viewBox:[0,0,1400,700],aria:"Le trajet d’une URL",shapes:[
 {type:"person",k:"user",x:30,y:240,l:"Vous",c:"entry"},
 {type:"box",k:"browser",x:180,y:250,w:230,h:90,c:"entry",l:"Navigateur",sub:"tape app.com + Entrée",i:"globe"},
 {type:"box",k:"dns",x:520,y:60,w:240,h:90,c:"chain",l:"Serveur DNS",sub:"app.com → 93.184.216.34",i:"search-visual"},
 {type:"box",k:"tls",x:520,y:250,w:240,h:90,c:"chain",l:"TCP + TLS",sub:"poignée de main",i:"lock-closed"},
 {type:"box",k:"server",x:880,y:250,w:240,h:90,c:"core",l:"Serveur web",sub:"Spring Boot",i:"dev:spring"},
 {type:"db",k:"db",x:1180,y:240,w:120,h:110,c:"storage",l:"PostgreSQL",i:"dev:postgresql"},
 {type:"box",k:"render",x:180,y:500,w:230,h:90,c:"entry",l:"Affichage",sub:"HTML, CSS, JS",i:"apps"},
 {type:"note",x:640,y:470,t:"tout passe par la connexion chiffrée",c:"neutral"}],
arrows:[
 {id:"q1",p:[[300,250],[380,120],[520,105]],n:["browser","dns"],t:"où est app.com ?",tx:330,ty:150},
 {id:"q2",p:[[520,120],[430,170],[410,260]],n:["dns","browser"],dash:[6,6],t:"IP",tx:470,ty:200},
 {id:"q3",p:[[410,295],[520,295]],n:["browser","tls"]},
 {id:"q4",p:[[760,295],[880,295]],n:["tls","server"],t:"GET /",tx:820,ty:283},
 {id:"q5",p:[[1120,295],[1180,295]],n:["server","db"]},
 {id:"q6",p:[[1000,340],[800,460],[410,545]],n:["server","render"],dash:[6,6],t:"200 · HTML",tx:780,ty:440}]},
steps:["user","browser","dns","tls","server","db","render"],
nodes:{
user:N("Vous","l’utilisateur","Tape l’adresse et appuie sur Entrée.","Tout le reste est automatique.",["Une URL = protocole + domaine + chemin."],[["MDN · Fonctionnement du web","https://developer.mozilla.org/fr/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"]]),
browser:N("Navigateur","client HTTP","Analyse l’URL et prépare la requête.","Vérifie d’abord son cache.",["Cache navigateur → cache OS → DNS."],[]),
dns:N("DNS","annuaire d’Internet","Traduit un nom de domaine en adresse IP.","Résolveur, serveurs racine, TLD, puis serveur faisant autorité.",["Les réponses sont mises en cache (TTL)."],[],{anim:[{i:"search-visual",arrow:"q1",c:"chain",to:"dns"},{pill:"93.184.216.34",arrow:"q2",c:"chain",to:"browser"}]}),
tls:N("TCP + TLS","connexion sécurisée","Ouvre un canal fiable puis le chiffre.","TCP : 3 messages ; TLS : échange de clés et certificat.",["Le cadenas = certificat valide."],[],{anim:[{i:"lock-closed",arrow:"q3",c:"chain",to:"tls"}]}),
server:N("Serveur web","Spring Boot","Reçoit la requête et prépare la réponse.","Il peut appeler la base de données.",["Le serveur ne garde pas d’état entre deux requêtes."],[],{anim:[{pill:"GET /",arrow:"q4",c:"core",to:"server"}]}),
db:N("Base de données","PostgreSQL","Fournit les données de la page.","Requête SQL, résultat au serveur.",["Le temps de réponse dépend souvent de la base."],[],{anim:[{i:"database",arrow:"q5",c:"storage",to:"db"}]}),
render:N("Affichage","rendu","Le navigateur construit et peint la page.","DOM, CSSOM, mise en page, peinture.",["Le JavaScript peut bloquer l’affichage."],[],{anim:[{pill:"200 · HTML",arrow:"q6",c:"core",to:"render"}]})},
qa:[["Qu’est-ce que le DNS ?","L’annuaire qui traduit un nom en adresse IP."]],full:{intro:"Exemple.",blocks:[`curl -v https://app.com`],note:""}};
