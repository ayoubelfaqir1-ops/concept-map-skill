const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"carnet",title:"Connexion avec un JWT",lede:"Ce qui voyage entre le navigateur, l’API et la base quand on se connecte avec un jeton.",ui:UIFR,
keyIdea:"Le mot de passe voyage une seule fois ; ensuite, seul le jeton signé circule.",
flow:["Le navigateur envoie l’email et le mot de passe.","L’API vérifie en base et signe un JWT.","Chaque appel suivant porte le jeton.","Jeton expiré : 401."],
legend:[["code","Acteurs et messages"],["core","Le jeton"],["error","Échec"],["solid","Message"],["dash","Réponse"]],
map:{viewBox:[0,0,1400,720],aria:"Séquence de connexion JWT",shapes:[
 {type:"window",k:"browser",x:80,y:40,w:240,h:90,c:"code",l:"Navigateur",url:"app.com",bottom:680},
 {type:"lane",k:"api",x:580,y:40,w:240,h:70,c:"core",l:"API Spring",sub:"signe et vérifie",bottom:680},
 {type:"lane",k:"db",x:1080,y:40,w:240,h:70,c:"code",l:"Base de données",bottom:680},
 {type:"note",x:200,y:150,t:"ligne de vie",c:"neutral"}],
arrows:[
 {id:"m1",p:[[200,200],[700,200]],n:["browser","login"],num:1,t:"POST /login · email + mot de passe",tx:450,ty:188},
 {id:"m2",p:[[700,270],[1200,270]],n:["api","login"],num:2,t:"SELECT user",tx:950,ty:258},
 {id:"m3",p:[[700,350],[200,350]],n:["api","token"],dash:[7,6],num:3,c:"core",t:"200 OK · JWT signé",tx:450,ty:338},
 {id:"m4",p:[[200,450],[700,450]],n:["browser","call"],num:4,t:"GET /orders · Bearer eyJ…",tx:450,ty:438},
 {id:"m5",p:[[700,560],[200,560]],n:["api","expired"],dash:[7,6],num:5,c:"error",t:"401 · jeton expiré",tx:450,ty:548}]},
steps:["browser","api","db","login","token","call","expired"],
nodes:{
browser:N("Navigateur","client","Le front (Angular, React).","Il garde le jeton en mémoire.",["Jamais de mot de passe stocké côté client."],[["RFC 7519 · JWT","https://datatracker.ietf.org/doc/html/rfc7519"]]),
api:N("API Spring","resource server","Vérifie l’identité et signe le jeton.","Elle valide la signature à chaque appel.",["Stateless : aucune session."],[]),
db:N("Base de données","utilisateurs","Stocke les utilisateurs et les hash.","Consultée seulement au login.",["Mots de passe en BCrypt."],[]),
login:N("Login","étapes 1 et 2","Le mot de passe est envoyé une seule fois.","L’API charge l’utilisateur et compare le hash.",["HTTPS obligatoire."],[],{anim:[{pill:"email + mdp",arrow:"m1",c:"code",to:"api"},{pill:"SELECT",arrow:"m2",c:"code",to:"db"}]}),
token:N("Le JWT","étape 3","Un jeton signé avec les claims.","Il revient au navigateur.",["Signé, pas chiffré."],[],{anim:[{pill:"JWT",arrow:"m3",c:"core",to:"browser"}]}),
call:N("Appel avec le jeton","étape 4","Chaque requête porte le jeton.","L’API vérifie la signature, sans base.",["En-tête `Authorization: Bearer`."],[],{anim:[{pill:"Bearer eyJ…",arrow:"m4",c:"core",to:"api"}]}),
expired:N("Jeton expiré","étape 5","Le claim `exp` est dépassé.","L’API refuse avec 401.",["Durée de vie courte + refresh token."],[],{anim:[{pill:"Bearer eyJ…",arrow:"m4",c:"core"},{fail:"api"},{pill:"401",arrow:"m5",c:"error",to:"browser"}]})},
qa:[["JWT chiffré ?","Non, signé."]],full:{intro:"Exemple.",blocks:[`http.oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()));`],note:""}};
