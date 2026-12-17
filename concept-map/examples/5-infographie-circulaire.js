const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={lang:"fr",style:"infographie",title:"Le parcours d’un paiement en ligne",lede:"Ce qui se passe entre le clic sur « Payer 10 € » et l’argent sur votre compte, avec un prestataire comme Stripe.",ui:UIFR,
keyIdea:"Votre appli ne touche jamais la carte : le prestataire de paiement débite la banque du client, prend sa commission et vous verse le reste.",
flow:["Le client paie 10 € dans votre appli.","L’appli crée un paiement chez le prestataire.","Le prestataire demande l’autorisation à la banque du client.","Un webhook confirme le paiement à votre API.","Le prestataire vous verse le montant moins ses frais."],
legend:[["entry","Client"],["core","Votre appli"],["chain","Prestataire de paiement"],["input","Banques"],["focus","Flux"]],
map:{viewBox:[0,0,1400,960],aria:"Cycle d’un paiement en ligne",shapes:[
 {type:"box",k:"psp",at:{cx:700,cy:400,r:0,deg:0},w:250,h:110,c:"chain",l:"Prestataire",sub:"ex. Stripe",i:"vault",iconTop:true},
 {type:"person",k:"client",at:{cx:700,cy:400,r:320,deg:-90},c:"entry",l:"Client",i:"person"},
 {type:"box",k:"app",at:{cx:700,cy:400,r:330,deg:-18},w:220,h:80,c:"core",l:"Votre appli",sub:"front + API",i:"dev:spring"},
 {type:"box",k:"bankc",at:{cx:700,cy:400,r:330,deg:54},w:220,h:80,c:"input",l:"Banque du client",i:"stream:bank"},
 {type:"box",k:"hook",at:{cx:700,cy:400,r:330,deg:126},w:220,h:80,c:"core",l:"Webhook",sub:"payment.succeeded",i:"alert-badge"},
 {type:"box",k:"bankm",at:{cx:700,cy:400,r:330,deg:198},w:220,h:80,c:"input",l:"Votre banque",i:"stream:bank"},
 {type:"tag",at:{cx:700,cy:400,r:440,deg:-55},t:"montant fixé par vous",c:"input"},
 {type:"badge",id:"ten",at:{cx:700,cy:400,r:470,deg:-22},t:"10,00 €",bill:true},
 {type:"tag",at:{cx:700,cy:400,r:500,deg:160},t:"frais fixés par le prestataire",c:"input"},
 {type:"badge",id:"pay",at:{cx:700,cy:400,r:440,deg:186},t:"9,60 €",bill:true},
 {type:"formula",x:310,y:800,w:780,h:130,title:"Montant payé = montant versé + frais du prestataire",parts:[{b:"10,00 €"},"=",{b:"9,60 €"},"+",{b:"0,40 €",c:"input"}],caption:"exemple : 1,5 % + 0,25 € par paiement"}],
arrows:[
 {id:"o1",arc:{cx:700,cy:400,r:330,from:-80,to:-30},n:["client","app"],num:1,t:"Payer 10 €"},
 {id:"o2",arc:{cx:700,cy:400,r:330,from:-5,to:40},n:["app","bankc"],num:2,t:"créer le paiement"},
 {id:"o3",arc:{cx:700,cy:400,r:330,from:68,to:112},n:["bankc","hook"],num:3,t:"autorisé"},
 {id:"o4",arc:{cx:700,cy:400,r:330,from:140,to:184},n:["hook","bankm"],num:4,t:"versement"},
 {id:"c1",p:[[700,180],[700,345]],n:["client","psp"],dash:[6,6],c:"chain"},
 {id:"c2",p:[[920,420],[825,410]],n:["app","psp"],c:"chain"}]},
steps:["client","app","psp","bankc","hook","bankm"],
nodes:{
client:N("Client","acheteur","Clique sur « Payer » et saisit sa carte.","La saisie se fait dans un champ du prestataire, pas dans votre code.",["Votre serveur ne voit jamais le numéro de carte (PCI DSS)."],[["Stripe · Accept a payment","https://docs.stripe.com/payments/accept-a-payment"]],{anim:[{bill:"10,00 €",arrow:"o1",to:"app"},{pop:"ten"}]}),
app:N("Votre appli","front + API Spring","Crée une intention de paiement chez le prestataire.","Elle envoie le montant et la devise, reçoit un identifiant.",["Le montant est décidé côté serveur, jamais par le front."],[],{anim:[{i:"stream:credit-card-1",arrow:"o2",c:"core",to:"bankc"}]}),
psp:N("Prestataire de paiement","Stripe, Adyen…","L’intermédiaire entre vous et les banques.","Il gère carte, 3-D Secure, fraude et versements.",["Il prend une commission sur chaque paiement."],[]),
bankc:N("Banque du client","émetteur de la carte","Autorise ou refuse le débit.","Peut demander une validation 3-D Secure.",["Refus = fonds insuffisants, fraude, carte expirée."],[],{anim:[{pill:"autorisé ✓",arrow:"o3",c:"core",to:"hook"}]}),
hook:N("Webhook","payment.succeeded","Le prestataire prévient votre API.","Votre API valide la commande seulement à ce moment.",["Vérifier la signature du webhook."],[],{anim:[{bill:"9,60 €",arrow:"o4",to:"bankm"},{pop:"pay"}]}),
bankm:N("Votre banque","le versement","Reçoit le montant moins les frais.","Quelques jours plus tard, en lot.",["Le versement n’est pas immédiat."],[])},
qa:[["Pourquoi un webhook ?","Le paiement peut être confirmé après le retour du client ; le webhook est la source de vérité."]],full:{intro:"Exemple.",blocks:[`PaymentIntent.create(params);`],note:""}};
