const products = [
  ['paginas','Entre páginas','velas','lectura','Cedro · Vainilla','Madera cálida y un toque de vainilla para acompañar ese capítulo que quieres alargar.',48000,'180 g','50% 0%'],
  ['rincon','Rincón perfumado','sachets','lectura','Lavanda · Lino','Una pastilla con cinta y flores secas para perfumar el rincón donde guardas tus prendas favoritas.',26000,'1 pastilla','100% 0%'],
  ['pausa','Pausa serena','velas','meditacion','Salvia · Té verde','Un aroma herbal y fresco para el momento en que guardas el teléfono y vuelves a respirar despacio.',46000,'180 g','0% 100%'],
  ['deseo','Pide un deseo','velas','cumple','Vainilla · Crema dulce','Confeti de color y notas de pastelería para acompañar una vuelta más al sol.',52000,'200 g','50% 100%'],
].map(([id,name,type,mood,notes,description,price,size,pos])=>({id,name,type,mood,notes,description,price,size,pos}));
const signatures=[
 ["E01","ollie","Naranja Callejera","Naranja amarga · Jengibre · Cedro","activo","skate","frescos","Después del skate","La tabla en la puerta, la tarde por delante"],
 ["E02","polar","Manzana Polar","Manzana verde · Menta · Aire de montaña","activo","pixel","frescos","Escritorio y videojuegos","Guarda la partida. Cambia el aire"],
 ["E03","craneos","Calavera","Ciruela negra · Pimienta · Vainilla seca","musica","calavera","dulces","Para quien colecciona ilustración oscura","Dulce con un lado raro"],
 ["E04","titular","Titular","Bergamota · Brisa marina · Algodón limpio","activo","futbol","frescos","Después del partido","Como estrenar camiseta"],
 ["E05","glaciar","Glaciar","Pera fría · Eucalipto · Limón","meditacion","hielo","frescos","Cuarto pequeño, luz azul","Una ventana a la montaña"],
 ["E06","vinilo","Vinilo","Vetiver · Pimienta rosa · Cedro","musica","disco","madera","Música al final del día","Ese disco que pones completo"],
 ["E07","sprint","Lima Helada","Lima · Menta · Sal marina","activo","deporte","frescos","Volver del entrenamiento","Del asfalto a la ducha"],
 ["E08","cuero","Cuero Clásico","Cuero suave · Naranja · Madera pulida","musica","motor","madera","Para amantes de carros y diseño","El interior de un clásico"],
 ["E09","cafe","Café Negro","Café tostado · Cacao amargo · Piel de naranja","lectura","tostado","dulces","El escritorio del primer apartamento","Café de especialidad en tu rincón"],
 ["E10","lluvia","Lluvia Urbana","Lluvia · Té negro · Pino","lectura","ciudad","madera","Estudio de noche","La ciudad después de llover"],
 ["E11","duela","Tabaco Dulce","Tabaco · Roble · Vainilla seca","lectura","tabaco","madera","Despacho, lectura y sobremesa","Madera antigua, luz baja"],
 ["E12","bosque","Bosque","Pino · Sándalo · Bergamota","meditacion","nogal","madera","Llegar a casa tras un día largo","Una cabaña al abrir la puerta"],
 ["E13","algodon","Algodón Puro","Algodón · Lavanda · Almizcle limpio","meditacion","lino","frescos","Dormitorio y ropa de cama","Domingo recién lavado"],
 ["E14","barberia","Barbería","Lavanda · Romero · Jabón clásico","activo","corte","florales","Baño o vestidor","Toalla tibia y madera clara"],
 ["E15","marea","Costa","Higo · Sal marina · Madera a la deriva","meditacion","mar","frescos","Sala y balcón","Una costa tranquila al caer el sol"],
 ["A01","cinta","Nube Dulce","Frutos rojos · Vainilla · Algodón","cumple","lazo","dulces","Tocador y fotos","Fruta suave sobre una camiseta limpia"],
 ["A02","luna","Luna","Lavanda · Pera · Violeta","meditacion","cosmos","florales","Diario y música","La noche también tiene color"],
 ["A03","cereza","Cereza Pop","Cereza ácida · Bergamota · Pimienta rosa","musica","disco","dulces","Para quien patina o toca guitarra","Una canción con el volumen arriba"],
 ["A04","nube","Lino Fresco","Lino · Mandarina · Té blanco","lectura","pixel","frescos","Escritorio creativo","Reinicia la tarde"],
 ["A05","flores","Rosa Negra","Rosa · Mora · Madera seca","musica","jardin","florales","Estética alternativa","Un jardín a medianoche"],
 ["A06","durazno","Durazno Dorado","Mandarina · Durazno · Flor de azahar","cumple","sol","dulces","Prepararse para salir","La luz de las cinco en tu cuarto"],
 ["A07","te","Té Verde","Té verde · Almendra · Lluvia","lectura","lluvia","florales","Mesa de estudio","Una tarde gris con algo cremoso"],
 ["A08","ciruela","Ciruela Dulce","Ciruela · Cedro · Vainilla","lectura","libros","dulces","Club de lectura","El capítulo que no quieres cerrar"],
 ["A09","jazmin","Jazmín Fresco","Pomelo · Menta · Jazmín","activo","deporte","florales","Danza, gimnasio y ducha","Fresco con un final floral"],
 ["A10","ambar-seda","Ámbar","Higo · Cuero suave · Ámbar","musica","disco","madera","Noche de música","Un bajo profundo y una luz cálida"],
 ["A11","lavanda","Lavanda Suave","Lavanda · Vainilla · Sándalo","meditacion","lino","florales","Dormitorio o lectura","La mañana sin alarma"],
 ["A12","azahar","Azahar","Azahar · Limón · Jazmín","cumple","jardin","florales","Sala, visitas y sobremesa","Abrir las puertas del patio"],
 ["A13","panela","Café Panela","Café colombiano · Panela · Cardamomo","lectura","tostado","dulces","Para quien disfruta el café oscuro","El primer sorbo antes del ruido"],
 ["A14","higo","Higo Negro","Higo · Té negro · Cedro","lectura","libros","madera","Apartamento de diseño","Madera, libros y luz natural"],
 ["A15","olas","Coco Salado","Sal marina · Coco seco · Almizcle","meditacion","mar","frescos","Una escapada sin salir de casa","La toalla después del mar"]
];
const noteProfiles={ 'Algodón limpio':'Una sensación de tela fresca y suave',
 'Naranja amarga':'Cáscara cítrica con un toque amargo','Jengibre':'Picante y luminoso','Cedro':'Madera seca y cálida','Manzana verde':'Crujiente y ácida','Menta':'Fría y refrescante','Aire de montaña':'Un fondo fresco y mineral','Ciruela negra':'Fruta madura y profunda','Pimienta':'Un toque seco y especiado','Vainilla seca':'Dulzor discreto','Bergamota':'Cítrica con un matiz floral','Brisa marina':'Aire salino y ligero','Algodón':'Suavidad de ropa limpia','Pera fría':'Una salida fresca y jugosa','Eucalipto':'Herbal y penetrante','Limón':'Cáscara brillante y ácida','Vetiver':'Tierra y raíces secas','Pimienta rosa':'Especia ligera con un acento frutal','Lima':'Frescor cítrico intenso','Sal marina':'Un toque mineral','Cuero suave':'Textura cálida y aterciopelada','Naranja':'Dulzor cítrico','Madera pulida':'Calidez seca y elegante','Café tostado':'Granos recién molidos','Cacao amargo':'Chocolate oscuro sin azúcar','Piel de naranja':'Aceites cítricos de la corteza','Lluvia':'Tierra húmeda y aire fresco','Té negro':'Una infusión seca y profunda','Pino':'Agujas frescas y resina','Tabaco':'Acorde de hoja curada con matices de miel','Roble':'Madera tostada de barrica','Sándalo':'Madera cremosa','Lavanda':'Flores y hierbas de campo','Almizcle limpio':'Un fondo suave y empolvado','Romero':'Aroma herbal y resinoso','Jabón clásico':'Sensación de toalla limpia','Higo':'Pulpa dulce con fondo vegetal','Madera a la deriva':'Madera seca con un eco de mar','Frutos rojos':'Fruta fresca de acidez suave','Vainilla':'Dulzor cremoso','Pera':'Fruta ligera y jugosa','Violeta':'Flores empolvadas','Cereza ácida':'Un golpe de fruta roja','Lino':'Tela fresca recién tendida','Mandarina':'Dulce y chispeante','Té blanco':'Infusión ligera y delicada','Rosa':'Pétalos aterciopelados','Mora':'Fruta oscura y ácida','Madera seca':'Un fondo cálido y sobrio','Durazno':'Fruta de pulpa suave','Flor de azahar':'Flor blanca de naranjo','Té verde':'Infusión vegetal y fresca','Almendra':'Un toque cremoso de fruto seco','Ciruela':'Fruta madura de piel oscura','Pomelo':'Cítrico de amargor delicado','Jazmín':'Flor blanca de aroma envolvente','Ámbar':'Calidez de resina y especias','Azahar':'Flor de naranjo','Café colombiano':'Tostado con matices dulces','Panela':'Azúcar de caña y caramelo','Cardamomo':'Una especia fresca y aromática','Coco seco':'Coco tostado de dulzor discreto','Almizcle':'Un fondo envolvente y suave'
};
const melts=signatures.map(([code,id,name,notes,mood,style,family,context,tag],index)=>({
 code,id,name,notes,mood,style,family,context,tag,type:'melts',size:'60 g · 6 piezas',price:24000,
 description:tag+'. '+context+'.',accord:notes.split(' · ').map(note=>noteProfiles[note]),
 sheet:'clasica'+Math.floor(index/6)+'.png',pos:index%3*50+'% '+(index%6<3?0:100)+'%'
}));
const active=['sprint','lluvia','bosque'].map(id=>melts.find(p=>p.id===id));
products.unshift(...melts);

