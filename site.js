import {DATE_FROM,DATE_TO,normalize,airlineKey,airlineLabel,isTimed,numberOrNull,groupKey,groupResults,calendarMonth,mergeAuditBatches,displayCity,dateLabel,shortDate,euro,enrich,filterRoutes,filterFlights,sortRoutes,sortFlights,safeBookingUrl,airportPoint,graphEdges,fareStateLabel,cityCatalogue,flightsForCity,nearestCityPoint,homeConnectedFlights,visibleCityGroups,homeAirportSet,tripCityConnections,tripsForCity,tripCityCatalogue,isRail,isFerry,isSurface,transportKey,transportLabel,cityCatalogueFromBasis,catalogueMetadata,decodeStartupProjection,decodeFullProjection} from './model.js';
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=String(text);return n;};
const append=(target,...children)=>target.append(...children.filter(Boolean));
const fmtInt=value=>new Intl.NumberFormat('de-AT').format(value);
const sourceRepo='https://github.com/Persie0/backbackmaxxin';
const COLORS={ryanair:'#21679d',wizz:'#b32777',rail:'#2b7b48',ferry:'#087c88',other:'#75679f'};
const color=f=>COLORS[airlineKey(f.airline)]||COLORS.other;
const modeCount=legs=>[legs.filter(f=>!isSurface(f)).length+' Flüge',legs.filter(isRail).length+' Züge',legs.filter(isFerry).length+' Fähren'].filter(s=>!s.startsWith('0 ')).join(' · ');
const railDuration=f=>f.duration_min!=null?'ca. '+Math.floor(f.duration_min/60)+' h '+(f.duration_min%60)+' min':'Fahrtdauer offen';
const costLabel=f=>f.price==null?'Preis offen':['advertised','indicative'].includes(f.fareState)?'ab '+euro(f.price):euro(f.price);
let fullLoad=null,fullLoadError=null;
let catalogue=null, selectedId=null, view='routes', shown=30, results=[], map=null, layer=null, selectedLeg=0, graphMode=false, mapBounds=null, selectedCity='', cityGroups=[], cityBaseFlights=[], cityOnlyMatching=false, groups=[], openGroupKey=null, calendarDate=null, calendarSelectedMonth=null;
const includeSet=new Set(),excludeSet=new Set();
const val=id=>$(id).value;
const num=id=>numberOrNull(val(id));
const values=()=>({query:val('query'),include:[...includeSet],includeMode:val('include-mode'),exclude:[...excludeSet],fromDate:val('from-date'),toDate:val('to-date'),minDays:num('min-days'),maxDays:num('max-days'),minCities:num('min-cities'),maxCities:num('max-cities'),minStay:num('min-stay'),maxStay:num('max-stay'),total:num('total'),perLeg:num('per-leg'),airline:val('airline'),start:val('start'),end:val('end'),flightEndpoints:['rail','ferry'].includes(val('transport'))?'':val('flight-endpoints'),verification:val('verification'),priceStatus:val('price-status'),transport:val('transport'),railOperator:val('rail-operator'),noAirportChanges:$('no-airport-changes').checked,noOvernight:$('no-overnight').checked,origin:val('origin'),destination:val('destination')});
const badge=(label,cls)=>el('span','badge'+(cls?' '+cls:''),label);
const button=(label,cls,handler)=>{const x=el('button',cls,label);x.type='button';x.addEventListener('click',handler);return x;};
const metroname=(f,dir)=>displayCity(f[dir+'_city'],f[dir+'_name']||f[dir==='from'?'origin':'destination']);
const routeTitle=r=>r.names.join(' → ')||r.name||r.cityCodes.join(' → ');
const completeRouteTitle=r=>[r.start,routeTitle(r),r.end].filter(Boolean).join(' → ');
const airportLabel=code=>String(code).startsWith('ferry:')?(catalogue?.airports?.[code]?.name||String(code).slice(6))+' (Fähre)':String(code).startsWith('rail:')?displayCity(String(code).slice(5),catalogue?.airports?.[code]?.city||String(code).slice(5))+' (Bahn)':displayCity(code,catalogue?.airports?.[code]?.city||code);
const portText=code=>String(code).startsWith('ferry:')?'Fähre · '+(catalogue?.airports?.[code]?.name||String(code).slice(6)):String(code).startsWith('rail:')?'Bahn · '+String(code).slice(5):code;
function fillOptions(element,items,placeholder){
  const keep=element.value;
  const options=document.createDocumentFragment();options.append(new Option(placeholder,''));
  for(const [key,name] of items)options.append(new Option(name,key));element.replaceChildren(options);
  if(Array.from(element.options).some(o=>o.value===keep))element.value=keep;
}
function populate(){
  const routeCityCodes=new Set(catalogue.routes.flatMap(r=>r.cityCodes));
  const cities=[...catalogue.cityNames].filter(([code])=>routeCityCodes.has(code)).sort((a,b)=>a[1].localeCompare(b[1],'de'));
  fillOptions($('include'),cities.map(([k,n])=>[k,n+' ('+k+')']),'Stadt hinzufügen …');
  fillOptions($('exclude'),cities.map(([k,n])=>[k,n+' ('+k+')']),'Stadt ausschließen …');
  const aps=[...catalogue.metadata.airportCodes].sort((a,b)=>airportLabel(a).localeCompare(airportLabel(b),'de')||a.localeCompare(b));
  const formatted=aps.map(code=>[code,airportLabel(code)+(/^(rail|ferry):/.test(String(code))?'':' ('+code+')')]);
  fillOptions($('origin'),formatted,'Alle');fillOptions($('destination'),formatted,'Alle');
  const carriers=[...catalogue.metadata.carriers].sort((a,b)=>airlineLabel(a).localeCompare(airlineLabel(b),'de'));
  fillOptions($('airline'),[...carriers.map(k=>[k,'Nur '+airlineLabel(k)]),['mixed','Ryanair + Wizz Air'],['multi','Mehrere Airlines']],'Alle');
  const operators=[...catalogue.metadata.operators].sort((a,b)=>a.localeCompare(b,'de'));
  fillOptions($('rail-operator'),operators.map(o=>[o,o]),'Alle');
  const allCities=cityCatalogueFromBasis(catalogue.metadata.basis,catalogue.airports,[]);
  fillOptions($('city-select'),allCities.map(c=>[c.code,c.name+' · '+c.airports.map(portText).join(', ')]),'Stadt auf der Karte wählen …');
}
function renderChips(){
  for(const [set,id,other] of [[includeSet,'include-chips','gewünschten'],[excludeSet,'exclude-chips','ausgeschlossenen']]){
    const target=$(id);target.replaceChildren();
    for(const code of set){const name=catalogue.cityNames.get(code)||code;const b=button(name+' ×','chip',()=>{set.delete(code);renderChips();refresh()});b.setAttribute('aria-label',name+' aus '+other+' Städten entfernen');target.append(b);}
  }
}
function cityChoice(target,other,id){const c=$(id).value;if(!c)return;target.add(c);other.delete(c);$(id).value='';renderChips();refresh();}
function airportChain(legs){const node=el('div','mini-route');append(node,el('span','airport',portText(legs[0].origin)));for(let i=0;i<legs.length;i++){const leg=legs[i];if(i>0&&legs[i-1].destination!==leg.origin){append(node,el('span','ground-label','↔ Transfer'),el('span','airport ground',portText(leg.origin)));}append(node,el('span','arrow','→'),el('span','airport',portText(leg.destination)));}return node;}
const isCityTripView=()=>view==='cities'&&$('city-trip-only').checked;
const isRouteView=()=>view==='routes'||isCityTripView();
const itemPrice=x=>isRouteView()?x.total:x.price;
const groupTitle=g=>isRouteView()?(isCityTripView()?completeRouteTitle(g.representative):routeTitle(g.representative)):metroname(g.representative,'from')+' → '+metroname(g.representative,'to');
const currentGroup=()=>groups.find(g=>g.key===openGroupKey);
const calendarDay=x=>x?.date||'undated';
const selectedGroup=()=>groups.find(g=>g.items.some(x=>x.id===selectedId));
function groupCard(g){
  const rep=g.representative,b=button('','result-card group-card',()=>openCalendar(g.key));
  b.dataset.group=g.key;b.setAttribute('aria-label',groupTitle(g)+' · ab '+euro(g.minPrice)+' · '+g.items.length+' '+(g.items.length===1?'Option':'Optionen')+', Kalender öffnen');
  const top=el('div','card-top'),title=el('div','card-title',groupTitle(g)),price=el('div','price',g.minPrice==null?'Preis offen':(g.items.length>1||['advertised','indicative'].includes(g.best.fareState)?'ab ':'')+euro(g.minPrice));if(isCityTripView())price.append(el('small','','Gesamtpreis'));append(top,title,price);
  const info=[];if(isRouteView())info.push(rep.start+' → '+rep.end,rep.cityCodes.length+' Ziele');
  else{const modes=[...new Set(g.items.map(transportLabel))];info.push(modes.join(' + '));}
  if(g.dateKeys.length)info.push(g.dateKeys.length+' '+(g.dateKeys.length===1?'Termin':'Termine'));if(g.undated.length)info.push(g.undated.length+' ohne Termin');
  info.push(g.items.length+' '+(g.items.length===1?'Option':'Optionen'));append(b,top,el('div','card-meta group-meta',info.join(' · ')));
  const footer=el('div','group-footer');const providers=new Set(g.items.flatMap(x=>isRouteView()?[...x.airlines.map(airlineLabel),...(x.railCount?['Bahn']:[]),...(x.ferryCount?['Fähre']:[])]:[isSurface(x)?x.operator:airlineLabel(airlineKey(x.airline))]));
  append(footer,el('span','group-providers',[...providers].slice(0,3).join(' · ')+(providers.size>3?' +'+(providers.size-3):'')),el('span','calendar-link','Kalender ansehen ›'));b.append(footer);return b;
}
function resultCount(){
  $('result-count').textContent=view==='cities'&&!selectedCity?'Noch keine Stadt ausgewählt':fmtInt(groups.length)+' '+(isRouteView()?'Reiserouten':'Verbindungen')+' · '+fmtInt(results.length)+' Optionen'+(!openGroupKey&&groups.length>shown?' · '+fmtInt(Math.min(shown,groups.length))+' angezeigt':'');
}
function openCalendar(key,preferred=null){
  const g=groups.find(g=>g.key===key);if(!g)return;
  openGroupKey=key;const item=preferred&&g.items.find(x=>x.id===preferred)||g.best;
  calendarDate=calendarDay(item);calendarSelectedMonth=calendarDate==='undated'?(g.dateKeys[0]?.slice(0,7)||'2027-07'):calendarDate.slice(0,7);
  selectedId=item.id;selectedLeg=0;graphMode=false;renderList();resultCount();renderDetail();if(view!=='cities')drawMap(true);
  $('calendar-heading')?.focus({preventScroll:true});
  if(window.matchMedia('(max-width:700px)').matches)$('list').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function closeCalendar(){
  const key=openGroupKey;openGroupKey=null;calendarDate=null;calendarSelectedMonth=null;renderList();resultCount();
  [...document.querySelectorAll('.group-card')].find(x=>x.dataset.group===key)?.focus({preventScroll:true});
}
function pickCalendarDate(g,date){
  calendarDate=date;if(date!=='undated')calendarSelectedMonth=date.slice(0,7);
  const items=date==='undated'?g.undated:g.dates.get(date);if(!items?.length)return;
  selectedId=items[0].id;selectedLeg=0;graphMode=false;renderList();renderDetail();if(view!=='cities')drawMap(true);
  document.querySelector('.calendar-day[aria-pressed="true"],.calendar-undated[aria-pressed="true"]')?.focus({preventScroll:true});
}
function calendarOption(x){
  const b=button('','calendar-option',()=>{selectedId=x.id;selectedLeg=0;graphMode=false;renderOptionSelection();renderDetail();if(view!=='cities')drawMap(true);});
  b.dataset.option=x.id;b.setAttribute('aria-pressed',String(x.id===selectedId));const main=el('div','calendar-option-main'),price=el('div','calendar-option-price',(x.fareState==='indicative'||x.fareState==='advertised'?'ab ':'')+euro(itemPrice(x)));
  if(isRouteView()){
    append(main,el('strong','',(isCityTripView()?'Reisebeginn: ':'')+dateLabel(x.date)+' – '+dateLabel(x.arrival)),el('span','',x.duration+' Reisetage · '+modeCount(x.legsResolved)+' · '+x.start+' → '+x.end+' · '+x.nights.join('/')+' Nächte'));
  } else{
    const dep=x.departure_time||'Zeit offen',arr=x.arrival_time||'Zeit offen',when=x.date?dep+' → '+(x.arrival_date&&x.arrival_date!==x.date?shortDate(x.arrival_date)+' ':'')+arr:'Termin offen';
    append(main,el('strong','',when),el('span','',portText(x.origin)+' → '+portText(x.destination)+' · '+(isSurface(x)?x.operator:airlineLabel(airlineKey(x.airline)))+(x.flight?' · '+x.flight:'')));
  }
  append(main,el('span','option-status',fareStateLabel(x.fareState)));if(isCityTripView())price.append(el('small','','Gesamtpreis'));append(b,main,price);return b;
}
function renderOptionSelection(){document.querySelectorAll('.calendar-option').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.option===String(selectedId))));}
function calendarView(g){
  const wrap=el('section','calendar-page');wrap.setAttribute('aria-label','Preis- und Terminkalender');
  const back=button('‹ Alle Ergebnisse','calendar-back',closeCalendar),title=el('h3','calendar-title',groupTitle(g));title.id='calendar-heading';title.tabIndex=-1;
  append(wrap,back,title,el('p','calendar-caption',fmtInt(g.items.length)+' Optionen · '+(g.minPrice==null?'Preis offen':(isCityTripView()?'Gesamtpreis ab ':'ab ')+euro(g.minPrice))+(g.dateKeys.length?' · '+g.dateKeys.length+' Termine':'')+(isRouteView()?' · '+g.representative.start+' → '+g.representative.end:'')));
  if(g.dateKeys.length){
    const months=['2027-07','2027-08'],tabs=el('div','calendar-months');tabs.setAttribute('aria-label','Reisemonat');
    for(const [i,m] of months.entries()){
      const has=g.dateKeys.some(d=>d.startsWith(m)),b=button((i?'August':'Juli')+' 2027','calendar-month',()=>{calendarSelectedMonth=m;const first=g.dateKeys.find(d=>d.startsWith(m));if(first)pickCalendarDate(g,first);else{calendarDate=null;selectedId=null;renderList();renderDetail();if(view!=='cities')drawMap(false);}});
      b.setAttribute('aria-pressed',String(calendarSelectedMonth===m));b.setAttribute('aria-label',(i?'August':'Juli')+' 2027'+(has?'':' – keine passenden Termine'));tabs.append(b);
    }
    wrap.append(tabs);
    const grid=el('div','calendar-grid');grid.setAttribute('aria-label',isCityTripView()?'Gesamtpreise nach Reisebeginn':'Preise nach Abreisetag');for(const day of ['Mo','Di','Mi','Do','Fr','Sa','So'])grid.append(el('span','calendar-weekday',day));
    for(const d of calendarMonth(calendarSelectedMonth||months[0])){
      if(!d){grid.append(el('span','calendar-spacer'));continue;}const opts=g.dates.get(d),n=el('span','calendar-number',String(Number(d.slice(-2))));
      if(!opts?.length){const cell=el('div','calendar-day empty-day');cell.setAttribute('aria-label',dateLabel(d)+': keine passende Option');append(cell,n,el('span','calendar-price','–'));grid.append(cell);continue;}
      const best=opts[0],value=numberOrNull(itemPrice(best)),b=button('','calendar-day',()=>pickCalendarDate(g,d));
      b.setAttribute('aria-pressed',String(calendarDate===d));b.setAttribute('aria-label',dateLabel(d)+', ab '+euro(value)+', '+opts.length+' '+(opts.length===1?'Option':'Optionen'));
      append(b,n,el('span','calendar-price',value==null?'Preis offen':(Number.isInteger(value)?String(value):value.toFixed(2).replace('.',','))+' €'),el('span','calendar-count',opts.length>1?opts.length+' Opt.':''));
      if(['indicative','advertised'].includes(best.fareState))b.classList.add('estimate-day');grid.append(b);
    }
    wrap.append(grid,el('p','calendar-legend',(isCityTripView()?'Günstigster Gesamtpreis der Reise nach Startdatum.':'Günstigster Preis pro Abreisetag.')+' Strich = kein passendes Angebot. Orange = Richtpreis.'));
  }
  if(g.undated.length){const b=button('Datum offen · '+g.undated.length+' ohne Termin','calendar-undated',()=>pickCalendarDate(g,'undated'));b.setAttribute('aria-pressed',String(calendarDate==='undated'));wrap.append(b);}
  const opts=calendarDate==='undated'?g.undated:g.dates.get(calendarDate)||[];
  append(wrap,el('h4','calendar-options-heading',calendarDate==='undated'?'Verbindungen ohne festes Datum':calendarDate?(isCityTripView()?'Reisebeginn: ':'')+dateLabel(calendarDate)+' · '+opts.length+' '+(opts.length===1?'Option':'Optionen'):'Termin wählen'));
  if(opts.length){const list=el('div','calendar-options');for(const x of opts)list.append(calendarOption(x));wrap.append(list,button('Details zur ausgewählten Option','outline calendar-details-link',()=>{$('detail').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});} ),el('p','calendar-caption','Option auswählen: genaue Strecke und Buchungslinks erscheinen in der Detailansicht'+(view==='cities'?' bei der Karte.':'.')));}
  return wrap;
}
function renderList(){
  const list=$('list');list.replaceChildren();const g=currentGroup();
  if(g){list.append(calendarView(g));$('more').hidden=true;return;}
  if(view==='cities'&&!selectedCity){const empty=el('div','empty');append(empty,el('strong','',cityGroups.length?'Wähle eine Stadt auf der Karte.':'Keine passenden Städte gefunden.'),el('p','',cityGroups.length?'Klicke auf einen Punkt oder wähle eine Stadt aus der Liste. Die passenden '+(isCityTripView()?'kompletten Reisen':'Verbindungen')+' erscheinen hier.':'Ändere den Heimatflughafen, die Flugrichtung, den Zeitraum oder das Preislimit.'));list.append(empty);$('more').hidden=true;return;}
  if(!groups.length){const empty=el('div','empty');append(empty,el('strong','','Keine passenden '+(isRouteView()?'Routen':'Verbindungen')+' gefunden.'),el('p','','Versuche, einzelne Städte, Budget oder Zeitraum zu ändern.'),button('Filter zurücksetzen','more',reset));list.append(empty);$('more').hidden=true;return;}
  const frag=document.createDocumentFragment();for(const g of groups.slice(0,shown))frag.append(groupCard(g));list.append(frag);
  $('more').hidden=shown>=groups.length;$('more').textContent='Weitere '+Math.min(30,groups.length-shown)+' anzeigen ('+fmtInt(Math.min(shown,groups.length))+' von '+fmtInt(groups.length)+')';
}
function select(id,userInitiated=false){
  const item=results.find(r=>r.id===id);if(!item)return;
  openCalendar(groupKey(item,isRouteView()),id);
}
function refresh(resetLimit=true,fit=true){
  if(!catalogue)return;
  if(!isRouteView()&&!catalogue.flights){showFullLoad();return;}
  if(resetLimit)shown=30;
  const f=values();
  if(view==='cities'){
    const home=val('city-home'),direction=val('city-direction'),onlyMatching=cityOnlyMatching,tripOnly=$('city-trip-only').checked;
    const restricted=homeAirportSet(home).size>0;
    const tripData=tripOnly?tripCityConnections(catalogue.routes,f,home):null;
    cityBaseFlights=tripOnly?[]:homeConnectedFlights(filterFlights(catalogue.flights,f),home);
    cityGroups=tripOnly?tripCityCatalogue(null,catalogue.airports,tripData,direction,catalogue.metadata.basis):visibleCityGroups(cityCatalogueFromBasis(catalogue.metadata.basis,catalogue.airports,cityBaseFlights,direction),home,direction,onlyMatching);
    $('city-home-label').textContent=tripOnly?'Start der Reise':'Heimatflughafen / -stadt';
    const startLabel=restricted?[...homeAirportSet(home)].join(' / '):'VIE / BTS / BUD';
    $('city-trip-help').textContent=tripOnly?'Komplette Reisen ab '+startLabel+' mit Rückkehr nach VIE, BTS oder BUD. Alle Etappen und der Gesamtpreis werden angezeigt · '+fmtInt(tripData.trips.length)+' passende Reisen.':'Alle recherchierten Einzelverbindungen, auch ohne komplette Reise.';
    if(selectedCity&&!cityGroups.some(c=>c.code===selectedCity)){selectedCity='';selectedId=null;}
    fillOptions($('city-select'),cityGroups.map(c=>[c.code,c.name+' · '+c.airports.map(portText).join(', ')]),'Stadt auf der Karte wählen …');
    $('city-select').value=selectedCity;
    $('city-direction').options[0].textContent=tripOnly?'Reisen mit Ankunft in …':restricted?'Ab Heimatstadt':'Verbindungen nach …';
    $('city-direction').options[1].textContent=tripOnly?'Reisen mit Abfahrt aus …':restricted?'Zur Heimatstadt':'Verbindungen ab …';
    $('city-direction').options[2].textContent=tripOnly?'Ankunft oder Abfahrt':'Beide Richtungen';
    $('city-direction').options[3].textContent=tripOnly?'Ankunft und Abfahrt in derselben Reise':'Beide Richtungen vorhanden';
    $('city-legend-label').textContent=tripOnly?'Passende Reisen':'Passende Verbindungen';
    // The hub always limits the dots to cities that truly match the selected direction.
    $('city-only-matching').disabled=restricted||tripOnly;
    $('city-only-matching').checked=restricted||tripOnly||onlyMatching;
    results=tripOnly?sortRoutes(tripsForCity(tripData,selectedCity,direction),val('sort')):sortFlights(flightsForCity(cityBaseFlights,selectedCity,direction),val('sort'));
    const city=cityGroups.find(c=>c.code===selectedCity),kind=tripOnly?'Reisen':'Verbindungen';
    $('result-title').textContent=city?(kind+' · '+city.name):'Städte entdecken';
    $('city-selection').textContent=city?city.name+' · '+fmtInt(results.length)+' passende '+kind+(city.minPrice!=null?' · '+(tripOnly?'Gesamtpreis ab ':'ab ')+euro(city.minPrice):''):cityGroups.length?'Wähle einen der '+fmtInt(cityGroups.length)+' Stadtpunkte.':'Keine Städte mit diesen Filtern. Ändere Preis, Zeitraum oder Flughafen.';
    $('result-count').textContent=city?fmtInt(results.length)+' passende '+kind+(results.length>shown?' · '+fmtInt(Math.min(shown,results.length))+' angezeigt':''):'Noch keine Stadt ausgewählt';
  } else {
    results=view==='routes'?sortRoutes(filterRoutes(catalogue.routes,f),val('sort')):sortFlights(filterFlights(catalogue.flights,f),val('sort'));
    $('result-count').textContent=fmtInt(results.length)+' '+(view==='routes'?'passende Routen':'passende Verbindungen')+(results.length>shown?' · '+fmtInt(Math.min(shown,results.length))+' angezeigt':'');
  }
  groups=groupResults(results,isRouteView(),val('sort'));
  const opened=currentGroup();if(openGroupKey&&!opened){openGroupKey=null;calendarDate=null;calendarSelectedMonth=null;}
  if(opened){
    if(calendarDate==='undated'&&!opened.undated.length||calendarDate!=='undated'&&!opened.dates.has(calendarDate))calendarDate=calendarDay(opened.best);
    calendarSelectedMonth=calendarDate==='undated'?(opened.dateKeys[0]?.slice(0,7)||'2027-07'):calendarDate.slice(0,7);
    const dayItems=calendarDate==='undated'?opened.undated:opened.dates.get(calendarDate);
    if(!dayItems.some(x=>x.id===selectedId)){selectedId=dayItems[0]?.id??null;selectedLeg=0;}
  }else if(!results.some(r=>r.id===selectedId)){selectedId=null;selectedLeg=0;}
  resultCount();$('export').disabled=!results.length;renderList();renderDetail();drawMap(fit);
}
function chooseCity(code,restoreMarkerFocus=false){
  if(!catalogue)return;
  selectedCity=code;selectedId=null;openGroupKey=null;selectedLeg=0;$('city-select').value=code;
  refresh(true,false);
  if(restoreMarkerFocus){const marker=[...document.querySelectorAll('.city-marker')].find(n=>n.dataset.cityCode===code);marker?.focus({preventScroll:true});}
}
function syncRouteFilters(){
  const routeScope=isRouteView();
  document.querySelectorAll('.route-only').forEach(n=>n.hidden=!routeScope);
  document.querySelectorAll('.flight-only').forEach(n=>n.hidden=view==='routes');
  for(const value of ['mixed','multi']){
    const option=$('airline').querySelector('option[value="'+value+'"]');
    if(option){option.disabled=!routeScope;option.hidden=!routeScope;}
  }
  if(!routeScope&&['mixed','multi'].includes(val('airline')))$('airline').value='';
  const mixedTransport=$('transport').querySelector('option[value="mixed"]');
  mixedTransport.disabled=!routeScope;mixedTransport.hidden=!routeScope;
  if(!routeScope&&val('transport')==='mixed')$('transport').value='';
}
function updateSortOptions(keep=true){
  const selected=val('sort');
  const labels=isRouteView()?[['price','Gesamtpreis ↑'],['price-desc','Gesamtpreis ↓'],['cities','Meiste Städte'],['days','Kürzeste Reise'],['longest','Längste Reise'],['date','Frühestes Datum'],['average','Ø Preis pro Strecke']]:[['price','Preis ↑'],['price-desc','Preis ↓'],['date','Frühestes Datum']];
  $('sort').replaceChildren(...labels.map(([k,v])=>new Option(v,k)));
  if(keep&&labels.some(([k])=>k===selected))$('sort').value=selected;
}
function setView(next){
  if(view===next)return;view=next;selectedId=null;openGroupKey=null;selectedLeg=0;graphMode=next==='flights';shown=30;
  $('tab-routes').setAttribute('aria-pressed',String(next==='routes'));
  $('tab-flights').setAttribute('aria-pressed',String(next==='flights'));
  $('tab-cities').setAttribute('aria-pressed',String(next==='cities'));
  document.querySelector('.workspace').classList.toggle('cities-view',next==='cities');
  $('city-controls').hidden=next!=='cities';$('city-legend').hidden=next!=='cities';$('route-legend').hidden=next==='cities';
  $('map').setAttribute('aria-label',next==='cities'?'Interaktive Städtekarte mit auswählbaren Punkten':'Interaktive Flugroutenkarte');
  syncRouteFilters();
  updateSortOptions(false);
  $('result-title').textContent=next==='routes'?'Routen entdecken':next==='cities'?'Städte entdecken':'Einzelverbindungen entdecken';
  $('map-title').textContent=next==='routes'?'Route auf der Karte':next==='cities'?'Städtekarte':'Verkehrsnetz auf der Karte';
  refresh();
}
function reset(){
  $('filters').reset();$('airline').disabled=false;$('rail-operator').disabled=false;$('flight-endpoints').disabled=false;includeSet.clear();excludeSet.clear();renderChips();$('sort').value='price';graphMode=view==='flights';selectedId=null;openGroupKey=null;selectedCity='';$('city-select').value='';$('city-direction').value='inbound';$('city-home').value='';cityOnlyMatching=false;$('city-only-matching').checked=false;$('city-trip-only').checked=true;syncRouteFilters();updateSortOptions(false);refresh();
}
function current(){return results.find(r=>r.id===selectedId);}
function routeDetail(r,target){
  const summary=el('div','detail-summary'),title=el('div'),price=el('span','price',(r.fareState==='indicative'?'ab ':'')+euro(r.total));title.append(el('h3','',isCityTripView()?completeRouteTitle(r):routeTitle(r)),el('p','',dateLabel(r.date)+' – '+dateLabel(r.arrival)+' · '+r.duration+' Reisetage · '+r.cityCodes.length+' Ziele · '+(r.catalog_id||'')));if(isCityTripView())price.append(el('small','','Gesamtpreis'));append(summary,title,price);target.append(summary);
  if(r.fareState==='indicative')target.append(el('div','notice','Richtpreis: Bahn- und Fährangebote oder veröffentlichte Flugpreise, geplante Reisetage und offene Zeiten vor Buchung prüfen. Kein bestätigtes Gesamtangebot.'));
  else if(r.fareState!=='checked')target.append(el('div','notice',fareStateLabel(r.fareState)+': '+r.checkedLegs+'/'+r.legsResolved.length+' Preise neu geprüft. Historische Preise sind keine aktuellen Buchungsangebote.'));
  else target.append(el('div','notice','Alle Einzelpreise im neuesten Recherchelauf geprüft. Vor der Buchung erneut bestätigen.'));
  if(!r.allTimed)target.append(el('div','notice','Mindestens eine Strecke hat offene Zeitangaben. Preise und Reisedauer vor der Buchung prüfen.'));
  if(r.start==='BUD')target.append(el('div','notice','Start in Budapest: die separate Anreise aus Wien/Bratislava ist nicht im Preis enthalten.'));
  if(r.end==='BUD')target.append(el('div','notice','Rückkehr in Budapest. Die anschließende Fahrt nach Wien/Bratislava ist nicht im Flugpreis enthalten.'));
  if(r.airport_changes?.length)target.append(el('div','notice','Flughafenwechsel: '+r.airport_changes.join(' · ')));
  if(r.overnight_flights?.length)target.append(el('div','notice','Mindestens ein Flug landet nach Mitternacht. Unterkunft und Transfer beachten.'));
  const actions=el('div','detail-actions');append(actions,view==='cities'?null:button('Route einpassen','outline',()=>{graphMode=false;selectedLeg=0;drawMap(true)}),button('Zur Ergebnisliste','outline',()=>document.querySelector('.results').scrollIntoView({behavior:'auto',block:'start'})));target.append(actions);
  const legs=el('div','detail-route');r.legsResolved.forEach((f,i)=>{
    legs.append(legCard(f,i));
    if(i<r.legsResolved.length-1){const n=r.nights[i];legs.append(el('div','stay',Number.isFinite(n)?n+' '+(n===1?'Nacht':'Nächte')+' in '+(r.names[i]||metroname(f,'to')):(r.names[i]||metroname(f,'to'))+' · Aufenthaltsdauer prüfen'));}
  });target.append(legs);
  target.append(el('p','','Durchschnitt '+euro(r.average)+' pro Strecke · teuerster Einzelpreis '+euro(r.maxLeg)+'. Keine Flug-, Unterkunfts- oder Transferbuchung erfolgt.'));
}
function legCard(f,i){
  const card=el('article','leg'),main=el('div','leg-main'),top=el('div','leg-top'),num=view==='cities'?el('span','leg-no',String(i+1)):button(String(i+1),'leg-no',()=>{selectedLeg=i+1;graphMode=false;drawMap(true);});if(view!=='cities')num.setAttribute('aria-label','Verbindung '+(i+1)+' auf der Karte fokussieren');
  append(top,num,el('span','leg-route',portText(f.origin)+' → '+portText(f.destination)));main.append(top);
  const times=[isSurface(f)&&!f.date?'Sommer 2027 (Termin offen)':dateLabel(f.date)+(f.planned_date?' (geplant)':''),f.departure_time||(isSurface(f)?'Abfahrtszeit offen':'Abflugzeit offen'),'→',f.arrival_time?(f.arrival_date&&f.arrival_date!==f.date?shortDate(f.arrival_date)+' ':'')+f.arrival_time:'Ankunftszeit offen'].join(' ');
  append(main,el('div','small',metroname(f,'from')+' → '+metroname(f,'to')),el('div','small',times),el('div','small',(isSurface(f)?f.operator+' · '+railDuration(f):(f.airline||'Fluggesellschaft')+(f.flight?' · '+f.flight:''))));
  if(isSurface(f))main.append(el('div','small',(f.origin_station||f.from_name)+' → '+(f.destination_station||f.to_name)),el('div','small',f.direct?(isFerry(f)?'Direktfähre':'Direktzug'):'Umstieg / Verbindung prüfen'));
  const right=el('div');append(right,el('div','leg-price',costLabel(f)),el('div','small',fareStateLabel(f.fareState)));
  if(f.fareState==='checked'&&f.historicalPrice!==f.price)right.append(el('div','small','Vorher '+euro(f.historicalPrice)));
  const link=safeBookingUrl(f);if(link){const a=el('a','booking',isFerry(f)?'Beim Fähranbieter ↗':isRail(f)?'Beim Bahnanbieter ↗':'Bei Airline ↗');a.href=link;a.target='_blank';a.rel='noopener noreferrer';right.append(a);}
  append(card,main,right);
  if(!isTimed(f))card.append(el('div','badge warn',isSurface(f)?'Preis / Fahrplan prüfen':'Kalenderpreis · Zeiten prüfen'));
  if(isSurface(f)&&f.notes)card.append(el('div','small',f.notes));if(f.fare_note)card.append(el('div','small',f.fare_note));
  if(f.source){const s=el('div','small');s.style.gridColumn='1 / -1';s.append(el('span','','Quelle: '));try{const u=new URL(f.source);if(u.protocol!=='https:')throw Error('Non HTTPS');const a=el('a','',isFerry(f)?'Fähr-Quelle ↗':isRail(f)?'Bahn-Quelle ↗':'Airline-Quelle ↗');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';s.append(a);}catch{s.append(el('span','',String(f.source)));}card.append(s);}
  return card;
}
function renderDetail(){
  const target=$('detail');target.replaceChildren();
  const item=current();
  if(view==='flights'){const controls=el('div','graph-controls');const a=button('Gefiltertes Netz','outline',()=>{graphMode=true;selectedLeg=0;renderDetail();drawMap(true)});a.setAttribute('aria-pressed',String(graphMode));const b=button('Gewählte Verbindung','outline',()=>{graphMode=false;renderDetail();drawMap(true)});b.setAttribute('aria-pressed',String(!graphMode));b.disabled=!item;append(controls,a,b);target.append(controls);if(graphMode)target.append(el('p','',fmtInt(results.length)+' Verbindungen in '+fmtInt(graphEdges(results).length)+' Richtung/Carrier-Kombinationen. Wähle eine Strecke auf der Karte oder öffne den Kalender im Katalog.'));}
  if(view==='cities'){
    const city=cityGroups.find(c=>c.code===selectedCity);
    if(!city){target.append(el('p','','Wähle einen Stadtpunkt, um Ankünfte und Abfahrten zu entdecken.'));return;}
    const tripOnly=isCityTripView();
    target.append(el('h3','',''+city.name),el('p','','Orte: '+city.airports.map(portText).join(', ')+' · '+fmtInt(city.incoming)+(tripOnly?' Reisen mit Ankunft':' Ankünfte')+' · '+fmtInt(city.outgoing)+(tripOnly?' Reisen mit Abfahrt':' Abfahrten')+' (mit aktiven Filtern).'));
    if(!item){target.append(el('p','','Wähle '+(tripOnly?'eine komplette Reise':'eine Verbindung')+' in der Ergebnisliste, öffne den Kalender und wähle eine Option.'));return;}
    if(tripOnly){routeDetail(item,target);return;}
    const container=el('div','detail-route');container.append(legCard(item,0));target.append(container);return;
  }
  if(!item){target.append(el('p','','Wähle ein Ergebnis, um den Kalender mit allen passenden Reiseoptionen zu öffnen.'));return;}
  if(view==='routes')routeDetail(item,target);else{
    target.append(el('h3','',metroname(item,'from')+' → '+metroname(item,'to')),el('div','detail-route'));
    const container=target.querySelector('.detail-route');container.append(legCard(item,0));
    target.append(el('p','','Einzelverbindung aus dem recherchierten Katalog. Für einen vollständigen Reiseplan die Ansicht Reiserouten verwenden.'));
  }
}
// Keep ordinary page scrolling intact until the map is focused. Trackpad
// pinch is delivered as Ctrl+wheel by Chromium/Firefox, even without focus.
function installMapGestures(instance,container){
  let wheelDelta=0,wheelDeadline=0;
  container.addEventListener('wheel',event=>{
    const pinch=event.ctrlKey||event.metaKey;
    if(!pinch&&!container.matches(':focus-within')){wheelDelta=0;return;}
    event.preventDefault();
    const now=performance.now();
    if(now>wheelDeadline)wheelDelta=0;
    wheelDeadline=now+180;
    const scale=event.deltaMode===1?16:event.deltaMode===2?container.clientHeight:1;
    wheelDelta-=event.deltaY*scale;
    const threshold=pinch?20:60;
    const steps=Math.trunc(wheelDelta/threshold);
    if(!steps)return;
    wheelDelta%=threshold;
    const next=Math.max(instance.getMinZoom(),Math.min(instance.getMaxZoom(),instance.getZoom()+Math.sign(steps)));
    if(next!==instance.getZoom())instance.setZoomAround(instance.mouseEventToContainerPoint(event),next,{animate:false});
  },{passive:false});
  container.addEventListener('pointerdown',event=>{
    // Do not steal focus from accessible markers, popups or zoom buttons.
    const interactive=event.target.closest('a,button,input,select,[tabindex]');
    if(!interactive||interactive===container){container.focus({preventScroll:true});}
  });
  container.addEventListener('keydown',event=>{
    // Explicit modern key handling also works on laptops whose plus key is
    // Shift+=. Leave arrow navigation to Leaflet's native keyboard handler.
    if(event.target!==container||event.ctrlKey||event.metaKey||event.altKey)return;
    if(['+','=','Add','-','_','Subtract'].includes(event.key)){
      event.preventDefault();event.stopPropagation();
      const delta=['-','_','Subtract'].includes(event.key)?-1:1;
      instance.setZoom(instance.getZoom()+delta,{animate:false});
    }
  });
}
function toggleMapSize(){
  if(!map)return;
  const expanded=document.querySelector('.workspace').classList.toggle('map-expanded');
  const control=$('expand-map');
  control.setAttribute('aria-pressed',String(expanded));
  control.textContent=expanded?'Normalansicht':'Großansicht';
  // Resize without resetting the pan/zoom or current selected route/city.
  requestAnimationFrame(()=>{
    map?.invalidateSize({pan:false});
    if(expanded)document.querySelector('.visual').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
}
function initMap(){
  if(map)return true;
  if(!window.L){$('map').hidden=true;$('map-fallback').hidden=false;return false;} const probe=el('div','leaflet-pane');probe.style.visibility='hidden';document.body.append(probe);const leafletCss=getComputedStyle(probe).position==='absolute';probe.remove();if(!leafletCss){$('map').hidden=true;$('map-fallback').hidden=false;return false;}
  try{
    $('map').hidden=false;$('map-fallback').hidden=true;
    map=window.L.map('map',{scrollWheelZoom:false,keyboard:true,touchZoom:true,worldCopyJump:true}).setView([46,16],4);
    installMapGestures(map,$('map'));
    $('expand-map').disabled=false;
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'}).addTo(map);
    layer=window.L.layerGroup().addTo(map);
    if(window.ResizeObserver)new ResizeObserver(()=>map?.invalidateSize({pan:false})).observe($('map'));
    return true;
  }catch{$('map').hidden=true;$('map-fallback').hidden=false;return false;}
}
const popup=(f,extra)=>{const node=el('div');append(node,el('strong','',portText(f.origin)+' → '+portText(f.destination)),el('div','',euro(f.price)+' · '+dateLabel(f.date)),el('div','',airlineLabel(airlineKey(f.airline))+(extra?' · '+extra:'')));return node;};
function fitMap(){if(!map)return;if(mapBounds?.length>1)map.fitBounds(window.L.latLngBounds(mapBounds),{padding:[35,35],maxZoom:8,animate:false});else if(mapBounds?.length===1)map.setView(mapBounds[0],6,{animate:false});else map.setView([46,16],4,{animate:false});}
function drawMap(fit=false){
  if(!catalogue||!initMap())return;
  const L=window.L;map.invalidateSize({pan:false});layer.clearLayers();mapBounds=[];
  const item=current();
  if(view==='cities'){
    // A city map always contains dots only, even when a flight is selected.
    const groups=cityGroups;
    for(const c of groups){
      if(!c.point)continue;mapBounds.push(c.point);
      const state=c.code===selectedCity?'selected':c.matching?'available':'muted';
      const icon=L.divIcon({className:'city-marker '+state,html:'<span></span>',iconSize:[22,22],iconAnchor:[11,11]});
      const label=c.name+' ('+c.airports.map(portText).join(', ')+') · '+fmtInt(c.matching)+(isCityTripView()?' passende Reisen':' passende Verbindungen')+(c.minPrice!=null?' · '+(isCityTripView()?'Gesamtpreis ab ':'ab ')+euro(c.minPrice):'');
      const marker=L.marker(c.point,{icon,title:label,alt:label,keyboard:true,zIndexOffset:state==='selected'?1000:0}).addTo(layer);
      marker.bindTooltip(el('span','',label),{direction:'top',offset:[0,-9]});
      marker.on('click',e=>{
        const original=e.originalEvent;
        const keyboard=original?.type==='keypress'||original?.type==='keydown'||original?.detail===0;
        let code=c.code;
        if(!keyboard&&Number.isFinite(original?.clientX)&&Number.isFinite(original?.clientY)){
          const click=map.mouseEventToContainerPoint(original);
          const points=groups.filter(g=>g.point).map(g=>{const p=map.latLngToContainerPoint(g.point);return {code:g.code,x:p.x,y:p.y};});
          code=nearestCityPoint(points,click.x,click.y,c.code);
        }
        chooseCity(code,keyboard||document.activeElement===marker.getElement());
      });
      const node=marker.getElement();if(node){node.dataset.cityCode=c.code;node.setAttribute('role','button');node.setAttribute('aria-label',label);node.setAttribute('aria-pressed',String(state==='selected'));}
    }
    const home=val('city-home'),name=$('city-home').selectedOptions[0]?.textContent||'';
    $('map-description').textContent=$('city-trip-only').checked?fmtInt(groups.length)+' Städte in kompletten Reisen'+(home?' · Start: '+name:' · Start: Wien, Bratislava oder Budapest'):home?fmtInt(groups.length)+' Städte mit passenden Verbindungen · '+name:fmtInt(groups.length)+' Städte · je ein Punkt an repräsentativem Flughafen oder Stadtposition'+(cityOnlyMatching||val('city-direction')==='roundtrip'?'':' · graue Punkte ohne passende Flüge');
  } else if(view==='flights'&&graphMode){
    const edges=graphEdges(results);const ports=new Set();
    for(const edge of edges){
      const a=airportPoint(catalogue.airports,edge.origin),b=airportPoint(catalogue.airports,edge.destination);
      if(!a||!b)continue;ports.add(edge.origin);ports.add(edge.destination);
      const line=L.polyline([a,b],{color:color(edge),weight:2,opacity:.5,dashArray:isFerry(edge)?'1 5':isRail(edge)?'3 4':isTimed(edge)?null:'6 5'}).addTo(layer);
      line.bindTooltip(el('span','',edge.origin+' → '+edge.destination+' · ab '+euro(edge.price)+' · '+edge.count+' Verbindungen'));
      line.on('click',()=>select(edge.id,false));
    }
    for(const code of ports){const p=airportPoint(catalogue.airports,code);if(!p)continue;mapBounds.push(p);const m=L.circleMarker(p,{radius:5,color:'#173c51',fillColor:'#f6ffff',fillOpacity:1,weight:1.6}).addTo(layer);const label=el('div','',airportLabel(code)+' ('+code+')');m.bindTooltip(label);}
    $('map-description').textContent='Gefiltertes Verkehrsnetz · Linien schematisch · '+ports.size+' Orte';
  } else if(item){
    const legs=view==='routes'?item.legsResolved:[item],locations=new Map();
    function point(code,no,end){const p=airportPoint(catalogue.airports,code);if(!p)return;if(!locations.has(code))locations.set(code,{p,nums:[],end:false});const m=locations.get(code);m.nums.push(no);m.end||=end;return p;}
    legs.forEach((f,i)=>{
      if(i>0&&legs[i-1].destination!==f.origin){const a=airportPoint(catalogue.airports,legs[i-1].destination),b=airportPoint(catalogue.airports,f.origin);if(a&&b){const transfer=L.polyline([a,b],{color:'#566975',weight:2,opacity:.85,dashArray:'2 5'}).addTo(layer);transfer.bindTooltip(el('span','','Transfer '+legs[i-1].destination+' → '+f.origin+' · separat'));if(!selectedLeg)mapBounds.push(a,b);}}
      const a=point(f.origin,i===0?0:i,i===0),b=point(f.destination,i+1,i===legs.length-1);
      if(!a||!b)return;
      const active=selectedLeg===0||selectedLeg===i+1;
      const line=L.polyline([a,b],{color:color(f),weight:active?4:2,opacity:active?.9:.35,dashArray:isFerry(f)?'1 5':isRail(f)?'3 4':isTimed(f)?null:'8 6'}).addTo(layer);
      line.bindPopup(popup(f,'Verbindung '+(i+1)));line.on('click',()=>{selectedLeg=i+1;});
      if(active){mapBounds.push(a,b);}
    });
    for(const [code,m] of locations){const nums=[...new Set(m.nums)];const icon=L.divIcon({className:'marker-number'+(m.end?' endpoint':''),html:nums.join('/'),iconSize:[30,30],iconAnchor:[15,15]});const marker=L.marker(m.p,{icon,title:airportLabel(code)+' '+code}).addTo(layer);const note=el('div');append(note,el('strong','',airportLabel(code)+' ('+code+')'),el('div','',catalogue.airports[code]?.name||code));marker.bindPopup(note);}
    $('map-description').textContent='Flughafen- / Bahnhof- / Hafenpositionen · '+legs.length+' '+(legs.length===1?'Verbindung':'Verbindungen')+' · Linien schematisch';
  } else $('map-description').textContent='Keine passenden Flugstrecken';
  if(fit)fitMap();
}
async function json(path){const res=await fetch(path,{cache:'no-cache'});if(!res.ok)throw new Error(path+': HTTP '+res.status);return res.json();}
function exportResults(){
  if(!results.length)return;
  const rows=isRouteView()?[['Route','Beginn','Ende','Startflughafen','Endflughafen','Ziele','Reisetage','Gesamtpreis EUR','Strecken','Verkehrsmittel','Beobachtung','Buchungslinks'],...results.map(r=>[r.catalog_id||r.id,r.date,r.arrival,r.start,r.end,r.names.join(' → '),r.duration,r.total.toFixed(2),r.legsResolved.length,modeCount(r.legsResolved),fareStateLabel(r.fareState)+' · '+(r.allTimed?'Exakte Zeiten':'Zeiten offen'),r.legsResolved.map(safeBookingUrl).join(' | ')])]:[['Verbindungs-ID','Datum','Abfahrt','Ankunftsdatum','Ankunft','Von','Nach','Preis EUR','Verkehrsmittel','Anbieter','Nummer','Bahnhof von','Bahnhof nach','Status','Buchungslink'],...results.map(f=>[f.id,f.date,f.departure_time,f.arrival_date,f.arrival_time,f.origin,f.destination,f.price==null?'':Number(f.price).toFixed(2),transportKey(f),f.operator||f.airline,f.flight,f.origin_station,f.destination_station,fareStateLabel(f.fareState)+' · '+f.status,safeBookingUrl(f)])];
  const quote=v=>{let s=String(v??'');if(/^[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
  const csv='\ufeff'+rows.map(row=>row.map(quote).join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='backpackmaxxin-'+view+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function wire(){
  $('filters').addEventListener('submit',e=>e.preventDefault());
  $('filters').addEventListener('input',e=>{if(['include','exclude'].includes(e.target.id))return;
    if(e.target.id==='transport'){
      if(['rail','ferry'].includes(val('transport')))$('airline').value='';
      if(val('transport')==='flight')$('rail-operator').value='';
      $('airline').disabled=['rail','ferry'].includes(val('transport'));$('rail-operator').disabled=val('transport')==='flight';$('flight-endpoints').disabled=['rail','ferry'].includes(val('transport'));
    }
    refresh(true,view!=='cities');});
  $('include').addEventListener('change',()=>cityChoice(includeSet,excludeSet,'include'));
  $('exclude').addEventListener('change',()=>cityChoice(excludeSet,includeSet,'exclude'));
  $('sort').addEventListener('change',()=>refresh(true,view!=='cities'));$('export').addEventListener('click',exportResults);
  $('reset').addEventListener('click',reset);
  $('tab-routes').addEventListener('click',()=>setView('routes'));
  $('tab-flights').addEventListener('click',()=>setView('flights'));
  $('tab-cities').addEventListener('click',()=>setView('cities'));
  $('city-select').addEventListener('change',()=>chooseCity(val('city-select')));
  $('city-direction').addEventListener('change',()=>{selectedId=null;openGroupKey=null;refresh(true,Boolean(val('city-home'))||val('city-direction')==='roundtrip');});
  $('city-home').addEventListener('change',()=>{selectedId=null;openGroupKey=null;refresh(true,true);});
  $('city-trip-only').addEventListener('change',()=>{selectedId=null;openGroupKey=null;syncRouteFilters();updateSortOptions();refresh(true,true);});
  $('city-only-matching').addEventListener('change',()=>{cityOnlyMatching=$('city-only-matching').checked;refresh(true,true);});
  $('more').addEventListener('click',()=>{shown+=30;renderList();resultCount();});
  $('fit').addEventListener('click',()=>{selectedLeg=0;drawMap(true)});
  $('expand-map').addEventListener('click',toggleMapSize);
  const filterToggle=button('Einblenden / ausblenden','outline',()=>{const parent=document.querySelector('.filters');const hidden=parent.classList.toggle('collapsed');filterToggle.setAttribute('aria-expanded',String(!hidden));filterToggle.textContent=hidden?'Filter einblenden':'Filter ausblenden';});filterToggle.id='filter-toggle';filterToggle.setAttribute('aria-controls','filters');filterToggle.setAttribute('aria-expanded','true');filterToggle.textContent='Filter ausblenden';document.querySelector('.filter-head').append(filterToggle);
}
function displayCatalogue(){
  $('route-count').textContent=fmtInt(catalogue.routes.length);$('flight-count').textContent=fmtInt(catalogue.metadata.flightCount);$('metro-count').textContent=fmtInt(catalogue.cityNames.size);
  const stamp=catalogue.stamp,coverage=catalogue.coverage;
  $('updated').textContent='Recherche: '+(stamp?dateLabel(String(stamp).slice(0,10)):'Datum offen')+(coverage?' · '+fmtInt(coverage.existing_priced)+' / '+fmtInt(coverage.existing_unique_dates)+' alte Flugdaten neu bepreist':'')+(catalogue.unresolved?' · '+catalogue.unresolved+' nicht auflösbare Routen':'');
}
async function loadFullCatalogue(){
  const [f,r,a,s,c,rail,manifest]=await Promise.all([json('data/flights.json'),json('data/routes.json'),json('data/airports.json'),json('data/summary.json').catch(()=>null),json('data/fare-checks.json'),json('data/rail.json'),json('data/audit-index.json')]);
  if(manifest.schema!==1||!Array.isArray(manifest.batches))throw Error('Invalid audit index');
  const batches=await Promise.all(manifest.batches.map(path=>{
    if(!/^audit-batches\/[a-zA-Z0-9_-]+\.json$/.test(path))throw Error('Invalid audit batch path');
    return json('data/'+path);
  }));
  const merged=mergeAuditBatches({flights:f,routes:r,airports:a,checks:c,rail},batches);
  const complete=enrich(merged.flights,merged.routes,merged.airports,merged.checks,merged.rail);
  return {...complete,metadata:catalogueMetadata(complete),stamp:s?.updated||r.updated||f.updated||'',coverage:c?.coverage};
}
function showFullLoad(){
  // Never present a compact route projection as the complete flight network.
  results=[];groups=[];cityGroups=[];cityBaseFlights=[];selectedId=null;openGroupKey=null;
  $('export').disabled=true;$('more').hidden=true;$('detail').replaceChildren();layer?.clearLayers();
  $('map-description').textContent=fullLoadError?'Verbindungskatalog nicht verfügbar':'Vollständiger Verbindungskatalog wird geladen …';
  if(view==='cities'){$('city-select').replaceChildren(new Option('Verbindungen werden geladen …',''));$('city-selection').textContent='Vollständige Einzelverbindungen werden geladen …';}
  const error=Boolean(fullLoadError),notice=el('div','empty'+(error?' load-error':''));
  $('result-count').textContent=error?'Verbindungen konnten nicht geladen werden':'Einzelverbindungen werden geladen …';
  append(notice,el('strong','',error?'Der vollständige Katalog konnte nicht geladen werden.':'Vollständiger Verbindungskatalog wird geladen …'),
    el('p','','Komplette Reisen bleiben im Routenreiter verfügbar.'));
  if(error)notice.append(button('Erneut versuchen','more',()=>{fullLoadError=null;refresh();}),button('Seite neu laden','outline',()=>location.reload()));
  $('list').replaceChildren(notice);
  if(fullLoad||error)return;
  const startup=catalogue;
  // Published full snapshots are content-addressed and tied to the exact
  // startup token; a stale/missing file must never mix catalogues.
  const loading=startup.fullPath?json('data/'+startup.fullPath).then(p=>decodeFullProjection(p,startup)):loadFullCatalogue();
  fullLoad=loading.then(complete=>{
    catalogue=complete;displayCatalogue();populate();syncRouteFilters();refresh(true,true);
  }).catch(e=>{fullLoadError=e;console.error(e);if(!isRouteView())showFullLoad();}).finally(()=>{fullLoad=null;});
}
wire();
(async()=>{
  try{
    // Build-time projection is optional; local raw checkout and failed cached
    // projections both fall back to the original authoritative audit data.
    try{catalogue=decodeStartupProjection(await json('data/startup-v1.json'));}
    catch(e){catalogue=await loadFullCatalogue();}
    displayCatalogue();populate();syncRouteFilters();refresh();
    window.addEventListener('load',()=>{if(!map&&window.L)drawMap(true)},{once:true});
  }catch(e){$('updated').textContent='Daten konnten nicht geladen werden';$('result-count').textContent='Fehler beim Laden';const error=el('div','empty load-error');append(error,el('strong','','Katalog konnte nicht geladen werden.'),el('p','','Seite neu laden oder Daten auf GitHub prüfen.'),button('Neu laden','more',()=>location.reload()));$('list').replaceChildren(error);$('map').hidden=true;$('map-fallback').hidden=false;console.error(e);}
})();
