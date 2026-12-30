// MDV Name Atelier - live names and reservations.
// Needs one Vercel environment variable:
//   AIRTABLE_TOKEN  personal access token: data.records:read + data.records:write, Production & Delivery base only
const BASE="appcwvcnVuHI9TMdA";
const T_STYLE="tblWfK0YB9pBf9uWr", F_STYLE_NAME="fld9tEbgeMRxE2rqB";
const T_COLOURWAY="tbldcGvSio4TWx3Z1", F_UK_NAME="fldl5IFxmU4KslTp2", F_US_NAME="fldJDcX5ILd0651kC";
const T_RESERVED="Reserved Names";
const SNAPSHOT="2026-12-29T00:00:00.000Z"; // saved list below is complete up to here; anything edited since is read live
const EXISTING=["aaron","abbie","abel","abigail","ace","ada","adam","addison","adele","adeline","adina","adrien","agathe","agnes","aiden","aija","aime","aimee","aisha","alain","alanna","alaric","alba","alban","albert","alec","alesia","alex","alexis","alfie","alice","alienor","alima","aline","alix","aliya","alma","alois","alonso","alva","ama","amael","amalfi","amalia","amance","amani","amara","amaury","amaya","amber","ambre","amelie","ameline","amir","amos","amy","ana","anastasia","anders","andre","andrea","andy","angelica","angelo","ania","anissa","anna","annabelle","anne","annelise","annette","annika","anouk","antoine","anton","antonio","anya","apolline","archer","ari","aria","ariana","arianne","ariel","arlo","arman","arnault","arsene","arthur","aryel","ash","asher","ashley","aspen","assia","aster","astrid","atlas","aube","aubin","audrey","auguste","aurel","aurelia","aurelie","auria","aurore","ava","aveline","aven","avery","avril","axel","axelle","aya","ayden","ayleen","aymeric","azel","azelie","azra","azur","bailey","bastien","baya","beatrice","beau","belina","bella","belle","ben","benoit","bernadette","bernard","bertrand","beryl","betsy","bettie","bianca","billie","blair","blaise","blake","blanche","blandine","bonnie","bordeaux","boris","boston","bradley","bram","bria","brian","brice","bridget","brigitte","briony","brook","brune","bruno","byron","calais","cali","calista","callan","cameron","camilia","camille","candace","canelle","cannes","cannon","caren","carina","carine","carl","carlie","carmen","caroline","carter","casey","casimir","cassian","catherine","caya","cecile","cedric","celeste","celia","celie","celine","cenya","cesar","chad","chana","chantal","charlene","charles","charlie","chelsea","cherise","chloe","chris","christa","christelle","christine","cia","cindy","claire","clara","clarisse","claude","claudette","clement","cleo","clint","clover","clovis","cole","colette","colin","conrad","constant","cora","coralie","coraline","corina","corinne","cormac","cosette","cruz","cyprien","cyril","cyrus","dahlia","daisy","dakota","dalia","dalya","damia","damien","dan","dani","daniel","danielle","danika","dante","danya","daphina","daphne","darcy","darel","dario","darlene","david","davina","dax","deborah","delfina","delia","delilah","delina","delphine","denis","denise","denzel","deya","diane","didier","diego","dimitri","dina","dionne","doria","dorian","dory","drew","dylan","echo","eden","edena","edgar","edith","effie","eiffel","elara","eleanor","electra","elena","eleni","eli","elian","elias","elina","elio","elise","elle","elliot","ellis","elodie","eloise","elon","elora","elric","elsa","elsy","elva","elvy","elvyna","elya","elyne","elyssa","emera","emil","emilie","emma","emy","emya","ennio","enora","enzo","eric","erica","erwan","esma","esme","estelle","esther","ethel","etienne","etta","eugenie","evana","evelina","evelyn","evie","evrane","ezra","fabien","fabienne","fae","faith","fallon","fanny","fantine","fara","faye","felix","ferdinand","fern","fernand","fia","finn","fiona","fiore","flavie","flora","florence","florent","florian","florine","francois","frankie","fred","freya","frida","gabin","gabrielle","gaby","gael","gaia","galia","gaston","georges","georgina","gerard","gia","gigi","gilbert","gilles","gino","giovanna","gisele","giselle","grace","greer","gregoire","greta","guy","hailey","halle","hamish","hana","hanelle","harley","harper","harriet","hazel","hector","heidi","helene","henri","herve","holly","honor","hope","hubert","hugo","ida","idriss","ilona","ilya","imelda","ina","ines","inez","ingrid","irene","iria","iris","isa","isaac","isabeau","isabelle","isidore","isya","ivan","ivana","ivanna","ivar","ivy","izzie","jacinda","jacques","jamie","jana","janelia","janelle","jasmine","jasper","jax","jean","jeanne","jena","jerome","jessica","jessy","joana","jocelyn","jodie","joel","joelle","jonas","jordan","joris","joseph","josette","josiane","josie","joss","joy","juan","jude","julie","julien","juliette","juline","june","juniper","justin","justine","kacy","kadia","kaelis","kai","kaia","kaila","kairo","kais","kaj","kalia","kalie","kamil","karel","karima","karla","kasper","kassidy","kate","katina","keira","keith","kelsey","kena","kendall","kevin","keyla","kian","kiki","kilian","kimberly","kirsty","kit","koa","kori","kristina","kyle","kylie","lacey","lambert","larissa","lars","laure","laurena","laurence","laurent","laurice","laya","layla","layton","lazare","lea","leandro","leigh","lelia","lena","lenny","leo","leon","leone","leonie","levi","lexie","leyna","liam","liana","libby","lila","lilian","lille","lilou","lina","linda","lindsey","lino","lionel","lior","lira","lise","liv","livia","loane","loic","lois","lola","london","lore","lorenzo","lorette","loris","lou","louis","louisa","louise","loula","louna","luc","luca","lucia","lucie","lucius","lucy","luen","lydie","lyon","lyra","lys","lysandra","mabel","macy","madeline","mae","maeva","magali","maggie","magnus","maia","maisie","makayla","malena","malia","malika","malo","maloe","malya","manchester","manel","manon","manu","manya","marc","marceau","marcel","marco","margaux","margot","mariah","marie","marin","marina","mario","marisa","marius","marlon","marseille","martial","martine","mathieu","mathilda","mathilde","mathis","maude","maura","maurice","max","maxime","maya","mayla","maylis","megan","melanie","melia","melvin","michel","michele","mika","mikkel","mila","milan","milena","milo","mimi","mina","mira","mireille","mirella","mirelle","mirena","miriam","mirim","mona","monaco","monet","monique","monty","morgan","mya","myriam","nadia","nadine","naela","nahla","nancy","naomi","nassim","nathalie","nathan","nawel","naya","nayla","nelly","nero","nessa","nevan","nico","nicolas","nicole","nikos","nina","nino","ninon","noah","noam","noemie","nola","nolan","noor","nora","norbert","oakley","octave","odile","odran","olia","olise","olivia","olivier","ollie","omar","ondine","opal","ophelia","oriane","orion","orla","orson","otis","owen","paige","palais","paloma","pamela","paola","paolo","pascal","pascale","patricia","paulette","pauline","pearl","penny","perrine","phoebe","pia","pierre","piper","pippa","poppy","posie","prisca","priya","quinn","rachelle","rafael","rafaela","ralph","rami","ramiro","rania","raoul","ray","raya","rayan","raymond","rayna","rebecca","regine","regis","remi","remus","remy","rena","renaud","rene","renee","rennes","reuben","rhea","rhodes","rhonda","rick","riley","rina","rio","river","rivoli","robin","rocco","roger","roland","romain","romane","romee","romy","ronnie","rosa","rosalie","rose","rosie","roux","rowen","roxana","roxanne","ruby","rudy","rune","ruth","ryan","sabine","sabrina","sadie","saffron","sahara","salim","salma","salomon","sam","sami","samia","sandrine","santino","sara","sasha","satia","savin","scarlett","scott","scout","sean","sebastien","selena","selene","senello","seraphine","seren","serge","severine","shana","shelby","sia","sibylle","sidney","sierra","sila","silas","simba","simon","simone","sky","sloane","sofia","solan","solange","solel","solene","somme","sonia","sophie","soraya","soren","spencer","stephane","stevie","suki","sullivan","summer","suzanne","suzette","sylvie","tabitha","talia","tamsin","tanya","tara","tate","tatiana","taya","taylor","teddy","teo","teressa","tess","tessa","thalia","thea","theo","therese","thibault","thierry","thomas","thoren","tiana","tiberio","tilly","tima","timeo","timo","timothee","tina","tobias","tom","tony","torin","tristan","tuileries","ugo","ulina","uma","una","ursula","valen","valentin","valentine","valere","valerie","valeska","vanessa","vera","verity","veronica","vesper","victor","victorin","vienna","vince","vincent","vinnie","viola","violette","virgil","vita","vittorio","viviane","vivien","walter","wendie","wendy","west","whitney","willow","wilona","winifred","wren","wyatt","xander","xavier","yani","yara","yasmin","yolanda","yolande","yuna","yves","yvette","yvon","zac","zane","zara","zayn","zelda","zelie","zina","zoe","zola"];
const POOLS={"female":["Aitana","Alba","Alessia","Alice","Aline","Allegra","Amara","Amelie","Anna","Annika","Antonella","Aphrodite","Apolline","Arabella","Araminta","Aria","Artemis","Athena","Aurora","Autumn","Ava","Azalea","Azzurra","Babette","Bea","Bella","Berenice","Bethany","Bianca","Blythe","Brigid","Brigitte","Brittany","Bronte","Calla","Calypso","Camilla","Camille","Capucine","Carla","Carlotta","Catalina","Cecilia","Cecily","Celeste","Celine","Chiara","Clara","Claudia","Cleo","Clotilde","Clover","Coco","Colette","Cora","Cordelia","Cornelia","Cosima","Courtney","Cressida","Cynthia","Dahlia","Dasha","Dea","Delphine","Desiree","Dolores","Donatella","Dorothea","Edie","Edwina","Elena","Elia","Eliana","Elise","Elodie","Eloise","Emilia","Emma","Esme","Esperanza","Estella","Estelle","Eudora","Eva","Eve","Fatima","Federica","Felicity","Fenella","Fiamma","Flavia","Fleur","Flora","Florence","Francesca","Gabriella","Gemma","Genevieve","Gia","Gigi","Gilda","Ginevra","Ginger","Giulia","Gloria","Goldie","Grazia","Greer","Guinevere","Gwendolyn","Harriet","Helena","Henrietta","Hermione","Honey","Honor","Hortense","Hyacinth","Ilaria","Imogen","India","Indira","Ines","Iris","Isabella","Isabelle","Isadora","Isla","Isobel","Isolde","Jemima","Jennifer","Jolie","Joni","Jorja","Judith","Juliette","Junia","Juno","Kathleen","Laetitia","Lana","Lara","Laura","Lavinia","Lea","Leonie","Letitia","Letizia","Lia","Liana","Lila","Lili","Linnea","Liv","Livia","Lola","Lorena","Lorraine","Lotte","Lucia","Lucie","Lucienne","Luisa","Lulu","Luna","Lux","Maelle","Magdalena","Manon","Margaux","Margot","Maria","Mariana","Marie","Mariella","Marigold","Marina","Martina","Maya","Melody","Meredith","Mia","Mila","Mimi","Minerva","Mira","Mirella","Monica","Nadia","Nadira","Nanna","Nerina","Nessa","Neva","Neve","Nia","Nila","Nina","Noa","Noemi","Nora","Nour","Nuria","Oda","Odessa","Olivia","Olympia","Ona","Ondine","Ophelia","Orla","Ornella","Ottavia","Ottilie","Paloma","Pandora","Paola","Penelope","Perla","Persephone","Petra","Philippa","Pia","Pilar","Pixie","Portia","Primrose","Priscilla","Prudence","Rae","Renata","Reni","Ria","Rina","Roberta","Romi","Romilly","Romy","Rosa","Rosalie","Rosamund","Rose","Rosella","Sabine","Sabrina","Safiya","Sally","Salome","Sanna","Sara","Saskia","Savannah","Selene","Selin","Selina","Selma","Sera","Seraphina","Serena","Shakira","Sienna","Sigrid","Silvia","Simona","Simone","Sofia","Sofie","Solene","Sophie","Stella","Susana","Susanna","Sybil","Sylvie","Talia","Tallulah","Tamar","Tamsin","Tess","Tessa","Thea","Theodora","Tia","Tiffany","Trinity","Trixie","Valentina","Valeria","Venetia","Venus","Vera","Verena","Vida","Viola","Violaine","Wilhelmina","Willa","Wren","Xanthe","Xenia","Ximena","Zara","Zelda","Zoe","Zola","Zuri"],"male":["Ace","Achilles","Adonis","Aksel","Alessio","Alex","Alfred","Alistair","Alonso","Andre","Angelo","Angus","Anthony","Antoine","Antonio","Ares","Armand","Arno","Atlas","Atticus","Aurelio","Aziz","Barnaby","Benedict","Bjorn","Bobby","Bodhi","Brandon","Bruno","Caleb","Campbell","Carlo","Cato","Cesar","Cesare","Chase","Chester","Claude","Cole","Corentin","Cormac","Cosmo","Crispin","Cristiano","Cruz","Curtis","Cyprien","Cyrus","Damiano","Damon","Dante","Dario","David","Dawson","Dax","Declan","Desmond","Dexter","Diego","Digby","Dino","Domenico","Donovan","Edmond","Edmund","Edward","Einar","Elias","Elio","Emiliano","Emilio","Emir","Emmett","Enrico","Enzo","Ernesto","Espen","Ethan","Ettore","Everett","Ezio","Fabio","Fabrizio","Fausto","Federico","Felix","Fergus","Filippo","Finlay","Finn","Fintan","Flavio","Fletcher","Ford","Fox","Franco","Fraser","Gabriel","Gael","Garrett","Gaspard","Gauthier","Gibson","Gideon","Giles","Gino","Giorgio","Giuliano","Grant","Griffin","Guido","Guillaume","Gustavo","Hadrian","Hamish","Hans","Harold","Hayes","Heath","Hendrix","Holden","Hudson","Hugo","Hunter","Igor","Ivo","Jack","Jacob","Jago","Jamal","James","Jared","Jarvis","Jason","Jasper","Jax","Jefferson","Jensen","Joaquin","John","Joshua","Jules","Julien","Julius","Karim","Kasper","Khalil","Kingsley","Knox","Lachlan","Lance","Lars","Leandro","Leif","Leon","Leone","Lev","Levi","Lewis","Lincoln","Lino","Linus","Lloyd","Logan","Lorenzo","Luca","Lucas","Luciano","Lucien","Lucius","Ludovico","Luigi","Magnus","Maksim","Malcolm","Marc","Marco","Marcus","Mario","Marius","Marlon","Marlow","Massimo","Mateo","Matteo","Max","Maxence","Maxime","Micah","Mikkel","Miles","Milo","Monty","Murray","Nabil","Nelson","Neo","Nico","Nikos","Nilo","Nils","Noah","Octavian","Odin","Olivier","Omar","Orion","Orlando","Oscar","Otis","Ottavio","Otto","Pablo","Paolo","Parker","Pascal","Pax","Pedro","Percival","Percy","Peter","Philip","Pierre","Pietro","Preston","Primo","Quentin","Rafa","Rafe","Rafferty","Ramiro","Ramon","Ramsey","Rasmus","Remo","Remus","Remy","Renato","Rene","Rex","Rhett","Rhys","Riad","Richard","Rio","Roberto","Rocco","Rodrigo","Romeo","Roscoe","Rufus","Rupert","Russell","Ryder","Salvador","Salvio","Sandro","Santino","Sergio","Seth","Silvio","Simon","Sinclair","Stanley","Stavros","Stefan","Stefano","Sterling","Stuart","Talbot","Tao","Tariq","Tarquin","Tennyson","Teo","Theo","Theodore","Theron","Thor","Tiago","Titus","Tiziano","Tobias","Tomas","Travis","Tristan","Troy","Truman","Tucker","Tyler","Ugo","Valentin","Valerio","Vasco","Vaughan","Viggo","Vito","Wade","Wallace","Warren","Warwick","Wells","Wesley","Winston","Xavier","Yuri","Yusuf","Yves","Zaid","Zane","Zeno","Zeus","Ziggy"],"unisex":["Ainsley","Alex","Andrea","Angel","Ari","Ariel","Ashby","Beck","Beckett","Blythe","Bowie","Brody","Bryn","Callan","Cleo","Conway","Cyrus","Dallas","Dani","Devon","Eden","Elia","Ellery","Ellis","Emory","Fallon","Fenton","Finley","Flynn","Fox","Gael","Gia","Gio","Greer","Harlow","Hayden","Indie","Indigo","Indy","Ira","Jaz","Jett","Jules","Keaton","Keegan","Kennedy","Kerry","Kingsley","Kirby","Larkin","Lennon","Lennox","Linnea","Lior","Lou","Lowell","Lowry","Luca","Lux","Mackenzie","Marin","Maverick","Mercury","Merritt","Monroe","Murphy","Neo","Nico","Noa","Noor","Nova","Onyx","Ozzy","Pax","Paxton","Presley","Quincy","Reese","Reeve","Remy","Rene","Rey","Rhodes","Rio","Rocky","Romy","Sacha","Sage","Sasha","Sawyer","Shiloh","Simone","Sky","Sol","Sole","Sterling","Sutton","Tao","Tate","Tatum","Teagan","Tennyson","Tracy","Vesper","Vida","Wilder","Winslow","Wolf","Wren","Wynn","Zaire","Zen","Zephyr","Zia"],"place":["Antibes","Antwerp","Athens","Avignon","Barcelona","Belgravia","Bergamo","Biarritz","Bologna","Bruges","Budapest","Cambridge","Capri","Casablanca","Chamonix","Como","Copenhagen","Corfu","Courchevel","Davos","Deauville","Geneva","Genoa","Granada","Hamburg","Havana","Helsinki","Hydra","Ibiza","Kensington","Lausanne","Lisbon","Lugano","Madrid","Mallorca","Marrakesh","Mayfair","Munich","Mykonos","Naples","Normandy","Oslo","Oxford","Palermo","Parma","Pigalle","Portofino","Prague","Provence","Ravello","Richmond","Salzburg","Seville","Sicily","Soho","Sorrento","Stockholm","Tangier","Taormina","Toledo","Toulouse","Trocadero","Vendome","Venice","Verbier","Versailles","Windsor","Zurich"]};
// ---------- name rules (the page and the reserve check both use exactly these) ----------
// Lower case, no accents, no hidden characters, letters only.
function fold(s){return String(s||"").normalize("NFKD").replace(/[^A-Za-z]/g,"").toLowerCase();}
function lev(a,b){
  if(a===b)return 0; if(!a.length)return b.length; if(!b.length)return a.length;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];
    for(let j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]!==b[j-1]?1:0));
    prev=cur;
  }
  return prev[b.length];
}
// Rough "how it sounds" key: Hugo = Ugo, Philip = Filip, Sofie = Sophie, Zak = Zac.
function sound(f){
  return f.replace(/ph/g,"f").replace(/gu(?=[ei])/g,"g").replace(/ch(?=[rl])/g,"k").replace(/c(?=[eiy])/g,"s")
    .replace(/ck|q|c(?!h)/g,"k").replace(/x/g,"ks").replace(/z/g,"s").replace(/y/g,"i").replace(/ae|ai|ei|ee|ea/g,"e").replace(/ou|oo/g,"u").replace(/w/g,"v")
    .replace(/(^|[^cs])h/g,"$1").replace(/(.)\1+/g,"$1").replace(/([^aeiou])e$/,"$1");
}
// Returns "" when two names are different enough, otherwise the reason they clash.
function clash(a,b){
  if(!a||!b)return "";
  if(a===b)return "already used";
  if(sound(a)===sound(b))return "sounds the same";
  const d=lev(a,b), s=a.length<b.length?a:b, l=s===a?b:a;
  if(d<=1)return "one letter apart";
  if(s.length>=3&&(l.startsWith(s)||(l.includes(s)&&l.length-s.length<=2)))return "one inside the other";
  if(s.length>=4&&a.slice(0,4)===b.slice(0,4))return "same first four letters";
  if(d===2&&s.length>=6&&(a[0]===b[0]||a.slice(-4)===b.slice(-4)))return "two letters apart";
  return "";
}
function firstClash(f,list){
  let near=null;
  for(const o of list){const why=clash(f,o); if(why==="already used")return {with:o,why}; if(why&&!near)near={with:o,why};}
  return near;
}

