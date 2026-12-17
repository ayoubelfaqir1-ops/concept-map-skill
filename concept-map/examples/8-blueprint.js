const UIFR={tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",hint:"← → naviguer · Molette zoomer · Glisser déplacer · Échap",start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte."};
const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});
window.CONTENT={
 lang:"fr",style:"blueprint",title:"Cache multi-couches avec Redis",
 lede:"Comment le pattern Cache-Aside réduit la charge base de données de 70 %+ tout en gardant des réponses sous 5 ms.",
 ui:Object.assign({},UIFR,{tabFull:"Config Spring + Redis"}),
 keyIdea:"Lire d’abord en mémoire (Redis), interroger PostgreSQL seulement sur un Cache Miss, et invalider proprement à l’écriture.",
 flow:[
  "Le client demande une ressource (`GET /products/42`).",
  "L’API Spring vérifie d’abord le cache Redis (`GET product:42`).",
  "Cache Hit : réponse immédiate en ~1 ms, sans toucher la base.",
  "Cache Miss : l’API lit PostgreSQL, remplit Redis avec un TTL, puis répond.",
  "À chaque `PUT / DELETE`, l’API met à jour la base et supprime la clé Redis."
 ],
 legend:[["entry","Client & Entrée"],["core","API Spring Boot"],["input","Cache Hit (rapide)"],["chain","Cache Redis"],["storage","PostgreSQL"],["error","Invalidation"]],
 map:{viewBox:[0,0,1500,660],aria:"Architecture Cache-Aside avec Redis",shapes:[
  {type:"box",k:"client",x:30,y:250,w:175,h:84,c:"entry",l:"Client",sub:"GET /products/42",i:"globe"},
  {type:"frame",x:255,y:50,w:1210,h:550,c:"neutral",l:"BACKEND · PATTERN CACHE-ASIDE",la:"start",lx:275,ly:80},
  {type:"box",k:"api",x:300,y:245,w:250,h:94,c:"core",l:"API Spring Boot",sub:"ProductService",i:"cpu"},
  {type:"box",k:"redis",x:700,y:105,w:270,h:104,c:"chain",l:"Cache Redis",sub:"RAM · clé product:42",i:"zap",chip:"TTL 10 min"},
  {type:"queue",k:"keys",x:1060,y:125,n:4,cw:84,ch:62,c:"chain",labels:["p:41","p:42","p:43","…"],hot:[1],l:"Clés en mémoire"},
  {type:"db",k:"pg",x:765,y:395,w:140,h:115,c:"storage",l:"PostgreSQL",i:"database"},
  {type:"box",k:"evict",x:1060,y:410,w:340,h:94,c:"error",l:"Invalidation (@CacheEvict)",sub:"PUT /products/42 → DEL product:42",i:"trash-2"},
  {type:"badge",id:"hit",x:535,y:115,t:"HIT · ~1 ms",c:"core"},
  {type:"badge",id:"miss",x:535,y:495,t:"MISS · ~35 ms",c:"input"},
  {type:"note",x:1230,y:632,t:"Toujours définir un TTL pour éviter la saturation RAM",c:"neutral"}
 ],
 arrows:[
  {id:"req",p:[[205,292],[300,292]],n:["client","api"],num:1,t:"GET /products/42",tx:252,ty:276},
  {id:"chk",p:[[425,245],[480,157],[700,157]],n:["api","redis"],num:2,c:"chain",t:"1. GET product:42",tx:575,ty:142},
  {id:"ret",p:[[700,185],[540,210],[550,265]],n:["redis","api"],dash:[6,6],c:"core",t:"HIT (JSON)",tx:628,ty:224},
  {id:"dbq",p:[[425,339],[490,452],[765,452]],n:["api","pg"],num:3,c:"input",t:"2. MISS → SELECT * FROM products",tx:600,ty:474},
  {id:"set",p:[[835,395],[835,209]],n:["pg","redis"],dash:[6,6],c:"storage",t:"3. SETEX (TTL 600s)",tx:920,ty:306},
  {id:"mem",p:[[970,157],[1060,157]],n:["redis","keys"],c:"chain"},
  {id:"inv",p:[[905,455],[1060,455]],n:["pg","evict"],c:"error",t:"UPDATE",tx:982,ty:442},
  {id:"del",p:[[1230,410],[1230,265],[970,185]],n:["evict","redis"],dash:[6,6],c:"error",t:"DEL product:42",tx:1242,ty:310}
 ]},
 steps:["client","api","redis","keys","pg","evict"],
 nodes:{
  client:N("Client","navigateur ou mobile","Envoie une requête HTTP en lecture.","Le client ignore totalement si la donnée vient de Redis ou de PostgreSQL.",["Le cache est transparent pour le front-end."],[["Redis · Caching patterns","https://redis.io/glossary/cache-aside/"]],{anim:[{pill:"GET /products/42",arrow:"req",c:"entry",to:"api"}]}),
  api:N("API Spring Boot","orchestrateur Cache-Aside","Vérifie Redis avant d’interroger la base.","Avec `@Cacheable`, Spring génère la clé et gère le Hit/Miss automatiquement.",["Ne jamais cacher des données sensibles sans cloisonnement."],[["Spring Framework · Cache Abstraction","https://docs.spring.io/spring-framework/reference/integration/cache.html"]],{anim:[{pill:"GET product:42",arrow:"chk",c:"chain",to:"redis"}]}),
  redis:N("Cache Redis","stockage clé-valeur en RAM","Sert les lectures répétitives en moins d’une milliseconde.","Si la clé existe (Cache Hit), la réponse repart aussitôt vers l’API.",["Toujours configurer une politique d’éviction (`allkeys-lru`)."],[],{anim:[{pill:"JSON (1 ms)",arrow:"ret",c:"core",to:"api"},{pop:"hit"}]}),
  keys:N("Clés & TTL","durée de vie","Chaque entrée expire automatiquement après un délai fixé.","Le TTL protège contre les données périmées et limite la consommation mémoire.",["Ajouter un léger *jitter* aléatoire au TTL évite les pics d’expiration simultanés."],[],{anim:[{draw:"mem"},{flash:"keys"}]}),
  pg:N("PostgreSQL","source de vérité","Consulté uniquement lors d’un Cache Miss.","Une fois la ligne lue, l’API la stocke dans Redis (`SETEX`) pour les appels suivants.",["Attention au *Cache Stampede* si une clé populaire expire sous fort trafic."],[],{anim:[{pill:"SELECT",arrow:"dbq",c:"input",to:"pg"},{pill:"SETEX 600s",arrow:"set",c:"storage",to:"redis"},{pop:"miss"}]}),
  evict:N("Invalidation","@CacheEvict","Supprime la clé Redis dès qu’une donnée change en base.","Il vaut mieux supprimer la clé (`DEL`) que tenter de la mettre à jour manuellement.",["Ordre sûr : écrire en base d’abord, puis supprimer la clé Redis."],[],{c:[`@CacheEvict(value = "products", key = "#id")
public Product update(Long id, UpdateProductDto dto) {
    return repository.save(mapper.update(id, dto));
}`],anim:[{pill:"UPDATE",arrow:"inv",c:"error",to:"evict"},{pill:"DEL product:42",arrow:"del",c:"error",to:"redis"}]})
 },
 qa:[
  ["Pourquoi choisir Cache-Aside plutôt que Write-Through ?","Cache-Aside ne met en cache que les données réellement lues, ce qui économise la RAM et reste résilient si Redis redémarre."],
  ["Qu’est-ce qu’un Cache Stampede (Thundering Herd) ?","Quand une clé très demandée expire et que des centaines de requêtes frappent PostgreSQL en même temps. Solution : verrou distribué ou `sync = true` sur `@Cacheable`."],
  ["Faut-il invalider le cache avant ou après l’écriture en base ?","Après l’écriture (ou via le pattern Outbox), pour éviter qu’une lecture concurrente ne remette l’ancienne valeur en cache."]
 ],
 full:{
  intro:"Activation du cache Redis dans Spring Boot avec un TTL par défaut de 10 minutes.",
  blocks:[
`@Configuration
@EnableCaching
public class CacheConfig {
    @Bean
    RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(10))
            .disableCachingNullValues();
    }
}`,
`@Service
public class ProductService {
    @Cacheable(value = "products", key = "#id", sync = true)
    public Product findById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    @CacheEvict(value = "products", key = "#id")
    public Product update(Long id, Product p) {
        return repository.save(p);
    }
}`
  ],
  note:"`sync = true` empêche plusieurs threads de la même instance de requêter PostgreSQL simultanément sur un même Cache Miss."
 }
};
