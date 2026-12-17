const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"crayon",title:"Architecture de la JVM",lede:"Du fichier .class au code machine : chargement, mémoire, exécution.",ui:UIFR,
keyIdea:"La JVM charge les classes, les range en mémoire, puis les exécute en interprétant et en compilant.",
flow:["Le chargeur de classes lit les fichiers .class.","Les données vont dans les zones mémoire.","Le moteur d’exécution interprète, compile (JIT) et nettoie (GC).","JNI appelle le code natif."],
legend:[["code","Composants"],["core","Titres et points clés"]],
map:{viewBox:[0,0,1300,900],aria:"Architecture de la JVM",shapes:[
 {type:"box",k:"files",x:450,y:20,w:400,h:60,c:"code",l:"Fichiers .class (bytecode)",i:"file-code"},
 {type:"zone",x:330,y:120,w:640,h:740,c:"code",l:"JVM",lx:400,ly:152},
 {type:"box",k:"loader",x:370,y:180,w:560,h:150,c:"code",l:"Chargeur de classes",items:["*Chargement* : bootstrap, platform, application","*Liaison* : vérification, préparation, résolution","Initialisation : blocs static"]},
 {type:"box",k:"memory",x:370,y:360,w:560,h:150,c:"code",l:"Zones mémoire",items:["Tas (objets) · Metaspace (classes)","Une pile par thread · registres PC","Piles natives"]},
 {type:"box",k:"exec",x:370,y:540,w:560,h:150,c:"code",l:"Moteur d’exécution",items:["*Interpréteur* : bytecode ligne par ligne","*Compilateur JIT* : code machine pour le code chaud","*Ramasse-miettes (GC)* : libère le tas"]},
 {type:"box",k:"jni",x:370,y:720,w:260,h:110,c:"code",l:"JNI",items:["pont vers le code natif"]},
 {type:"box",k:"jni",x:670,y:720,w:260,h:110,c:"code",l:"Bibliothèques natives",items:["C / C++ (.so, .dll)"]},
 {type:"sticky",x:40,y:170,w:250,h:220,t:"Caractéristiques",rot:-2.5,items:["« write once, run anywhere »","mémoire gérée (*GC*)","bytecode *vérifié*","Java, Kotlin, Scala…"]},
 {type:"sticky",x:1000,y:380,w:250,h:200,t:"À savoir",rot:2,items:["*JIT* = Just-In-Time","HotSpot compile le","code « chaud »","*G1* = GC par défaut"]}],
arrows:[
 {id:"a1",p:[[650,80],[650,180]],n:["files","loader"],t:"chargement",tx:700,ty:150,ta:"start"},
 {id:"a2",p:[[650,330],[650,360]],n:["loader","memory"]},
 {id:"a3",p:[[650,510],[650,540]],n:["memory","exec"]},
 {id:"a4",p:[[500,690],[500,720]],n:["exec","jni"]},
 {id:"a5",p:[[630,775],[670,775]],n:["jni"]}]},
steps:["files","loader","memory","exec","jni"],
nodes:{
files:N("Fichiers .class","bytecode","Le résultat de la compilation par `javac`.","Le même bytecode tourne sur toute JVM.",["Le bytecode n’est pas du code machine."],[["JVM Specification","https://docs.oracle.com/javase/specs/jvms/se21/html/index.html"]],{anim:[{pill:"Order.class",arrow:"a1",c:"core",to:"loader"}]}),
loader:N("Chargeur de classes","ClassLoader","Charge, lie et initialise les classes.","Délégation au parent d’abord.",["Une classe est chargée à sa première utilisation."],[]),
memory:N("Zones mémoire","runtime data areas","Où vivent objets, classes et appels.","Tas et Metaspace partagés ; piles par thread.",["`OutOfMemoryError` vs `StackOverflowError`."],[]),
exec:N("Moteur d’exécution","interpréteur + JIT + GC","Exécute le bytecode.","Interprète d’abord, compile le code chaud.",["Le JIT rend Java rapide après le démarrage."],[],{anim:[{draw:"a3"},{flash:"exec"}]}),
jni:N("JNI","Java Native Interface","Permet d’appeler du code C/C++.","Utilisé par les bibliothèques système.",["Le code natif échappe au GC."],[])},
qa:[["JDK, JRE, JVM ?","JVM exécute ; JRE = JVM + bibliothèques ; JDK = JRE + outils."]],full:{intro:"Exemple.",blocks:[`java -XX:+UseG1GC -Xmx2g -jar app.jar`],note:""}};