const KNOWN=new Set([...EXISTING,...Object.values(POOLS).flat().map(fold)]);
const NOT_NAMES=new Set(["active","belt","new","old","nullus","nyc","sunflowers"]);
// "Bonnie - Boucle Corset Top" gives bonnie. Without a dash, only a first word we know is a name counts.
function nameFrom(title){
  const t=String(title||"").replace(/[\u200b-\u200d\u2060\ufeff]/g,"").trim();
  const parts=t.split(/\s+[-\u2013\u2014]\s*|\s*[-\u2013\u2014]\s+/);
  const words=parts[0].split(/\s+/).filter(Boolean);
  if(parts.length>1&&words.length===1){const f=fold(words[0]);return f.length>1&&!/\d/.test(words[0])&&!NOT_NAMES.has(f)?f:"";}
  if(parts.length>1&&words.length===2){const k=words.map(fold).find(w=>KNOWN.has(w));return k||"";}
  const f=fold(words[0]); return KNOWN.has(f)?f:"";
}
async function at(path,opt={},tries=0){
  const r=await fetch("https://api.airtable.com/v0/"+BASE+"/"+path,{...opt,headers:{Authorization:"Bearer "+process.env.AIRTABLE_TOKEN,"Content-Type":"application/json"}});
  if(r.status===429&&tries<4){await new Promise(z=>setTimeout(z,1500*(tries+1)));return at(path,opt,tries+1);}
  if(!r.ok){const e=new Error("Airtable "+r.status);e.status=r.status;throw e;}
  return r.json();
}
async function readAll(table,params){
  const out=[];let offset;
  do{const q=new URLSearchParams(params);q.set("pageSize","100");q.set("returnFieldsByFieldId","true");if(offset)q.set("offset",offset);
    const j=await at(encodeURIComponent(table)+"?"+q);out.push(...j.records);offset=j.offset;}while(offset);
  return out;
}
async function changedTitles(table,fields,names){
  const base=fields.map(f=>["fields[]",f]);
  const after="'"+SNAPSHOT+"'";
  const formula="OR(IS_AFTER(CREATED_TIME(),"+after+"),IS_AFTER(LAST_MODIFIED_TIME("+names.map(n=>"{"+n+"}").join(",")+"),"+after+"))"; // new records and renamed ones
  let recs;
  try{recs=await readAll(table,[...base,["filterByFormula",formula]]);}
  catch(e){if(e.status!==422)throw e;recs=await readAll(table,base);} // a column was renamed: read everything instead
  return recs.flatMap(r=>fields.map(f=>r.fields[f]).filter(Boolean));
}
async function liveNames(){
  const a=await changedTitles(T_STYLE,[F_STYLE_NAME],["Product Name"]);
  const b=await changedTitles(T_COLOURWAY,[F_UK_NAME,F_US_NAME],["UK Revised Product Name","US/CA Revised Product Name"]);
  const have=new Set(EXISTING);
  return {read:a.length+b.length,names:[...new Set([...a,...b].map(nameFrom))].filter(n=>n&&!have.has(n)).sort()};
}
async function reservations(){
  const out=[];let offset;
  do{const q=new URLSearchParams({pageSize:"100"});if(offset)q.set("offset",offset);
    const j=await at(encodeURIComponent(T_RESERVED)+"?"+q);
    for(const r of j.records)if(r.fields.Name)out.push({id:r.id,at:r.createdTime,name:r.fields.Name,category:r.fields.Category||"",status:r.fields.Status||"Reserved"});
    offset=j.offset;}while(offset);
  return out;
}
const blocks=r=>r.status==="Reserved"||r.status==="Used"; // "Don't suggest" only hides that exact name
const CATS=["WMN","MAN","UNX-ACC","PLACE"], STATUSES=["Reserved","Used","Don't suggest"];
module.exports=async(req,res)=>{
  res.setHeader("Cache-Control","no-store");
  if(!process.env.AIRTABLE_TOKEN)return res.status(503).json({error:"AIRTABLE_TOKEN is not set in Vercel"});
  try{
    if(req.method==="GET"){
      const {names,read}=await liveNames();
      let reserved=[],canReserve=true,why="";
      try{reserved=await reservations();}
      catch(e){if(e.status!==403&&e.status!==404)throw e;canReserve=false;why="the Reserved Names table is missing in Airtable, or the token can't see it";}
      return res.status(200).json({names,recentTitlesRead:read,reserved:reserved.map(({name,category,status})=>({name,category,status})),canReserve,why});
    }
    if(req.method==="POST"){
      // Only the app's own page may save, not other websites.
      let from="";try{from=new URL(req.headers.origin||"").host;}catch(e){}
      if(!from||from!==req.headers.host)return res.status(403).json({error:"Open the Name Atelier page to save names"});
      const b=req.body||{};
      const names=[...new Set((Array.isArray(b.names)?b.names:[]).map(n=>String(n).trim()).filter(n=>fold(n).length>1&&n.length<=30))].slice(0,100);
      if(!names.length||!STATUSES.includes(b.status)||(b.category&&!CATS.includes(b.category)))return res.status(400).json({error:"Nothing to save"});
      const [live,held]=[(await liveNames()).names,await reservations()];
      const heldBlock=held.filter(blocks).map(r=>fold(r.name)), taken=[...EXISTING,...live,...heldBlock], ok=[],refused=[];
      for(const n of names){
        const f=fold(n);
        if(b.status==="Reserved"){
          const c=firstClash(f,[...taken,...ok.map(fold)]);
          if(c){refused.push({name:n,with:c.with,why:c.why});continue;}
        }else{
          const same=b.status==="Used"?taken.includes(f):held.some(r=>fold(r.name)===f);
          if(same){refused.push({name:n,with:f,why:"already used"});continue;}
        }
        ok.push(n);
      }
      const now=new Date().toISOString(),made=[];
      for(let i=0;i<ok.length;i+=10){
        const j=await at(encodeURIComponent(T_RESERVED),{method:"POST",body:JSON.stringify({records:ok.slice(i,i+10).map(n=>({fields:{
          Name:n,Status:b.status,"Reserved On":now,
          ...(b.category?{Category:b.category}:{}),
          ...(b.styleCode?{"Style Code":String(b.styleCode).slice(0,40)}:{}),
          ...(b.by?{"Reserved By":String(b.by).slice(0,60)}:{})}}))})});
        made.push(...j.records);
      }
      // Two people pressing Reserve at the same moment: whoever's row landed first keeps the name.
      let saved=made.map(r=>r.fields.Name);
      if(b.status==="Reserved"&&made.length){
        const mine=new Map(made.map(r=>[r.id,r])),others=(await reservations()).filter(r=>blocks(r)&&!mine.has(r.id));
        for(const r of made){
          const o=others.find(o=>(o.at<r.createdTime||(o.at===r.createdTime&&o.id<r.id))&&clash(fold(r.fields.Name),fold(o.name)));
          if(o){await at(encodeURIComponent(T_RESERVED)+"/"+r.id,{method:"DELETE"});saved=saved.filter(n=>n!==r.fields.Name);refused.push({name:r.fields.Name,with:fold(o.name),why:"just taken by someone else"});}
        }
      }
      return res.status(200).json({saved,refused});
    }
    res.status(405).json({error:"Not allowed"});
  }catch(e){
    const s=e.status;
    res.status(502).json({error:s===401?"Airtable rejected the token: it may be wrong or expired":s===403||s===404?"the token can't open the Production & Delivery base, or the Reserved Names table is missing":"Airtable did not answer"});
  }
};