products.push({id:'pack-activo',type:'sets',mood:'activo',name:'Pack Activo',parts:active,notes:'Lima Helada · Lluvia Urbana · Bosque',description:'Tres barras de seis piezas para alternar entre el regreso del gimnasio, el estudio y el descanso.',size:'18 piezas',price:66000});
const bundles = [['duo-lectura','Club de lectura','lectura','paginas','rincon',68000],['duo-pausa','Domingo lento','meditacion','pausa','flores',64000],['duo-fiesta','Caja de deseos','cumple','deseo','marea',72000]];
for(const [id,name,mood,first,second,price] of bundles){const pair=[first,second].map(key=>products.find(p=>p.id===key));products.push({id,name,mood,type:'sets',parts:pair,price,size:'2 productos',notes:pair.map(p=>p.notes.split(' · ')[0]).join(' · '),description:'Este dúo reúne '+pair.map(p=>p.name+' ('+p.size+')').join(' y ')+'.'})}
const giftBoxes=[
 ['cancha','Tiempo extra','activo',['ollie','polar','titular'],'De la pista a la cancha. Naranja amarga, manzana helada y algodón limpio para volver a casa.'],
 ['aguja','Aguja y café','musica',['cafe','vinilo','cuero'],'Para escuchar un álbum completo. Abre con café tostado, cambia a vetiver y termina con cuero suave.'],
 ['refugio','Refugio','lectura',['duela','bosque','higo'],'Una selección adulta de roble, pino y cedro con un fondo de té negro.'],
 ['blanco','Blanco puro','meditacion',['algodon','lavanda','barberia'],'Ropa recién tendida, lavanda y jabón clásico. Para quien disfruta el olor de una casa recién arreglada.'],
 ['pop','Pop de frutas','cumple',['cinta','cereza','ciruela'],'Frutos rojos, cereza ácida y ciruela dulce. Un regalo para quien siempre pide postre.'],
 ['eclipse','Eclipse','meditacion',['luna','glaciar','lavanda'],'Pera fría y violeta al atardecer, eucalipto al abrir la ventana y lavanda para la última página.'],
 ['medianoche','Jardín nocturno','musica',['flores','ciruela','ambar-seda'],'Una rosa entre moras, ciruela y ámbar. Para tardes que se convierten en noches de música.'],
 ['patio','Patio de sol','cumple',['durazno','azahar','jazmin'],'Mandarina y durazno junto a las flores blancas de un patio soleado.'],
 ['isla','Isla de lino','meditacion',['olas','marea','nube'],'Coco, sal marina e higo sobre un fondo de lino limpio. Un fin de semana en la costa.'],
 ['sobremesa','Sobremesa','lectura',['cafe','panela','te'],'Del café negro al dulzor de la panela. Para cambiar de ritmo, una última taza de té verde.'],
 ['garage','Garage','activo',['ollie','craneos','cereza'],'Skate, ilustración y guitarra. Tres aromas con naranja, ciruela y cereza para un cuarto con carácter.'],
 ['tinta','Tinta y lluvia','lectura',['higo','lluvia','bosque'],'Higo, madera húmeda y pino. Para leer junto a la ventana mientras llueve.']
];
for(const [key,name,mood,ids,description] of giftBoxes){
 const parts=ids.map(id=>melts.find(p=>p.id===id));
 products.push({id:'pack-'+key,type:'sets',name,mood,parts,description,notes:parts.map(p=>p.name).join(' · '),size:'3 barras · 18 piezas',price:66000});
}
const boxes=products.filter(p=>p.parts);
boxes.forEach((p,i)=>{
 p.boxImage='cajas'+Math.floor(i/4)+'.png';
 p.boxPosition=(i%2)*100+'% '+(Math.floor(i/2)%2)*100+'%';
 p.saving=p.parts.reduce((sum,item)=>sum+item.price,0)-p.price;
});
function boxShowcase(){
 const p=byId('pack-medianoche');
 return '<section class="box-stage"><div><b class="eyebrow">Colección de packs</b><h1>Un regalo.<br><em>Tres aromas.</em></h1><p>Rosa Negra, Ciruela Dulce y Ámbar. Descubre Jardín nocturno o elige entre trece tríos y tres dúos.</p>'+link(productLink(p),'Ver Jardín nocturno ↗','pill cta')+' <button class="night-link" data-melt-jump="catalogue">Ver los 16 packs ↓</button></div>'+link(productLink(p),visual(p))+'</section>'+shop('sets');
}
const styles={pixel:['Gaming'],futbol:['Fútbol'],hielo:['Montaña'],disco:['Música'],deporte:['Deporte'],motor:['Automóviles'],ciudad:['Ciudad'],lino:['Ropa limpia'],corte:['Barbería'],sol:['Atardecer'],lluvia:['Lluvia'],libros:['Literatura'],
 calavera:['Calaveras','Un cráneo de cera con carácter escultórico.'],
 skate:['Skate','Para volver del parque y dejar la tabla en la entrada.'],
 tabaco:['Tabaco y madera','Hojas secas y madera pulida para una noche de música.'],
 cosmos:['Espacio','Una pequeña galaxia para acompañar la última lectura del día.'],
 jardin:['Botánica','Una flor de cera para iluminar la mesa.'],
 mar:['Costa','Relieves de olas y recuerdos de una mañana junto al mar.'],
 nogal:['Bosque','El aroma de una cabaña después de la lluvia.'],
 lazo:['Lazos','Un lazo de cera para regalar en una fecha especial.'],
 tostado:['Cafetería','Un aroma de sobremesa para acompañar el postre.']
};
const designs=[
 ['hueso','Medianoche','calavera','musica','Incienso · Ciruela','Resina ahumada','Fruta oscura y jugosa'],
 ['rampa','Última ronda','skate','activo','Pomelo · Cedro','Cítrico amargo','Madera seca'],
 ['ambar','Club de roble','tabaco','musica','Tabaco rubio · Roble','Hoja seca con un matiz de miel','Madera tostada'],
 ['orbita','Órbita','cosmos','lectura','Violeta · Almizcle','Floral empolvado','Fondo suave y limpio'],
 ['margarita','Margarita','jardin','meditacion','Jazmín · Pera','Flores blancas','Fruta fresca y ligera'],
 ['bahia','Bahía azul','mar','meditacion','Sal marina · Higo','Brisa salina','Pulpa dulce'],
 ['nogal','Casa de nogal','nogal','lectura','Nogal · Resina','Madera profunda','Acorde balsámico'],
 ['seda','Lazo de seda','lazo','cumple','Rosa · Frambuesa','Pétalos frescos','Fruta ligeramente ácida'],
 ['espresso','Doble espresso','tostado','lectura','Café · Cacao','Grano tostado','Chocolate amargo'],

];
designs.forEach(([id,name,style,mood,notes,first,last],index)=>{
 const candle=index<9;
 products.push({id,name,style,mood,notes,accord:[first,last],description:styles[style][1],
 type:candle?'velas':'melts',size:candle?'180 g':'6 piezas',price:candle?54000:27000,
 sheet:candle?'velas.png':'formas.png',pos:index%3*50+'% '+(candle?Math.floor(index/3)*50:Math.floor((index-9)/3)*100)+'%'});
});
function candleFeature(){
 return '<section class="candle-feature"><div><b class="eyebrow">Velas de soya</b><h2>Cuando cae la luz.</h2><p>Una calavera de marfil, una tabla de skate o el aroma de una barrica de roble. Elige por la forma o por lo que te recuerda.</p>'+link('tienda/velas','Explorar las 12 velas ↗','pill cta')+'</div><div class="candle-trio">'+['hueso','ambar','orbita'].map(id=>link(productLink(byId(id)),visual(byId(id))+'<span>'+byId(id).name+'</span>')).join('')+'</div></section>';
}
const types={sets:'Packs',melts:'Wax melts',velas:'Velas de soya',sachets:'Wax sachets'};
const moods={activo:['Entreno y descanso','#222','Frescura al volver. Madera al cerrar el día.'],musica:['Tiempo para la música','#c6d7ed','Vetiver, enebro y un disco de principio a fin.'],lectura:['Tardes de lectura','#e3d9ee','Madera, lino y un capítulo más.'],meditacion:['Un momento de pausa','#dfe7bc','Notas verdes para volver al presente.'],cumple:['Cumpleaños','#facbb3','Aromas dulces para celebrar.']};
const $=s=>document.querySelector(s), main=$('#principal'), byId=id=>products.find(p=>p.id===id);
const money=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const old=read('vela-favoritos',[]);
let favorites=read('vc-favs',Array.isArray(old)?old.map(i=>['flores','paginas','rincon','pausa','deseo'][i]):[]);
favorites=Array.isArray(favorites)?favorites.filter(byId):[];
const stored=read('vc-bag',{}),bag={};
for(const p of products){const n=stored?.[p.id];if(Number.isSafeInteger(n)&&n>0)bag[p.id]=n}
function visual(p){
 if(p.sheet)return '<span class="visual" role="img" aria-label="'+p.name+'" style="--pos:'+p.pos+';background-image:url('+p.sheet+');background-size:300% '+(p.type==='velas'?300:200)+'%"></span>';
 if(p.parts)return '<span class="visual" role="img" aria-label="Caja '+p.name+'" style="--pos:'+p.boxPosition+';background-image:url('+p.boxImage+');background-size:200% 200%"></span>';
 return '<span class="visual" role="img" aria-label="'+p.name+'" style="--pos:'+p.pos+';background-image:url(casa.png)"></span>';
}
const link=(path,label,cls='')=>'<a class="'+cls+'" href="#/'+path+'">'+label+'</a>';
const productLink=p=>'producto/'+p.id;
function grid(items){return '<div class="products">'+items.map(p=>'<article class="tile">'+link(productLink(p),visual(p),'pict')+'<button class="quick" data-add="'+p.id+'" aria-label="Añadir '+p.name+' a la bolsa">+</button><div class="meta">'+types[p.type]+' · '+p.size+'</div><h3>'+link(productLink(p),p.name)+'</h3><p>'+p.notes+'</p><span class="price">'+money(p.price)+'</span>'+'</article>').join('')+'</div>'}
function moments(){return '<div class="moments">'+Object.entries(moods).map(([key,[name,color,desc]])=>'<a class="moment" style="background:'+color+'" href="#/ocasion/'+key+'"><strong>'+name+' ↗</strong><span>'+desc+'</span></a>').join('')+'</div>'}
function section(title,body,more=''){return '<section class="section"><div class="head"><h2>'+title+'</h2>'+more+'</div>'+body+'</section>'}
const meltSales=read('vc-melt-sales',{})||{};
function sold(p){
 return Number.isSafeInteger(meltSales[p.id])?meltSales[p.id]:0;
}
function topMelts(){
 return products.filter(p=>p.type==='melts').sort((a,b)=>sold(b)-sold(a));
}
function recordMelts(rows){
 for(const p of rows){
  if(p.type==='melts')meltSales[p.id]=sold(p)+bag[p.id];
 }
 write('vc-melt-sales',meltSales);
}
function meltLead(homepage){
 const [p,second]=topMelts();
 const tag=!sold(p)?'Selección de la casa':sold(p)===sold(second)?'Entre los más vendidos · Demo local':'Más vendido · Demo local';
 const action=homepage?link('tienda/melts','Explorar wax melts →','back'):'<button class="jump-melts" data-melt-jump="catalogue">Ver los 30 aromas ↓</button>';
 return '<section class="melt-lead"><div class="melt-copy"><b class="eyebrow">Wax melts / '+tag+'</b><h1>'+p.name+'</h1><strong>'+p.notes+'</strong><p>'+p.description+'</p><div class="controls">'+link(productLink(p),'Descubrir · '+money(p.price),'pill cta')+action+'</div></div><div class="melt-orbit">'+link(productLink(p),visual(p))+'</div></section>';
}
const meltStories={
 frescos:['Ventanas abiertas','Lima, sal marina y aire de costa para empezar el día.'],
 madera:['Después de las seis','Especias, raíces y maderas para cuando baja la luz.'],
 florales:['Jardín interior','Lavanda y pétalos para una pausa entre páginas.'],
 dulces:['La sobremesa','Café, fruta madura y vainilla para quedarse un rato más.']
};
let meltGroup='frescos';
function meltShelf(){
 const [title,copy]=meltStories[meltGroup];
 const ids=scentGroups[meltGroup].slice(1);
 return '<div class="chapter-copy"><h3>'+title+'</h3><p>'+copy+'</p></div>'+grid(topMelts().filter(p=>ids.includes(p.id)||p.parts?.some(item=>ids.includes(item.id))));
}
const trio=['vinilo','durazno','luna'];
function trioPanel(){
 const choices=topMelts();
 const slots=trio.map((id,index)=>'<label>'+visual(byId(id))+'<select aria-label="Aroma '+(index+1)+'" data-trio="'+index+'">'+choices.map(p=>'<option value="'+p.id+'" '+(id===p.id?'selected':trio.includes(p.id)?'disabled':'')+'>'+p.name+'</option>').join('')+'</select><small>'+byId(id).notes+'</small></label>').join('');
 const total=trio.reduce((sum,id)=>sum+byId(id).price,0);
 return '<div class="trio-slots">'+slots+'</div><button class="pill cta" data-buy-trio>Añadir los tres · '+money(total)+'</button>';
}
function meltsPage(){
 const buttons=Object.entries(scentGroups).map(([key,[title]])=>'<button data-family="'+key+'" aria-pressed="'+(key===meltGroup)+'">'+title+'</button>').join('');
 return '<div class="melt-page">'+meltLead(false)+
 '<section class="melt-world"><img src="fundido.png" alt="Flores, lunas y discos de cera sobre un remolino de cera fundida"><div><b class="eyebrow">Cera aromática sin mecha</b><h2>Tu cuarto tiene firma.</h2><p>Coloca una pieza en el cuenco de tu quemador. Al fundirse, la cera libera su aroma. El quemador se vende por separado.</p>'+link('guia','Cómo usarlo ↗','back')+'</div></section>'+
 '<section class="melt-families"><h2>Elige por aroma</h2><div class="wick-tabs">'+buttons+'</div><div class="melt-shelf" aria-live="polite">'+meltShelf()+'</div></section>'+
 '<section class="trio"><div><b class="eyebrow">Tres barras · 18 piezas</b><h2>Arma tu trío.</h2><p>Elige tres aromas distintos a precio individual o descubre los packs con descuento. Puedes cambiar cada uno antes de añadirlos.</p>'+link('tienda/sets','Ver packs con descuento →','back')+'</div><div class="trio-panel">'+trioPanel()+'</div></section>'+shop('melts')+'</div>';
}
main.addEventListener('change',event=>{
 if(!event.target.matches('[data-trio]'))return;
 const index=event.target.dataset.trio;
 trio[index]=event.target.value;
 $('.trio-panel').innerHTML=trioPanel();
 main.querySelectorAll('[data-trio]')[index].focus({preventScroll:true});
});
main.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 if(button.dataset.family){
  meltGroup=button.dataset.family;
  button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
  $('.melt-shelf').innerHTML=meltShelf();
 }
 if(button.hasAttribute('data-melt-jump')){
  const target=$('.catalogue');
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 if(button.hasAttribute('data-buy-trio')){
  for(const id of trio)bag[id]=(bag[id]||0)+1;
  write('vc-bag',bag);
  location.hash='/bolsa';
 }
});
function home(){
 return meltLead(true)+
 section('Aromas para tu día',grid(topMelts().slice(1,4)),link('tienda/melts','Todos los wax melts ↗'))+
 '<section class="lineup"><div><b>PACK ACTIVO / 18 PIEZAS</b><h2>Tres momentos,<br>un solo pack.</h2><p>Lima y menta al volver de entrenar, té negro durante el estudio y sándalo al terminar el día.</p>'+link('producto/pack-activo','Ver pack · '+money(66000),'pill cta')+'</div>'+visual(byId('pack-activo'))+'</section>'+
 candleFeature()+section('Explora por aroma',scentLinks(),link('aromas','Ver familias →'))+quizFeature()+section('Elige tu momento',moments())+
 section('¿Cómo funciona un wax melt?','<p class="summary">Es una pieza de cera aromática sin mecha. Se calienta en el cuenco de un quemador para liberar el aroma.</p>'+link('guia','Guía de uso →','pill'));
}
const budgets=[['detalle','Hasta $30.000',0,30000],['especial','De $30.001 a $55.000',30001,55000],['duo','Más de $55.000',55001,Infinity]];
function quizFeature(){
 return '<section class="quiz-feature"><div><p class="eyebrow">Test de aromas · 4 preguntas</p><h2>Encuentra tu aroma</h2><p>Elige entre tres opciones en cada paso y descubre dos aromas para tu plan.</p>'+link('test','Hacer el test →','pill cta')+'</div><div class="quiz-pics" aria-hidden="true">'+visual(active[0])+visual(active[1])+'</div></section>';
}
function formatGuide(){
 const cards=[['melts','flores','Cera para quemador','Coloca una pieza en el cuenco de tu quemador para disfrutar de su aroma.'],['velas','paginas','Velas con mecha','Para quienes disfrutan tanto de la luz de la llama como del perfume.'],['sachets','rincon','Pastillas para colgar','Perfuman el armario en frío. Cuélgalas dejando espacio entre la cera y la ropa.']];
 return section('Tres formas de perfumar tu espacio','<div class="format-cards">'+cards.map(([type,id,title,copy])=>'<article>'+visual(byId(id))+'<h3>'+title+'</h3><p>'+copy+'</p>'+link('tienda/'+type,'Ver '+types[type].toLowerCase()+' →','back')+'</article>').join('')+'</div>');
}
const intentions={
 personal:['Para mí','Tu aroma','¿Qué plan te apetece?','¿Dónde pasarías un rato a solas?','¿Qué harías si tuvieras la tarde libre?'],
 regalo:['Para regalar','Para esa persona','¿Qué plan le regalarías?','¿Dónde se siente a gusto?','¿Qué le encanta hacer el fin de semana?'],
 ambiente:['Para una ocasión','Para tu espacio','¿Qué plan estás preparando?','¿Dónde quieres poner el quemador?','¿Qué momento quieres acompañar?']
};
const scenes=[
 ['Una tarde de lectura','Volver del gimnasio','Una cena con amigos'],
 ['Un rincón con libros','Un escritorio','Una sala con música'],
 ['Descansar sin mirar el reloj','Salir a caminar','Compartir una merienda']
];
const sceneIds=[
 ['cafe bosque luna','sprint lluvia titular','lavanda panela vinilo'],
 ['bosque cafe lavanda','lluvia nube titular','vinilo marea durazno'],
 ['luna nube flores','bosque sprint titular','panela cafe durazno']
];
const textures=[
 ['¿Qué luz te imaginas?','Sol de mañana','Luz entre los árboles','Luces bajas'],
 ['¿Qué sonido completa la escena?','Olas en la orilla','Lluvia en el jardín','Un disco de jazz'],
 ['¿Qué detalle pondrías cerca?','Sábanas recién lavadas','Un ramo de flores','Una taza de café'],
 ['¿Qué color tendría ese momento?','Azul claro','Lavanda','Ámbar']
];
const palettes=[
 ['lluvia sprint durazno','bosque titular flores','vinilo lavanda panela'],
 ['marea lluvia nube','flores luna bosque','vinilo lavanda cafe'],
 ['nube lluvia marea','flores luna durazno','cafe panela lavanda'],
 ['marea nube lluvia','luna flores durazno','lavanda panela vinilo']
];
const notes=[
 ['¿Qué aroma te gustaría encontrar al abrir la puerta?','Lima y menta','Lavanda y flores','Café y cacao'],
 ['¿Qué recuerdo te gustaría traer a casa?','Una cabaña de madera','Un día junto al mar','Fruta recién cortada'],
 ['¿Qué combinación te llama más?','Vetiver y pimienta','Lino y algodón','Ámbar y maderas'],
 ['¿Qué elegirías en un mercado?','Un manojo de hierbas','Duraznos maduros','Especias tostadas'],
 ['¿Qué perfume te gustaría que quedara en el aire?','Cítricos frescos','Flores suaves','Madera cálida'],
 ['¿Qué escena te atrae más?','Un parque de skate','Una noche bajo las estrellas','Una terraza frente al mar'],
 ['¿Qué detalle elegirías?','Una calavera de cera','Una caja de cedro','Un lazo rosa']
];
const noteIds=[
 ['sprint polar','lavanda luna','cafe panela'],
 ['bosque higo','marea titular','durazno ollie'],
 ['vinilo cuero','algodon nube','ambar-seda lavanda'],
 ['barberia te','durazno cereza','panela cafe'],
 ['ollie jazmin','azahar flores','higo lluvia'],
 ['ollie sprint','luna lavanda','olas marea'],
 ['craneos vinilo','bosque vinilo','cinta ciruela'],
 ['glaciar polar','lluvia te','cuero vinilo'],
 ['cereza ciruela','te lavanda','jazmin azahar'],
 ['titular algodon','polar glaciar','nube algodon'],
 ['duela bosque','ciruela craneos','flores azahar']
];
notes.push(['¿Qué paisaje elegirías?','Un glaciar','La ciudad bajo la lluvia','Un auto clásico en carretera'],['¿Qué llevarías a una tarde de descanso?','Cerezas','Una taza de té verde','Un ramo de jazmín'],['¿Qué detalle prefieres?','Una camiseta recién lavada','Una manzana helada','Lino al sol'],['¿Qué fondo elegirías para un estudio?','Roble y tabaco dulce','Ciruela y vainilla','Rosa y mora']);
let lastSet='';
function drawSet(){
 const pick=n=>Math.floor(Math.random()*n);
 let code=[pick(scenes.length),pick(textures.length),pick(notes.length).toString(16)].join('');
 if(code===lastSet)code=code.slice(0,2)+((parseInt(code[2],16)+1)%notes.length).toString(16);
 lastSet=code;
 return code;
}
function quizPage(parts){
 const [who,seed,...answers]=parts;
 const profile=Object.hasOwn(intentions,who)?intentions[who]:null;
 const code=/^[0-2][0-3][0-9a]$/.test(seed)?seed:drawSet();
 const [i,j,k]=code.split('').map(x=>parseInt(x,16));
 const prompts=[['¿Para quién es el aroma?',...Object.values(intentions).map(p=>p[0])],
  [profile?.[i+2],...scenes[i]],textures[j],notes[k]];
 const choices=[];
 for(const answer of answers.slice(0,3)){
  if(!/^[012]$/.test(answer))break;
  choices.push(Number(answer));
 }
 const base='test/'+who+'/'+code;
 const step=profile?choices.length+1:0;
 if(step===4){
  const selected=[sceneIds[i],palettes[j],noteIds[k]].map((row,n)=>row[choices[n]].split(' '));
  const score=p=>Number(selected[2][0]===p.id)*2+selected.reduce((total,ids,n)=>total+(ids.includes(p.id)?[3,2,6][n]:0),0);
  const ranked=products.filter(p=>p.type==='melts').sort((a,b)=>score(b)-score(a));
  const alternate=answers[3]==='otra';
  const p=ranked[alternate?1:0];
  const labels=choices.map((choice,n)=>prompts[n+1][choice+1]);
  const reason=selected[0].includes(p.id)?'También encaja con el plan que elegiste, «'+labels[0].toLowerCase()+'».':selected[1].includes(p.id)?'Tiene el carácter que sugiere tu elección de «'+labels[1].toLowerCase()+'».':'';
  const intro={personal:'Te gustó',regalo:'Para esa persona elegiste',ambiente:'Para este encuentro elegiste'}[who];
  const path=base+'/'+choices.join('/');
  return '<section class="match spread"><div class="unveil">'+visual(p)+'<i></i></div><div><b class="eyebrow">'+(alternate?'Otra opción':profile[1])+'</b><h1>'+p.name+'</h1><strong>'+p.notes+'</strong><p>'+intro+' «'+labels[2].toLowerCase()+'». '+p.description+' '+reason+'</p><p>'+p.size+' · '+money(p.price)+'</p><div class="controls">'+link(productLink(p),'Ver el producto →','pill cta')+link(path+(alternate?'':'/otra'),alternate?'Ver la primera opción':'Probar otra opción','pill')+'</div>'+link(base+'/'+choices.slice(0,2).join('/'),'Cambiar respuesta','back')+' · '+link('test','Repetir el test','back')+'</div></section>';
 }
 const [question,...options]=prompts[step];
 const paths=options.map((_,n)=>step?[base,...choices,n].join('/'):'test/'+Object.keys(intentions)[n]+'/'+code);
 const back=step>1?[base,...choices.slice(0,-1)].join('/'):'test';
 const photo=step===0?'vinilo':[sceneIds[i],palettes[j],noteIds[k]][step-1][choices.at(-1)??0].split(' ')[0];
 return '<section class="scent-test"><div class="scent-copy"><div class="test-meta"><b>'+(profile?profile[0]:'Test de aromas')+'</b><span>'+(step+1)+' de 4</span></div><div class="meter" style="--step:'+step+'"><i></i></div><h1>'+question+'</h1><div class="answers">'+options.map((label,n)=>link(paths[n],label+'<span aria-hidden="true">↗</span>')).join('')+'</div>'+(step?link(back,'← Volver','back'):'')+'</div><div class="scent-art" aria-hidden="true">'+visual(byId(photo))+'</div></section>';
}
const occasions={
 cumpleanos:['Cumpleaños','Una vela para pedir un deseo y notas dulces para seguir celebrando.',['duo-fiesta','deseo','pack-pop','pack-patio','panela','durazno','marea']],
 casa:['Casa nueva','Para estrenar un rincón de lectura o darle a la casa un aroma propio.',['duo-lectura','rincon','pack-blanco','pack-isla','nube','paginas','bosque']],
 gracias:['Dar las gracias','Un detalle para quien siempre encuentra tiempo para ti.',['flores','cafe','pack-sobremesa','pack-medianoche','luna','duo-pausa','pausa']],
 descanso:['Un día libre','Para quien se merece una tarde sin horarios.',['pack-activo','duo-pausa','pack-eclipse','pack-tinta','vinilo','lavanda','titular','lluvia']]
};
function giftLinks(){
 return '<div class="gift-nav">'+budgets.map(([id,label])=>link('regalos/'+id,label+' ↗')).join('')+'</div>';
}
function gifts(id){
 const budget=budgets.find(row=>row[0]===id);
 const occasion=Object.hasOwn(occasions,id)?occasions[id]:null;
 const edit=Object.hasOwn(edits,id)?edits[id]:null;
 if(budget||occasion||edit||id==='packs'){
  const title=budget?.[1]||occasion?.[0]||edit?.name||'Packs para regalar';
  const items=budget?products.filter(p=>p.price>=budget[2]&&p.price<=budget[3]):
   id==='packs'?products.filter(p=>p.parts):(occasion?.[2]||edit.ids).map(byId);
  return '<div class="gifts gift-results">'+link('regalos','← Guía de regalos','back')+
   section(title,'<p>'+ (occasion?.[1]||edit?.copy||'Elige según sus gustos y el momento que quieres compartir.')+'</p>'+browse(items))+
   section('Otro presupuesto',giftLinks())+giftTest()+'</div>';
 }
 const cards=Object.entries(occasions).map(([key,[name,copy,ids]])=>
  link('regalos/'+key,visual(byId(ids[1]))+'<h3>'+name+' ↗</h3><p>'+copy+'</p>','gift-card')).join('');
 const pack=byId('pack-activo');
 return '<div class="gifts"><section class="gift-cover"><div><b class="eyebrow">Guía de regalos</b><h1>Un aroma que diga <em>«pensé en ti».</em></h1><p>Piensa en su disco favorito, en cómo toma el café o en ese libro que siempre lleva consigo.</p>'+
 link('test/regalo','Encontrar su aroma →','pill cta')+' '+link('regalos/packs','Ver packs','pill')+
 '</div><img src="regalos.png" alt="Caja de regalo con tres barras Vela Calma y cinta de cobre"></section>'+
 '<section class="gift-budget"><h2>¿Cuánto quieres gastar?</h2>'+giftLinks()+'</section>'+
 section('¿Qué celebramos?','<div class="gift-cards">'+cards+'</div>')+
 '<section class="gift-spot">'+visual(pack)+'<div><b class="eyebrow">Pack Activo · 18 piezas</b><h2>Para quien cambia de plan a diario.</h2><p>Seis piezas de cada aroma. Lima Helada para después de entrenar, Lluvia Urbana para el escritorio y Bosque para descansar.</p><strong>'+money(pack.price)+'</strong><div class="controls"><button class="pill cta" data-add="pack-activo">Añadir a la bolsa +</button>'+link('producto/pack-activo','Ver el pack →','back')+'</div></div></section>'+
 section('Dos selecciones para inspirarte',stories().replaceAll('#/edicion/','#/regalos/'))+
 giftTest()+section('Antes de elegir','<details><summary>¿Necesita un quemador?</summary><p>Los wax melts se usan con un quemador de cera. Si buscas algo que pueda usar al abrirlo, elige una vela con mecha o una pastilla para colgar.</p>'+link('tienda/velas','Ver velas →','back')+'</details><details><summary>¿Qué incluye cada pack?</summary><p>Cada trío reúne tres barras de seis piezas. Los dúos combinan una vela con otro producto. En cada ficha encontrarás el contenido exacto.</p>'+link('regalos/packs','Explorar packs →','back')+'</details>')+'</div>';
}
function giftTest(){
 return '<section class="gift-test"><div><h2>¿Dudas entre varios aromas?</h2><p>Cuéntanos qué le gusta y descubre dos opciones para regalar.</p></div>'+link('test/regalo','Responder 3 preguntas →','pill cta')+'</section>';
}
const edits={
 el:{name:'Para él',alt:'Un joven escucha música junto a su tabla de skate y un hombre lee en su biblioteca. Ambos disfrutan de su calentador de cera.',title:'Entre discos y madera',copy:'Del primer café a la última canción. Una selección de cítricos, raíces y maderas para darle carácter a tu espacio.',ids:melts.slice(0,15).map(p=>p.id)},
 ella:{name:'Para ella',alt:'Una joven dibuja con música y una mujer disfruta de un café con un libro. Cada una tiene su propio calentador de cera.',title:'Luz de tarde',copy:'Lavanda y violeta, fruta madura y flores recién cortadas. Para leer, compartir una sobremesa o bajar las luces.',ids:melts.slice(15).map(p=>p.id)}
};
const scentGroups={frescos:['Frescos y cítricos'],madera:['Maderas y especias'],florales:['Florales y herbales'],dulces:['Dulces y frutales']};
for(const p of melts)scentGroups[p.family].push(p.id);
function stories(){
 return '<div class="stories">'+Object.entries(edits).map(([key,item])=>
  link('edicion/'+key,'<span>'+item.name+' ↗</span><small>'+item.title+'</small>','story '+key)).join('')+'</div>';
}
function scentLinks(){
 return '<div class="chips">'+Object.entries(scentGroups).map(([key,[title]])=>link('aromas/'+key,title,'chip')).join('')+'</div>';
}
function discovery(){
 return '<div class="discover">'+[['tienda','Todo'],['edicion/el','Para él'],['edicion/ella','Para ella'],['aromas','Por aroma'],['ocasiones','Por momento'],['regalos','Regalos']].map(([path,name])=>link(path,name)).join('')+'</div>';
}
function browse(items){
 return '<div class="browse"><div class="toolbar"><input type="search" placeholder="Buscar por nombre o nota" aria-label="Buscar en esta colección"><select aria-label="Ordenar productos"><option value="default">Destacados</option><option value="low">Menor precio</option><option value="high">Mayor precio</option></select><button class="pill" aria-pressed="false">Vista compacta</button></div><p role="status">'+items.length+' productos</p><div class="results" data-items="'+items.map(p=>p.id).join(',')+'">'+grid(items)+'</div></div>';
}
function updateBrowse(event){
 const box=event.target.closest('.browse');
 if(!box)return;
 const results=box.querySelector('.results');
 const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const query=normalize(box.querySelector('input').value.trim());
 const order=box.querySelector('select').value;
 const matches=results.dataset.items.split(',').map(byId).filter(p=>normalize([p.name,p.notes,types[p.type]].join(' ')).includes(query));
 if(order!=='default')matches.sort((a,b)=>order==='low'?a.price-b.price:b.price-a.price);
 box.querySelector('[role=status]').textContent=matches.length===1?'1 producto':matches.length+' productos';
 results.innerHTML=matches.length?grid(matches):'<p>Prueba otro aroma o borra la búsqueda para volver a ver la colección.</p>';
}
main.addEventListener('input',updateBrowse);
main.addEventListener('click',event=>{
 const button=event.target.closest('.toolbar button');
 if(button)button.setAttribute('aria-pressed',button.closest('.browse').classList.toggle('compact'));
});
const campaigns={
 el:{
  title:'Pon un disco.<br><em>Baja la luz.</em>',
  intro:'Vetiver, pimienta rosa y cedro. Vinilo acompaña ese álbum que siempre escuchas completo.',
  heading:'Tu día en tres pistas',
  picks:[['vinilo','Sesión de noche','Un fondo terroso con un golpe de pimienta para cuando empieza el lado B.'],['sprint','Después del gym','Lima y menta para abrir las ventanas y dejar la mochila en la entrada.'],['cafe','Primer café','Café tostado y cacao para acompañar la primera página del día.']],
  pack:'pack-activo',pitch:'De la pista al sofá.',copy:'Tres barras de seis piezas. Lima Helada al volver de correr, Lluvia Urbana para leer y Bosque al apagar la pantalla.'
 },
 ella:{
  title:'Una tarde<br><em>para ti.</em>',
  intro:'La luz entra por la ventana y el libro se queda abierto. Luna perfuma la tarde con lavanda, pera y violeta.',
  heading:'¿A qué huele tu tarde?',
  picks:[['luna','Una pausa','Lavanda, pera y violeta para ese rato en silencio.'],['flores','Flores frescas','Rosa, mora y madera seca para llevar el aroma de un ramo a tu rincón favorito.'],['durazno','Algo dulce','Durazno y mandarina para alargar la sobremesa con amigas.']],
  pack:'duo-pausa',pitch:'Un domingo sin reloj.',copy:'Una vela de salvia y té verde para leer. Rosa Negra con mora y madera seca para el quemador. Dos aromas para alternar a tu ritmo.'
 }
};
function editionPick(key,index){
 const [id,,copy]=campaigns[key].picks[index];
 const p=byId(id);
 return '<div class="record">'+visual(p)+'</div><div class="listen"><small>'+p.notes+'</small><h3>'+p.name+'</h3><p>'+copy+'</p><div class="controls">'+link(productLink(p),'Ver producto →','back')+'<button class="pill" data-add="'+id+'">Añadir · '+money(p.price)+'</button></div></div>';
}
function edition(key){
 const item=edits[key],campaign=campaigns[key],other=key==='el'?'ella':'el';
 const pack=byId(campaign.pack),lead=byId(campaign.picks[0][0]);
 const choices=campaign.picks.map(([,name],index)=>'<button data-choice="'+index+'" aria-pressed="'+(index===0)+'">'+name+'</button>').join('');
 return '<div class="edition edition-'+key+'" data-edition="'+key+'">'+
 '<section class="ed-cover"><div class="ed-copy"><b class="eyebrow">Vela Calma / '+item.name+'</b><h1>'+campaign.title+'</h1><p>'+campaign.intro+'</p><div class="controls">'+link(productLink(lead),'Descubrir '+lead.name+' ↗','pill cta')+'<button class="ed-jump">Ver colección ↓</button></div></div><div class="story '+key+'" role="img" aria-label="'+item.alt+'"></div></section>'+
 '<section class="ed-player"><div><h2>'+campaign.heading+'</h2><div class="ed-buttons">'+choices+'</div></div><div class="ed-selection" aria-live="polite">'+editionPick(key,0)+'</div></section>'+
 '<section class="ed-shop" tabindex="-1"><div class="head"><h2>'+item.name+'</h2>'+link('edicion/'+other,'Explorar '+edits[other].name.toLowerCase()+' ↗')+'</div>'+browse(item.ids.map(byId))+'</section>'+
 '<section class="ed-pack">'+visual(pack)+'<div><b class="eyebrow">Para regalar · '+pack.name+'</b><h2>'+campaign.pitch+'</h2><p>'+campaign.copy+'</p>'+link(productLink(pack),'Ver el pack · '+money(pack.price),'pill cta')+'</div></section>'+
 '<div class="ed-end">'+link('test/regalo','¿Es un regalo? Encuentra su aroma →','back')+link('tienda/melts','Explorar todos los wax melts ↗','back')+'</div></div>';
}
main.addEventListener('click',event=>{
 const editionRoot=event.target.closest('.edition');
 if(!editionRoot)return;
 if(event.target.closest('.ed-jump')){
  const shop=editionRoot.querySelector('.ed-shop');
  shop.focus({preventScroll:true});
  shop.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 const button=event.target.closest('[data-choice]');
 if(!button)return;
 editionRoot.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',el===button));
 editionRoot.querySelector('.ed-selection').innerHTML=editionPick(editionRoot.dataset.edition,Number(button.dataset.choice));
});
function aromas(key){
 if(Object.hasOwn(scentGroups,key)){
  const [title,...ids]=scentGroups[key];
  return discovery()+section(title,scentLinks()+browse(ids.map(byId)),link('aromas','Ver familias'));
 }
 return discovery()+section('Encuentra tu aroma','<div class="families">'+Object.entries(scentGroups).map(([id,[name,first,...rest]])=>link('aromas/'+id,visual(byId(first))+'<strong>'+name+' ↗</strong><small>'+(rest.length+1)+' wax melts</small>')).join('')+'</div>')+quizFeature();
}
const catalogStates=new Map();
let catalog;
const candleChapters=[
 ['Contracultura','De la calle a la noche','Calaveras, skate y una luz violeta para acompañar el último disco.',['hueso','rampa','orbita']],
 ['Biblioteca','Una página más','Cedro, nogal y tabaco rubio. Tres formas de llevar el olor de la madera al rincón de lectura.',['paginas','nogal','ambar']],
 ['Naturaleza','Ventanas abiertas','De un jardín de jazmín al aire salino de la costa, con una parada para el té.',['margarita','bahia','pausa']],
 ['Celebraciones','Después del brindis','Lazos, confeti y café para quienes siempre alargan la sobremesa.',['seda','deseo','espresso']]
];
const candlePlans=[
 ['Una cena','ambar','El roble aporta un fondo seco y la hoja de tabaco deja un matiz de miel. Una combinación cálida para la sobremesa.'],
 ['Tiempo para leer','paginas','Cedro y vainilla recuerdan a una estantería de madera y una bebida caliente. Para ese capítulo que se convierte en tres.'],
 ['Un regalo','seda','El lazo de cera ya forma parte del regalo. La frambuesa le da un punto ácido al aroma de rosa.'],
 ['Una pausa','pausa','La salvia tiene un toque especiado y el té verde deja una nota ligera. Para disfrutar de un rato en silencio.']
];
let currentChapter=0;
let currentPlan=0;
function candlePanel(kind){
 const isTheme=kind==='theme';
 const options=isTheme?candleChapters:candlePlans;
 const index=isTheme?currentChapter:currentPlan;
 const [,title,copy,ids]=options[index];
 if(isTheme)return '<div class="chapter-copy"><h3>'+title+'</h3><p>'+copy+'</p></div>'+grid(ids.map(byId));
 const p=byId(title);
 return '<div class="candle-pick">'+visual(p)+'<div><small>'+p.notes+'</small><h3>'+p.name+'</h3><p>'+copy+'</p><div class="controls"><button class="pill cta" data-add="'+p.id+'">Añadir · '+money(p.price)+'</button>'+link(productLink(p),'Ver la vela ↗','back')+'</div></div></div>';
}
function candleButtons(kind,options,selected){
 return '<div class="wick-tabs">'+options.map(([name],i)=>'<button data-wick="'+kind+'" data-index="'+i+'" aria-pressed="'+(selected===i)+'">'+name+'</button>').join('')+'</div>';
}
function candles(){
 return '<div class="nocturne"><section class="night-cover"><img src="noche.png" alt="Velas encendidas de vidrio ámbar, calavera y flor sobre madera"><div><b class="eyebrow">Vela Calma · Velas de soya</b><h1>La noche<br><em>tiene aroma.</em></h1><p>Doce velas para cambiar la luz y el aroma de tu espacio.</p><button class="pill cta" data-go="chapters">Explorar por temática ↓</button> <button class="night-link" data-go="catalogue">Ver las 12 velas</button></div></section>'+
 '<section class="chapters" tabindex="-1"><h2>Colecciones</h2>'+candleButtons('theme',candleChapters,currentChapter)+'<div data-content="theme" aria-live="polite">'+candlePanel('theme')+'</div></section>'+
 '<section class="night-finder"><div><b class="eyebrow">Recomendaciones</b><h2>¿Qué plan tienes?</h2>'+candleButtons('plan',candlePlans,currentPlan)+'</div><div data-content="plan" aria-live="polite">'+candlePanel('plan')+'</div></section>'+
 shop('velas')+'<div class="night-end">'+link('guia','Cómo cuidar tus velas →','back')+link('regalos/packs','Descubrir packs de regalo →','back')+'</div></div>';
}
main.addEventListener('click',event=>{
 const jump=event.target.closest('[data-go]');
 if(jump){
  const target=main.querySelector('.'+jump.dataset.go);
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 const button=event.target.closest('[data-wick]');
 if(!button)return;
 const kind=button.dataset.wick;
 if(kind==='theme')currentChapter=Number(button.dataset.index);
 else currentPlan=Number(button.dataset.index);
 button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
 main.querySelector('[data-content="'+kind+'"]').innerHTML=candlePanel(kind);
});
function shop(category){
 if(!catalogStates.has(category))catalogStates.set(category,{category,query:'',order:'featured',filters:new Set(),compact:false,top:0});
 catalog=catalogStates.get(category);
 const tabs=[['','Todo'],['melts',types.melts],['velas',types.velas],['sachets',types.sachets],['sets',types.sets]];
 const nav=tabs.map(([key,name])=>link('tienda'+(key?'/'+key:''),name,'cat-tab '+(key===category?'current':''))).join('');
 const heading=category==='sets'?'<h2>Todos los packs</h2>':category==='melts'?'<h2>Todos los wax melts</h2>':category==='velas'?'<h2>Todas las velas</h2>':'<h1>'+(types[category]||'Catálogo')+'</h1>'+link('test','Encuentra tu aroma ↗','back');
 return '<section class="catalogue"><div class="cat-title">'+heading+'</div><div class="cat-delivery">Envío estándar de muestra · $10.000 o gratis desde $100.000 <a href="#/bolsa">Ver bolsa →</a></div><div class="cat-tabs">'+nav+'</div>'+
 '<div class="cat-tools"><button data-panel aria-expanded="true">Filtros</button><input type="search" placeholder="Buscar por aroma o producto" aria-label="Buscar en el catálogo"><select aria-label="Ordenar"><option value="featured">Destacados</option><option value="low">Menor precio</option><option value="high">Mayor precio</option><option value="name">Nombre A–Z</option></select><button data-density aria-pressed="false">Vista compacta</button></div>'+
 '<div class="cat-layout"><aside class="cat-side"></aside><div class="cat-list"><div class="cat-status"><span role="status"></span><button data-clear>Restablecer</button></div><div class="cat-grid"></div></div></div><dialog class="peek"></dialog></section>';
}
function catalogGroups(){
 const groups={
  Estilo:Object.entries(styles).map(([id,[label]])=>[id,label,p=>p.style===id||p.parts?.some(item=>item.style===id)]),
  Colección:Object.entries(edits).map(([key,item])=>[key,item.name,p=>item.ids.includes(p.id)||p.parts?.some(part=>item.ids.includes(part.id))]),
  Aroma:Object.values(scentGroups).map(([name,...ids])=>[ids[0],name,p=>ids.includes(p.id)||p.parts?.some(item=>ids.includes(item.id))]),
  Precio:budgets.map(([key,label,min,max])=>[key,label,p=>p.price>=min&&p.price<=max]),
  Momento:Object.entries(moods).map(([key,[name]])=>[key,name,p=>p.mood===key])
 };
 return Object.entries(groups).map(([title,rows])=>[title,rows.map(([id,label,test])=>({id:title+id,label,test}))]);
}
function catalogItems(){
 const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const query=normalize(catalog.query.trim());
 const groups=catalogGroups().map(([,rows])=>rows.filter(row=>catalog.filters.has(row.id)));
 const items=products.filter(p=>(!catalog.category||p.type===catalog.category)&&
  normalize([p.name,p.notes,p.parts?.map(item=>item.notes).join(' '),p.code,types[p.type],p.description,styles[p.style]?.[0]].join(' ')).includes(query)&&
  groups.every(group=>!group.length||group.some(row=>row.test(p))));
 if(catalog.order==='featured'&&(!catalog.category||catalog.category==='melts'))items.sort((a,b)=>sold(b)-sold(a));
 if(catalog.order==='name')items.sort((a,b)=>a.name.localeCompare(b.name,'es'));
 if(['low','high'].includes(catalog.order))items.sort((a,b)=>catalog.order==='low'?a.price-b.price:b.price-a.price);
 return items;
}
function catalogCard(p){
 const saved=favorites.includes(p.id);
 return '<article class="cat-item"><div class="cat-photo">'+link(productLink(p),visual(p),'pict')+
 '<button class="heart" data-save="'+p.id+'" aria-label="Guardar '+p.name+'" aria-pressed="'+saved+'">'+(saved?'♥':'♡')+'</button>'+
 '<button class="preview" data-preview="'+p.id+'">Vista rápida</button></div><div class="cat-info"><small>'+types[p.type]+' · '+p.size+'</small><h3>'+link(productLink(p),p.name)+'</h3><p>'+p.notes+'</p><strong>'+money(p.price)+'</strong></div>'+
 (p.saving?'<small class="box-save">Ahorras '+money(p.saving)+' frente a la compra individual</small>':'')+'<div class="cat-actions"><span data-quantity="'+p.id+'">'+(bag[p.id]?bag[p.id]+' en bolsa':'')+'</span><button data-add="'+p.id+'" aria-label="Añadir '+p.name+' a la bolsa">Añadir +</button>'+'</div></article>';
}
function refreshCatalog(){
 const items=catalogItems();
 $('.cat-status span').textContent=items.length+(items.length===1?' producto':' productos');
 $('[data-panel]').textContent='Filtros'+(catalog.filters.size?' ('+catalog.filters.size+')':'');
 $('.cat-grid').innerHTML=items.map(catalogCard).join('')||'<p>Sin coincidencias. Prueba otra nota o restablece los filtros.</p>';
}
function setupCatalog(){
 const root=$('.catalogue');
 const base=products.filter(p=>!catalog.category||catalog.category===p.type);
 const panel=root.querySelector('[data-panel]');
 function togglePanel(open){
  root.classList.toggle('closed',!open);
  panel.setAttribute('aria-expanded',open);
 }
 togglePanel(!window.matchMedia('(max-width:760px)').matches);
 panel.onclick=()=>togglePanel(root.classList.contains('closed'));
 const search=root.querySelector('input');
 const sort=root.querySelector('select');
 const density=root.querySelector('[data-density]');
 function sync(){
  search.value=catalog.query;
  sort.value=catalog.order;
  root.classList.toggle('dense',catalog.compact);
  density.setAttribute('aria-pressed',catalog.compact);
  root.querySelectorAll('[data-filter]').forEach(el=>el.checked=catalog.filters.has(el.dataset.filter));
  refreshCatalog();
 }
 $('.cat-side').innerHTML=catalogGroups().map(([title,rows])=>{
  const labels=rows.filter(row=>base.some(row.test)).map(row=>'<label><input type="checkbox" data-filter="'+row.id+'">'+row.label+'</label>').join('');
  return labels?'<details open><summary>'+title+'</summary>'+labels+'</details>':'';
 }).join('')+link('ocasiones','Ver todos los momentos →','back');
 search.oninput=()=>{catalog.query=search.value;refreshCatalog()};
 sort.onchange=()=>{catalog.order=sort.value;refreshCatalog()};
 density.onclick=()=>{catalog.compact=!catalog.compact;sync()};
 $('.cat-side').onchange=e=>{
  const id=e.target.dataset.filter;
  if(e.target.checked)catalog.filters.add(id);else catalog.filters.delete(id);
  refreshCatalog();
 };
 root.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const {save,preview,clear,close}=button.dataset;
  if(clear!==undefined){catalog.filters.clear();catalog.query='';catalog.order='featured';sync()}
  if(save){
   favorites=favorites.includes(save)?favorites.filter(id=>id!==save):[...favorites,save];
   write('vc-favs',favorites);counters();
   button.setAttribute('aria-pressed',favorites.includes(save));
   button.textContent=favorites.includes(save)?'♥':'♡';
  }
  const dialog=root.querySelector('dialog');
  if(preview){
   const p=byId(preview);
   dialog.innerHTML='<button data-close aria-label="Cerrar">×</button>'+visual(p)+'<h2>'+p.name+'</h2><strong>'+p.notes+'</strong><p>'+p.description+'</p><p>'+p.size+' · '+money(p.price)+'</p><button class="pill cta" data-add="'+p.id+'">Añadir a la bolsa</button> '+link(productLink(p),'Ver ficha →','back');
   dialog.showModal();
  }
  if(close!==undefined||button.dataset.add&&dialog.open)dialog.close();
 };
 sync();
}
const accords={
 sprint:['Ácida y luminosa, como el primer corte de la fruta.','Una sensación fresca que prolonga la salida cítrica.'],
 base:['Herbal, limpio y algo penetrante.','Un matiz mineral que recuerda al aire de la costa.'],
 cierre:['Un fondo cálido, suave y resinoso.','Madera cremosa con un toque seco.'],
 flores:['Floral y ligera, con un punto de fruta.','Un aroma redondo que recuerda a un ramo recién cortado.'],
 paginas:['Madera seca que evoca una estantería de libros.','Un toque dulce que suaviza el cedro.'],
 rincon:['Una nota herbal con matices florales.','La sensación de una camisa recién planchada.'],
 pausa:['Verde y ligeramente especiada.','Un final ligero, como una infusión recién hecha.'],
 deseo:['Dulce y cálida, como una torta de cumpleaños.','Un matiz cremoso que recuerda a la cobertura.'],
 marea:['Jugo y cáscara con un toque dulce.','Un aire salino que equilibra la fruta.'],
 luna:['Flores aromáticas con un fondo herbal.','Suave y ligeramente dulce, como una taza de infusión.'],
 cafe:['Granos recién molidos con un toque amargo.','Azúcar dorada para equilibrar el tostado.'],
 durazno:['Pulpa madura de dulzor suave.','Una nota jugosa y ligeramente ácida.'],
 bosque:['Una madera seca y envolvente.','El frescor resinoso de las agujas de pino.'],
 nube:['Un acorde limpio de tela recién lavada.','Un fondo suave y empolvado.'],
 estrella:['Especiada, cálida y ligeramente picante.','Dulzor cremoso que redondea la canela.'],
 vinilo:['Raíces y tierra húmeda con un matiz ahumado.','Un destello especiado con un punto frutal.'],
 pulso:['Cítrica, con el amargor sutil de la cáscara.','Un toque de bosque con notas resinosas.']
};
function gallery(p){
 const slides=[['Presentación',visual(p)]];
 if(p.parts){
  for(const part of p.parts)slides.push([part.name,visual(part)]);
 }else{
  const index=Object.keys(accords).indexOf(p.id);
  const position=(index%4)*100/3+'% '+Math.floor(index/4)*100/3+'%';
  slides.push(['Detalle','<div class="macro">'+visual(p)+'</div>']);
  if(p.code)slides.push(['Room ID','<div class="room-id"><small>VELA CALMA / '+p.code+'</small><b>'+p.name+'</b><em>'+p.tag+'</em></div>']);else if(p.sheet)slides.push(['Ambiente','<div class="story '+(p.mood==='musica'||p.mood==='activo'?'el':'ella')+'"></div>']);
  else slides.push(['Inspiración','<div class="visual" role="img" aria-label="'+p.notes+'" style="background-image:url(notas.png);background-size:400% 400%;--pos:'+position+'"></div>']);
 }
 return '<div class="gallery"><div class="frame">'+slides[0][1]+'</div><div class="thumbnails">'+slides.map(([name,img],i)=>'<button data-slide="'+i+'" aria-pressed="'+(i===0)+'"><span>'+img+'</span>'+name+'</button>').join('')+'</div></div>';
}
main.addEventListener('click',event=>{
 const thumb=event.target.closest('[data-slide]');
 if(!thumb)return;
 const root=thumb.closest('.gallery');
 root.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===thumb));
 root.querySelector('.frame').innerHTML=thumb.firstElementChild.innerHTML;
});
function detail(p){
 const saved=favorites.includes(p.id);
 const parts=p.parts||[p];
 const notes=parts.map(item=>'<article>'+(p.parts?link(productLink(item),item.name+' ↗','note-title'):'')+
 item.notes.split(' · ').map((name,i)=>'<div><h3>'+name+'</h3><p>'+(item.accord||accords[item.id])[i]+'</p></div>').join('')+'</article>').join('');
 const family=Object.values(scentGroups).find(group=>group.includes(p.id))||[];
 const rank=x=>Number(Boolean(p.style)&&p.style===x.style)*10+Number(p.type==='melts'&&x.type==='velas'&&p.mood===x.mood)*4+Number(family.includes(x.id))*3+Number(x.mood===p.mood)*2+Number(x.type===p.type);
 const suggestions=products.filter(x=>x!==p&&!parts.includes(x)).sort((a,b)=>rank(b)-rank(a)).slice(0,3);
 const usage={melts:'Coloca una pieza en el cuenco de un quemador para wax melts. El quemador se adquiere por separado.',velas:'Coloca la vela en una superficie resistente al calor y apágala antes de salir de la habitación.',sachets:'Cuelga la pastilla en el armario, separada de la ropa y lejos del calor.'};
 const instructions=[...new Set(parts.map(item=>usage[item.type]))].map(text=>'<p>'+text+'</p>').join('');
 return '<div class="pd">'+link('tienda/'+p.type,'← '+types[p.type],'crumb')+
 '<section class="pd-main">'+gallery(p)+'<div class="pd-copy"><b class="eyebrow">'+(p.code?p.code+' · ':'')+types[p.type]+' / '+p.size+'</b><h1>'+p.name+'</h1><strong>'+p.notes+'</strong><p>'+p.description+'</p><div class="pd-price">'+money(p.price)+' COP</div>'+(p.saving?'<p class="box-save">Por separado '+money(p.price+p.saving)+' · Ahorras '+money(p.saving)+'</p>':'')+
 '<div class="controls"><button class="pill cta" data-add="'+p.id+'">Añadir a la bolsa +</button><button class="pill" data-fav="'+p.id+'" aria-pressed="'+saved+'">'+(saved?'♥ Guardado':'♡ Guardar')+'</button></div>'+
 '<details><summary>Cómo usarlo</summary>'+instructions+link('guia','Ver guía completa →','back')+'</details>'+link('ocasion/'+p.mood,moods[p.mood][0]+' ↗','pd-mood')+'</div></section>'+
 '<section class="pd-notes"><h2>'+(p.parts?'Dentro del pack':'A qué huele')+'</h2>'+notes+'</section>'+
 section('Más para descubrir',grid(suggestions),link('test','Encuentra tu aroma →'))+'</div>';
}
function bagFeedback(add){
 const toast=$('#toast');
 clearTimeout(timer);
 if(add){
  const p=byId(add);
  toast.innerHTML=visual(p)+'<div><strong>'+p.name+'</strong><small>En tu bolsa · '+bag[add]+' × '+money(p.price)+'</small></div>'+link('bolsa','Ver bolsa →');
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   toast.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'ease-out'});
   $('#units').animate([{scale:1},{scale:1.55},{scale:1}],400);
  }
 }else toast.textContent='Bolsa actualizada';
 toast.classList.add('visible');
 timer=setTimeout(()=>{toast.classList.remove('visible');toast.replaceChildren()},3400);
}
let customer,receipt;
const fields={name:'Nombre',email:'Correo electrónico',city:'Ciudad',address:'Dirección'};
function safe(value){
 return String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function orderInfo(){
 const rows=products.filter(p=>bag[p.id]);
 const subtotal=rows.reduce((sum,p)=>sum+p.price*bag[p.id],0);
 const fast=customer?.shipping==='express';
 const shipping=fast?19000:subtotal>=100000?0:10000;
 return {rows,subtotal,fast,shipping,total:subtotal+shipping};
}
function orderRows(rows,edit){
 return rows.map(p=>'<article class="basket-row">'+link(productLink(p),visual(p))+
 '<div>'+link(productLink(p),p.name,'basket-name')+'<small>'+p.notes+' · '+p.size+'</small><small>'+bag[p.id]+' × '+money(p.price)+'</small>'+
 (edit?'<div class="basket-edit"><div><button data-minus="'+p.id+'" aria-label="Restar '+p.name+'">−</button>'+bag[p.id]+'<button data-add="'+p.id+'" aria-label="Sumar '+p.name+'">+</button></div><button data-later="'+p.id+'">Guardar para después</button><button data-remove="'+p.id+'">Quitar</button></div>':'')+
 '</div><strong>'+money(p.price*bag[p.id])+'</strong></article>').join('');
}
function bill(action){
 const o=orderInfo();
 return '<aside class="bill"><h3>Resumen</h3><p>Productos <span>'+money(o.subtotal)+'</span></p><p>Envío '+(o.fast?'rápido':'estándar')+'<span>'+(o.shipping?money(o.shipping):'Gratis')+'</span></p><p class="grand">Total <strong>'+money(o.total)+' COP</strong></p>'+action+'<small>Simulación · Precios y envíos de muestra</small></aside>';
}
function bagPage(){
 const {rows,subtotal}=orderInfo();
 const score=p=>Number(favorites.includes(p.id))*4+Number(rows.some(x=>x.mood===p.mood))*2+Number(p.type==='melts');
 const picks=products.filter(p=>!bag[p.id]&&!rows.some(x=>x.parts?.includes(p))).sort((a,b)=>score(b)-score(a)).slice(0,3);
 const message=subtotal<100000?'Te faltan '+money(100000-subtotal)+' para envío estándar gratis.':'Envío estándar gratis disponible.';
 const shipping='<div class="shipping">'+message+'<progress max="100000" value="'+Math.min(subtotal,100000)+'"></progress></div>';
 const content=rows.length?'<div class="checkout"><div>'+shipping+orderRows(rows,true)+link('tienda','← Seguir comprando','back')+'</div>'+bill(link('compra/entrega','Finalizar compra →','pill cta'))+'</div>':'<p>Tu bolsa está vacía.</p>'+link('tienda/melts','Explorar wax melts →','pill cta');
 return section('Tu bolsa',content,link('favoritos','Mis favoritos →'))+(picks.length?section(rows.length?'Para completar tu selección':'Ideas para empezar',grid(picks)):'');
}
main.addEventListener('input',event=>{
 const el=event.target;
 if(el.closest('form.checkout')&&el.name)customer={...customer,[el.name]:el.value,validated:false};
});
function checkout(step){
 if(step==='listo'&&receipt)return section('Simulación completada','<div class="receipt"><span>✓</span><p>No se realizó ningún cobro ni se envió un pedido.</p>'+receipt+link('tienda','Volver al catálogo →','pill cta')+'</div>');
 const {rows,fast}=orderInfo();
 if(!rows.length)return bagPage();
 const review=step==='revision'&&customer?.validated&&Object.keys(fields).every(key=>customer[key]?.trim());
 const progress='<div class="steps">'+link('bolsa','Bolsa')+' → '+link('compra/entrega','Entrega')+' → Revisión</div>';
 const inputs=Object.entries(fields).map(([key,label])=>'<label>'+label+'<input required maxlength="120" name="'+key+'" type="'+(key==='email'?'email':'text')+'" value="'+safe(customer?.[key])+'"></label>').join('');
 const form='<h3>Compra como invitado</h3><p>Usa datos ficticios para probar el proceso.</p><div class="shipping-fields">'+inputs+'</div><label>Entrega<select name="shipping"><option value="normal">Estándar · 3 a 5 días hábiles</option><option value="express" '+(fast?'selected':'')+'>Rápida · 1 a 2 días hábiles</option></select></label><label>Pago simulado<select name="payment"><option>Tarjeta de prueba</option><option '+(customer?.payment==='PSE de prueba'?'selected':'')+'>PSE de prueba</option></select></label>';
 const summary=review?'<h3>Entrega y pago</h3><p>'+Object.keys(fields).map(key=>safe(customer[key])).join(' · ')+'</p><p>'+safe(customer.payment)+'</p>'+link('compra/entrega','Editar datos','back')+orderRows(rows,false)+link('bolsa','Editar bolsa','back'):'';
 const action='<button type="submit" class="pill cta">'+(review?'Confirmar simulación':'Revisar pedido →')+'</button>';
 return section(review?'Revisa tu pedido':'Entrega y pago',progress+'<form autocomplete="off" class="checkout" data-step="'+(review?'review':'delivery')+'"><div>'+(review?summary:form)+'</div>'+bill(action)+'</form>');
}
main.addEventListener('change',event=>{
 if(event.target.name!=='shipping')return;
 customer={...customer,shipping:event.target.value};
 const summary=main.querySelector('.bill');
 summary.outerHTML=bill(summary.querySelector('button').outerHTML);
});
main.addEventListener('submit',event=>{
 const form=event.target;
 if(!form.matches('.checkout'))return;
 event.preventDefault();
 if(form.dataset.step==='delivery'){
  const data=Object.fromEntries(new FormData(form));
  for(const key of Object.keys(fields)){
   if(!data[key].trim()){form.elements[key].focus();return}
  }
  customer={...data,validated:true};
  if(location.hash==='#/compra/revision')render(true);else location.hash='/compra/revision';
  return;
 }
 const {rows}=orderInfo();
 if(!rows.length)return;
 receipt=orderRows(rows,false)+bill('');
 recordMelts(rows);
 for(const key of Object.keys(bag))delete bag[key];
 write('vc-bag',bag);
 customer=null;
 location.hash='/compra/listo';
});
function counters(){$('#hearts').textContent=favorites.length;$('#units').textContent=Object.values(bag).reduce((a,b)=>a+b,0)}
let entryObserver;
function animateEntries(){
 entryObserver?.disconnect();
 if(!window.IntersectionObserver||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 entryObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting){
    entry.target.classList.add('entered');
    entryObserver.unobserve(entry.target);
   }
  }
 },{threshold:0.04});
 const selector='h1,h2,.chip,.bagrow,.spread>div>p';
 main.querySelectorAll(selector).forEach((el,i)=>{
  el.classList.add('entering');
  el.style.setProperty('--delay',(i%3)*45+'ms');
  entryObserver.observe(el);
 });
}
const menuToggle=$('.menu-toggle');
function closeMenu(){
 menuToggle.setAttribute('aria-expanded','false');
}
menuToggle.onclick=()=>menuToggle.setAttribute('aria-expanded',menuToggle.getAttribute('aria-expanded')!=='true');
$('#site-nav').addEventListener('click',closeMenu);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){
  closeMenu();
  menuToggle.focus();
 }
});
function render(navigate=false){
 if(navigate){
  closeMenu();
  clearTimeout(timer);
  $('#toast').classList.remove('visible');
  $('#toast').replaceChildren();
 }
 if(catalog)catalog.top=window.scrollY;
 catalog=null;
 const [page='',id='']=location.hash.replace(/^#\/?/,'').split('/');let html;
 switch(page){
 case '':case 'inicio':html=home();break;
 case 'coleccion':case 'tienda':html=id==='sets'?boxShowcase():id==='melts'?meltsPage():id==='velas'?candles():shop(Object.hasOwn(types,id)?id:'');break;
 case 'edicion':if(Object.hasOwn(edits,id))html=edition(id);break;
 case 'aromas':html=aromas(id);break;
 case 'producto':if(byId(id))html=detail(byId(id));break;
 case 'ocasiones':case 'rituales':html=discovery()+section('Elige tu momento',moments());break;
 case 'ocasion':case 'ritual':if(Object.hasOwn(moods,id))html=section(moods[id][0],'<p>'+moods[id][2]+'</p>'+grid(products.filter(p=>p.mood===id)));break;
 case 'guia':html=$('#help').innerHTML+section('Explora por formato',shopLinks());break;
 case 'favoritos':html=section('Mis favoritos',favorites.length?grid(products.filter(p=>favorites.includes(p.id))):'<p>Guarda los aromas que te gusten desde su ficha.</p>'+link('tienda','Ver la colección →','pill'));break;
 case 'test':html=quizPage(location.hash.split('/').slice(2));break;


 case 'regalos':html=gifts(id);break;
 case 'compra':html=checkout(id);break;
 case 'bolsa':html=bagPage();break;
 }
 main.innerHTML='<div class="'+(navigate?'view':'')+'">'+(html??section('Página no encontrada',link('tienda','Ir a la tienda →','pill')))+'</div>';counters();document.title=(main.querySelector('h1,h2')?.textContent||'Tienda')+' · Vela Calma';
 if(catalog)setupCatalog(); animateEntries(); if(navigate){main.focus({preventScroll:true});window.scrollTo({top:catalog?.top||0,behavior:'instant'})}
}
function shopLinks(){return '<div class="chips">'+Object.entries(types).map(([key,title])=>link('tienda/'+key,title,'chip')).join('')+'</div>'}
let timer;
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const {add,minus,remove,fav,later}=b.dataset;
 if(later){if(!favorites.includes(later))favorites.push(later);write('vc-favs',favorites);delete bag[later];write('vc-bag',bag);render();return}
 if(fav){favorites=favorites.includes(fav)?favorites.filter(id=>id!==fav):[...favorites,fav];write('vc-favs',favorites);b.setAttribute('aria-pressed',favorites.includes(fav));b.textContent=favorites.includes(fav)?'♥ Guardado':'♡ Guardar';counters();return}
 if(add)bag[add]=(bag[add]||0)+1;else if(minus){if(--bag[minus]<=0)delete bag[minus]}else if(remove)delete bag[remove];else return;
 write('vc-bag',bag);counters();if(location.hash==='#/bolsa')render();
 if(catalog&&add){const badge=main.querySelector('[data-quantity="'+add+'"]');if(badge)badge.textContent=bag[add]+' en bolsa'}
 bagFeedback(add);
});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};window.addEventListener('hashchange',()=>render(true));render();


























