const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"panneaux",title:"Le démarrage de Spring Boot",lede:"Ce qui se passe entre `main()` et « Started Application in 1.8 seconds ».",ui:UIFR,
keyIdea:"`SpringApplication.run()` crée le contexte, lit la config, crée les beans, puis démarre Tomcat.",
flow:["`main()` appelle `SpringApplication.run()`.","L’environnement charge `application.yml`.","Le contexte scanne les composants et applique l’auto-configuration.","Les beans sont créés, puis Tomcat démarre."],
legend:[["entry","Étapes du démarrage"],["chain","Ce que fait le contexte"],["core","Résultat"]],
map:{viewBox:[0,0,1200,800],aria:"Démarrage Spring Boot",shapes:[
 {type:"zone",x:30,y:30,w:300,h:740,c:"entry",l:"Démarrage",i:"power"},
 {type:"box",k:"main",x:60,y:90,w:240,h:70,c:"core",l:"main()",sub:"point d’entrée",i:"code"},
 {type:"box",k:"run",x:60,y:210,w:240,h:70,c:"core",l:"SpringApplication",sub:".run(App.class)",i:"rocket"},
 {type:"box",k:"env",x:60,y:330,w:240,h:70,c:"core",l:"Environnement",sub:"application.yml, profils",i:"sliders-vertical"},
 {type:"box",k:"ctx",x:60,y:450,w:240,h:70,c:"core",l:"ApplicationContext",sub:"le conteneur de beans",i:"leaf"},
 {type:"box",k:"tomcat",x:60,y:570,w:240,h:70,c:"core",l:"Tomcat démarre",sub:"port 8080",i:"server"},
 {type:"box",k:"ready",x:60,y:680,w:240,h:64,c:"config",l:"Application prête",i:"circle-check"},
 {type:"zone",x:760,y:30,w:410,h:560,c:"chain",l:"Dans le contexte",i:"leaf"},
 {type:"box",k:"scan",x:800,y:100,w:330,h:76,c:"worker",l:"Scan des composants",sub:"@Component, @Service…",i:"search"},
 {type:"box",k:"auto",x:800,y:210,w:330,h:76,c:"worker",l:"Auto-configuration",sub:"@ConditionalOnClass…",i:"wrench"},
 {type:"box",k:"beans",x:800,y:320,w:330,h:76,c:"worker",l:"Création des beans",sub:"injection des dépendances",i:"box",chip:"singletons"},
 {type:"box",k:"events",x:800,y:430,w:330,h:76,c:"worker",l:"Événements",sub:"ApplicationReadyEvent",i:"zap"},
 {type:"zone",x:760,y:620,w:410,h:150,c:"storage",l:"Couche web",i:"globe"},
 {type:"box",k:"tomcat",x:800,y:680,w:330,h:70,c:"storage",l:"DispatcherServlet",sub:"enregistré dans Tomcat",i:"network",chip:"une fois"}],
arrows:[
 {id:"s1",p:[[180,160],[180,210]],n:["main","run"]},
 {id:"s2",p:[[180,280],[180,330]],n:["run","env"]},
 {id:"s3",p:[[180,400],[180,450]],n:["env","ctx"]},
 {id:"s4",p:[[180,520],[180,570]],n:["ctx","tomcat"]},
 {id:"s5",p:[[180,640],[180,680]],n:["tomcat","ready"]},
 {id:"c1",p:[[300,485],[520,485],[520,138],[800,138]],n:["ctx","scan"]},
 {id:"c2",p:[[520,248],[800,248]],n:["ctx","auto"]},
 {id:"c3",p:[[520,358],[800,358]],n:["ctx","beans"]},
 {id:"c4",p:[[520,468],[800,468]],n:["ctx","events"]},
 {id:"t1",p:[[300,605],[560,605],[560,715],[800,715]],n:["tomcat"]}]},
steps:["main","run","env","ctx","scan","auto","beans","tomcat","events","ready"],
nodes:{
main:N("main()","point d’entrée","La méthode Java classique qui lance tout.","Elle appelle `SpringApplication.run()`.",["`@SpringBootApplication` = configuration + scan + auto-config."],[["Spring Boot · SpringApplication","https://docs.spring.io/spring-boot/reference/features/spring-application.html"]]),
run:N("SpringApplication.run()","orchestrateur","Prépare et démarre le contexte.","Il choisit le type d’appli (servlet ou réactive).",["Il affiche la bannière et mesure le temps de démarrage."],[],{anim:[{pill:"run()",arrow:"s2",c:"focus",to:"env"}]}),
env:N("Environnement","Environment","Rassemble la configuration.","Fichiers, variables d’environnement, arguments.",["Les profils changent la config active."],[]),
ctx:N("ApplicationContext","conteneur IoC","Le conteneur qui crée et relie les beans.","Il délègue au scan, à l’auto-config, puis crée les beans.",["Le contexte est l’usine à beans."],[],{anim:[{pill:"scan",arrow:"c1",c:"focus",to:"scan"},{pill:"auto-config",arrow:"c2",c:"focus",to:"auto"},{pill:"beans",arrow:"c3",c:"focus",to:"beans"}]}),
scan:N("Scan des composants","@ComponentScan","Trouve vos classes annotées.","À partir du package de la classe principale.",["Une classe hors du package n’est pas trouvée."],[]),
auto:N("Auto-configuration","@EnableAutoConfiguration","Configure ce qui est présent dans le classpath.","Conditions : classe présente, bean absent…",["Votre bean gagne sur celui de l’auto-config."],[]),
beans:N("Création des beans","injection","Instancie les beans et injecte leurs dépendances.","Ordre selon les dépendances.",["Injection par constructeur recommandée."],[]),
tomcat:N("Tomcat démarre","serveur embarqué","Le serveur web démarre dans l’appli.","Le `DispatcherServlet` y est enregistré.",["Pas de serveur externe à installer."],[],{anim:[{pill:"DispatcherServlet",arrow:"t1",c:"focus",to:"tomcat"}]}),
events:N("Événements","ApplicationEvent","Signalent chaque phase du démarrage.","`ApplicationReadyEvent` à la fin.",["Écoutez-les avec `@EventListener`."],[]),
ready:N("Application prête","Started …","Les runners s’exécutent, l’appli répond.","`CommandLineRunner` s’exécute ici.",["Le temps affiché couvre tout le démarrage."],[],{anim:[{pill:"ready",arrow:"s5",c:"config",to:"ready"}]})},
qa:[["Que fait @SpringBootApplication ?","Configuration + scan des composants + auto-configuration."]],full:{intro:"Exemple.",blocks:[`@SpringBootApplication
public class App {
    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}`],note:""}};
