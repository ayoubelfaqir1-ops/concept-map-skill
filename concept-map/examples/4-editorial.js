const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"edito",title:"La mémoire de la JVM",lede:"Où vivent les objets, les classes et les appels de méthode quand un programme Java tourne.",ui:UIFR,
keyIdea:"Les objets vivent sur le tas ; les appels vivent sur la pile de chaque thread.",
flow:["Chaque thread a sa pile.","Les objets sont créés dans Eden.","Les survivants vieillissent jusqu’à l’Old Gen.","Les classes vivent dans le Metaspace."],
legend:[["code","Zones mémoire"],["core","Là où naissent les objets"],["neutral","Hors du tas"]],
map:{viewBox:[0,0,1300,760],aria:"Couches de la mémoire JVM",shapes:[
 {type:"frame",x:40,y:40,w:780,h:470,c:"code",l:"Tas (heap) · partagé par tous les threads",la:"start",lx:64,ly:72},
 {type:"box",k:"eden",x:70,y:100,w:360,h:110,c:"core",l:"Eden",sub:"new Order() arrive ici",align:"left"},
 {type:"box",k:"surv",x:450,y:100,w:340,h:110,c:"code",l:"Survivor S0 / S1",sub:"survivants des GC mineurs",align:"left"},
 {type:"box",k:"old",x:70,y:240,w:720,h:110,c:"code",l:"Old generation",sub:"objets qui vivent longtemps",align:"left"},
 {type:"note",x:70,y:400,t:"Young generation = Eden + Survivor",a:"start"},
 {type:"box",k:"meta",x:40,y:550,w:780,h:80,c:"neutral",l:"Metaspace",sub:"classes, méthodes · mémoire native",align:"left"},
 {type:"box",k:"stacks",x:880,y:40,w:380,h:300,c:"code",l:"Piles des threads",sub:"une par thread · frames",a:0},
 {type:"box",k:"code",x:880,y:380,w:380,h:110,c:"neutral",l:"Code cache",sub:"code compilé par le JIT",align:"left"},
 {type:"box",k:"pc",x:880,y:550,w:380,h:80,c:"neutral",l:"Registres PC",sub:"instruction en cours",align:"left"}],
arrows:[
 {id:"g1",p:[[430,170],[450,170]],n:["eden","surv"]},
 {id:"g2",p:[[620,210],[620,240]],n:["surv","old"],t:"promotion",tx:680,ty:230},
 {id:"g3",p:[[880,110],[700,86],[330,86],[300,100]],n:["stacks","eden"],dash:[6,6],t:"référence",tx:600,ty:80}]},
steps:["stacks","eden","surv","old","meta","code","pc"],
nodes:{
stacks:N("Piles des threads","JVM stacks","Une pile par thread, avec une frame par appel.","Les variables locales pointent vers des objets du tas.",["`StackOverflowError` = pile pleine."],[["JVM Spec · Run-Time Data Areas","https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html"]],{anim:[{draw:"g3"},{flash:"eden"}]}),
eden:N("Eden","young generation","Là où naissent les objets.","Vidé à chaque GC mineur.",["La plupart des objets meurent jeunes."],[]),
surv:N("Survivor","S0 / S1","Accueille les survivants.","Ils changent d’espace à chaque GC.",["Après N survies : promotion."],[],{anim:[{draw:"g1"},{flash:"surv"}]}),
old:N("Old generation","tenured","Objets à longue durée de vie.","Nettoyée par les GC majeurs.",["`OutOfMemoryError: Java heap space`."],[],{anim:[{draw:"g2"},{flash:"old"}]}),
meta:N("Metaspace","mémoire native","Les métadonnées des classes.","Remplace PermGen depuis Java 8.",["Fuite de classloaders = Metaspace plein."],[]),
code:N("Code cache","JIT","Le code machine produit par le JIT.","Les méthodes chaudes sont compilées.",["`-XX:ReservedCodeCacheSize`."],[]),
pc:N("Registres PC","par thread","L’instruction en cours de chaque thread.","Indéfini pour une méthode native.",["Un registre PC par thread."],[])},
qa:[["Pile ou tas ?","Les objets sur le tas, les appels sur la pile."]],full:{intro:"Exemple.",blocks:[`java -Xms512m -Xmx2g -jar app.jar`],note:""}};
