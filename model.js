// Pure selection and presentation model. No browser APIs.
export const DATE_FROM = '2027-07-01';
export const DATE_TO = '2027-08-31';
export const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const CARRIERS={wizz:'Wizz Air',ryanair:'Ryanair',vueling:'Vueling',norwegian:'Norwegian',easyjet:'easyJet',eurowings:'Eurowings',transavia:'Transavia',volotea:'Volotea',pegasus:'Pegasus',airserbia:'Air Serbia',airbaltic:'airBaltic',aerlingus:'Aer Lingus',sas:'SAS',aegean:'Aegean',tapairportugal:'TAP Air Portugal',jet2:'Jet2',lot:'LOT Polish Airlines',croatiaairlines:'Croatia Airlines',aireuropa:'Air Europa',smartwings:'Smartwings',aircorsica:'Air Corsica',skyexpress:'SKY express',binter:'Binter',canaryfly:'Canaryfly',ajet:'AJet',sunexpress:'SunExpress',airmontenegro:'Air Montenegro',aeroitalia:'Aeroitalia',itaairways:'ITA Airways',iberia:'Iberia',tarom:'TAROM',rail:'Bahn',ferry:'Fähre',other:'Sonstige'};
export const airlineKey=airline=>{const a=normalize(airline);if(/wizz/.test(a))return 'wizz';if(/jet\s*2/.test(a))return 'jet2';if(/^lot(?:\s|$)/.test(a))return 'lot';if(/ryanair|malta air|buzz|lauda/.test(a))return 'ryanair';if(a==='rail'||a==='bahn'||a==='train')return 'rail';if(a==='ferry'||a==='fähre'||a==='fahre')return 'ferry';for(const k of Object.keys(CARRIERS))if(!['wizz','ryanair','rail','other'].includes(k)&&a.replace(/[^a-z]/g,'').includes(k))return k;return 'other';};
export const airlineLabel=key=>CARRIERS[key]||key;
export const isRail=f=>f?.mode==='rail'||airlineKey(f?.airline)==='rail';
export const isFerry=f=>f?.mode==='ferry'||airlineKey(f?.airline)==='ferry';
export const transportKey=f=>isRail(f)?'rail':isFerry(f)?'ferry':'flight';
export const isSurface=f=>transportKey(f)!=='flight';
export const transportLabel=f=>({flight:'Flug',rail:'Bahn',ferry:'Fähre'})[transportKey(f)];
export const isTimed = f => Boolean(f && /^\d{2}:\d{2}/.test(f.departure_time ?? '') && /^\d{2}:\d{2}/.test(f.arrival_time ?? '') && /^\d{4}-\d{2}-\d{2}$/.test(f.arrival_date ?? '') && !/unconfirmed/i.test(f.status ?? ''));
export const daysBetween = (start,end) => Math.round((Date.parse(end+'T00:00:00Z')-Date.parse(start+'T00:00:00Z'))/86400000);
export const numberOrNull = value => value === '' || value == null || !Number.isFinite(Number(value)) ? null : Number(value);
const cityKey = value => String(value ?? '').trim().toUpperCase();
// Official airport FAQ: flights resume July 19, 2027; rail in Eindhoven unaffected.
export const AIRPORT_CLOSURES={EIN:[{from:'2027-02-01',through:'2027-07-18',source:'https://www.eindhovenairport.nl/en/runway-closure-passengers'}]};
export function flightAllowed(f){
  if(isSurface(f))return true;
  const open=(code,day)=>!(AIRPORT_CLOSURES[code]??[]).some(c=>day>=c.from&&day<=c.through);
  return open(f.origin,f.date)&&open(f.destination,f.arrival_date||f.date);
}
const validDay = d => /^\d{4}-\d{2}-\d{2}$/.test(String(d??''));
export const aliases = {VIE:'Wien',BTS:'Bratislava',BUD:'Budapest',ROM:'Rom',ROME:'Rom',MIL:'Mailand',MILAN:'Mailand',BCN:'Barcelona',PAR:'Paris',PARIS:'Paris',LON:'London',LONDON:'London',GLA:'Glasgow',BFS:'Belfast',EDI:'Edinburgh',BER:'Berlin',WAW:'Warschau',WARSAW:'Warschau',WWA:'Warschau',VCE:'Venedig',VENICE:'Venedig',NAP:'Neapel',NAPLES:'Neapel',PMO:'Palermo',NCE:'Nizza',MLA:'Malta',CPH:'Kopenhagen',ATH:'Athen',PRG:'Prag',WRO:'Breslau',KRK:'Krakau',RMO:'Chișinău',BEG:'Belgrad',GDN:'Danzig',OHD:'Ohrid',SJJ:'Sarajevo',SOF:'Sofia',SKP:'Skopje',TIA:'Tirana',KSC:'Košice',BSL:'Basel',LUX:'Luxemburg',MAD:'Madrid',BRI:'Bari',BLQ:'Bologna',CTA:'Catania',PSA:'Pisa',TRN:'Turin',ZAD:'Zadar',SPU:'Split',DBV:'Dubrovnik',RIX:'Riga',VNO:'Vilnius',TLL:'Tallinn',LIS:'Lissabon',OPO:'Porto',DUB:'Dublin',OSL:'Oslo',ARN:'Stockholm',BRU:'Brüssel',AMS:'Amsterdam',AGP:'Málaga',VAR:'Warna',FCO:'Rom',CIA:'Rom',MXP:'Mailand',BGY:'Bergamo',BVA:'Paris',CDG:'Paris',ORY:'Paris',TSF:'Venedig',WMI:'Warschau'};
export const displayCity=(code,name)=>aliases[cityKey(code)] || name || code || 'Unbekannt';
export const dateLabel = value => {if(!validDay(value))return 'Datum offen';const [y,m,d]=value.split('-');return d+'.'+m+'.'+y;};
export const shortDate = value => validDay(value)?value.slice(8,10)+'.'+value.slice(5,7)+'.':'Datum offen';
export const euro = value => value!=null&&Number.isFinite(Number(value))?new Intl.NumberFormat('de-AT',{style:'currency',currency:'EUR'}).format(Number(value)):'–';
export const fareKey=f=>[airlineKey(f.airline),f.origin,f.destination,f.date,...(isSurface(f)?[f.operator,f.departure_time||'']:[])].join('|');
export const fareStateLabel=state=>({checked:'Preis neu geprüft',indicative:'Richtpreis · Verfügbarkeit offen',advertised:'Veröffentlichter Preis · prüfen',partial:'Teilweise neu geprüft',unverified:'Historischer Preis',unavailable:'Kein aktueller Preis',invalid:'Aufenthalt verändert',schedule_only:'Fahrplan · Preis offen'})[state]||'Historischer Preis';
function applyFare(f,checks){
  const check=checks?.[fareKey(f)];
  if(!check)return {...f,fareState:'unverified',historicalPrice:f.price};
  if(!['priced','advertised'].includes(check.status))return {...f,fareState:check.status==='not_returned'||check.status==='unavailable'||check.status==='sold_out'?'unavailable':'unverified',fareCheck:check,historicalPrice:f.price};
  const timed=Boolean(check.departure_time&&check.arrival_time&&check.arrival_date);
  const sameTime=f.departure_time===check.departure_time&&f.arrival_time===check.arrival_time&&f.arrival_date===check.arrival_date;
  return {...f,price:check.price,historicalPrice:f.price,fareState:check.status==='advertised'?'advertised':'checked',fareCheck:check,checked:check.checked,
    departure_time:check.departure_time||null,arrival_time:check.arrival_time||null,arrival_date:check.arrival_date||null,
    flight:check.flight||(sameTime?f.flight:null),source:check.source||f.source,booking_url:check.booking_url||f.booking_url,
    fare_note:check.note||f.fare_note,status:check.status==='advertised'?'published dated fare indication (times unconfirmed)':timed?'official dated fare':'official calendar dated fare (times unconfirmed)'};
}
// Append-only audit shards preserve historical records and source indexes.
// A file is immutable once published; newer shards override only their explicit fare keys.
export function mergeAuditBatches(base,batches=[]){
  const flights={...base.flights,flights:[...(base.flights?.flights??[])]};
  const routes={...base.routes,routes:[...(base.routes?.routes??[])]};
  const airports={...base.airports,airports:{...base.airports?.airports}};
  const checks={...base.checks,sources:[...(base.checks?.sources??[])],airports:{...base.checks?.airports},checks:{...base.checks?.checks}};
  const rail={...base.rail,stations:{...base.rail?.stations},connections:[...(base.rail?.connections??[])],legs:[...(base.rail?.legs??[])],routes:[...(base.rail?.routes??[])]};
  const surfaceIds=new Set([...rail.connections,...rail.legs].map(x=>x.id)),surfaceRouteIds=new Set(rail.routes.map(x=>x.id));
  const sourceIndex=new Map(checks.sources.map((v,i)=>[v,i]));
  const flightIds=new Set(flights.flights.map(f=>f.id)),routeIds=new Set(routes.routes.map(r=>r.id));
  for(const b of batches){
    if(b?.schema!==1)throw Error('Unsupported audit batch schema');
    for(const f of b.flights??[]){if(flightIds.has(f.id))throw Error('Duplicate audit flight ID '+f.id);flightIds.add(f.id);flights.flights.push(f);}
    for(const r of b.routes??[]){if(routeIds.has(r.id))throw Error('Duplicate audit route ID '+r.id);routeIds.add(r.id);routes.routes.push(r);}
    Object.assign(airports.airports,b.airports??{});
    if(b.rail){Object.assign(rail.stations,b.rail.stations??{});for(const field of ['connections','legs'])for(const x of b.rail[field]??[]){if(surfaceIds.has(x.id))throw Error('Duplicate surface leg ID '+x.id);surfaceIds.add(x.id);rail[field].push(x);}for(const x of b.rail.routes??[]){if(surfaceRouteIds.has(x.id)||routeIds.has(x.id))throw Error('Duplicate surface route ID '+x.id);surfaceRouteIds.add(x.id);rail.routes.push(x);}rail.updated=b.updated??rail.updated;}
    const c=b.fare_checks??{};Object.assign(checks.airports,c.airports??{});
    const sourceMap=(c.sources??[]).map(u=>{if(!sourceIndex.has(u)){sourceIndex.set(u,checks.sources.length);checks.sources.push(u);}return sourceIndex.get(u);});
    for(const [k,v] of Object.entries(c.checks??{})){
      const row=[...v];if(sourceMap[row[5]]==null)throw Error('Missing audit source '+k);
      row[5]=sourceMap[row[5]];row[8]=row[8]??b.updated??checks.updated;checks.checks[k]=row;
    }
    if(b.updated){flights.updated=b.updated;routes.updated=b.updated;airports.updated=b.updated;}
  }
  return {flights,routes,airports,checks,rail};
}
export function decodeFareChecks(data){
  if(!data||data.schema!==2)return data;
  const checks={};
  for(const [key,row] of Object.entries(data.checks??{})){
    const [al,origin,destination,date]=key.split('|'),[status,price,departure_time,arrival_date,arrival_time,src,flight,explicitBooking,checkedAt,note]=row;
    const airline=airlineLabel(al),from=data.airports?.[origin]??[origin,origin],to=data.airports?.[destination]??[destination,destination];
    const booking_url=explicitBooking||(al==='wizz'?`https://wizzair.com/en-gb/booking/select-flight/${origin}/${destination}/${date}/null/1/0/0/null`:al==='ryanair'?`https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut=${date}&isReturn=false&originIata=${origin}&destinationIata=${destination}`:data.sources?.[src]);
    checks[key]={status,price,departure_time,arrival_date,arrival_time,flight,source:data.sources?.[src],checked:checkedAt||data.updated,note,origin,destination,date,airline,from_city:from[0],from_name:from[1],to_city:to[0],to_name:to[1],booking_url};
  }
  return {...data,checks};
}
export function enrich(flightsData,routesData,airportsData,checksData=null,railData=null){
  checksData=decodeFareChecks(checksData);
  const originalFlights=Array.isArray(flightsData?.flights)?flightsData.flights:[];
  const flights=(checksData?originalFlights.map(f=>applyFare(f,checksData.checks)):originalFlights).filter(flightAllowed);
  const airports={...(airportsData?.airports??{}),...(railData?.stations??{})};
  // Display every new priced date without duplicating all of it in the historical graph.
  if(checksData){
    const represented=new Set(originalFlights.map(fareKey));
    for(const [key,c] of Object.entries(checksData.checks??{})){
      if(!['priced','advertised'].includes(c.status)||c.price>=60||represented.has(key)||!airports[c.origin]||!airports[c.destination]||!flightAllowed(c))continue;
      flights.push(applyFare({id:'current-'+key,origin:c.origin,destination:c.destination,date:c.date,price:c.price,airline:c.airline,
        from_city:c.from_city,to_city:c.to_city,from_name:c.from_name,to_name:c.to_name,booking_url:c.booking_url},checksData.checks));
    }
  }
  // Standalone train corridors have no assigned date; date-specific train offers
  // and planned rail legs are kept separate so itinerary placeholders never pass
  // as bookable individual train departures.
  const railEntries=Array.isArray(railData?.connections)?railData.connections:[];
  flights.push(...railEntries);
  const flightById=new Map([...flights,...(railData?.legs??[])].map(f=>[String(f.id),f]));
  const cityNames=new Map();
  for(const f of flights){
    for(const direction of ['from','to']){
      const code=cityKey(f[direction+'_city']||f[direction==='from'?'origin':'destination']);
      if(code) cityNames.set(code,displayCity(code,f[direction+'_name']));
    }
  }
  const routeList=[...(Array.isArray(routesData?.routes)?routesData.routes:[]),...(railData?.routes??[])];
  const routes=routeList.map(r=>{
    const legs=(r.legs??[]).map(id=>flightById.get(String(id)));
    if(!legs.length||legs.some(f=>!f))return null;
    const start=r.start_airport||legs[0].origin;
    const end=r.final_airport||legs.at(-1).destination;
    const date=legs[0].date, arrival=validDay(legs.at(-1).arrival_date)?legs.at(-1).arrival_date:legs.at(-1).date;
    const total=checksData?Math.round(legs.reduce((s,f)=>s+Number(f.price),0)*100)/100:Number(r.total??legs.reduce((s,f)=>s+Number(f.price),0));
    const cityCodes=(r.cities??legs.slice(0,-1).map(f=>f.to_city||f.destination)).map(cityKey);
    const names=cityCodes.map((code,i)=>displayCity(code,r.city_names?.[i]||cityNames.get(code)));
    cityCodes.forEach((code,i)=>cityNames.set(code,names[i]));
    const allTimed=(checksData||!r.some_times_unconfirmed)&&legs.every(isTimed);
    const airlines=[...new Set(legs.filter(f=>!isSurface(f)).map(f=>airlineKey(f.airline)))];
    const modes=[...new Set(legs.map(transportKey))],railCount=legs.filter(isRail).length,ferryCount=legs.filter(isFerry).length;
    const maxLeg=Math.max(...legs.map(f=>Number(f.price)));
    const duration=Math.max(1,daysBetween(date,arrival)+1);
    const originalNights=Array.isArray(r.nights_by_city)?r.nights_by_city.map(Number):[];
    const nights=checksData?legs.slice(0,-1).map((f,i)=>validDay(f.arrival_date)?daysBetween(f.arrival_date,legs[i+1].date):originalNights[i]):originalNights;
    const invalidStay=checksData&&nights.some(n=>!Number.isFinite(n)||n<2||n>4);
    const counts=legs.filter(f=>f.fareState==='checked').length;
    const estimates=legs.filter(f=>['indicative','advertised'].includes(f.fareState)).length;
    const fareState=invalidStay?'invalid':legs.some(f=>f.fareState==='unavailable')?'unavailable':counts===legs.length?'checked':estimates&&counts+estimates===legs.length?'indicative':counts||estimates?'partial':'unverified';
    const currentOvernight=checksData?legs.filter(f=>validDay(f.arrival_date)&&f.arrival_date!==f.date).map(f=>f.origin+'→'+f.destination):r.overnight_flights;
    return {...r,historicalTotal:r.total,fareState,checkedLegs:counts,overnight_flights:currentOvernight,legsResolved:legs,start,end,date,arrival,total,cityCodes,names,allTimed,airlines,modes,railCount,ferryCount,maxLeg,duration,nights,average:total/legs.length,search:normalize([r.name,r.catalog_id,start,end,...names,...(r.city_names??[]),...cityCodes,...legs.flatMap(f=>[f.from_name,f.to_name,f.from_city,f.to_city,f.origin,f.destination,f.flight,f.airline,f.operator,f.origin_station,f.destination_station])].join(' '))};
  }).filter(Boolean);
  return {flights,routes,airports,flightById,cityNames,unresolved:routeList.length-routes.length};
}
const containsTerms=(hay,q)=>normalize(q).split(/\s+/).filter(Boolean).every(term=>hay.includes(term));
const between=(n,min,max)=>(min==null||n>=min)&&(max==null||n<=max);
function dateWindow(date,arrival,f){return (!f.fromDate||date>=f.fromDate)&&(!f.toDate||arrival<=f.toDate);}
function priceStateMatches(state,mode){
  return !mode||mode==='all'||mode==='checked'&&state==='checked'||mode==='checked_estimates'&&['checked','indicative','advertised'].includes(state)||mode==='estimates'&&['indicative','advertised'].includes(state)||mode==='partial'&&['partial','unverified'].includes(state)||mode==='unavailable'&&['unavailable','invalid'].includes(state)||mode==='schedule'&&state==='schedule_only';
}
function uniqueBy(items,key){const seen=new Set();return items.filter(item=>{const k=key(item);if(seen.has(k))return false;seen.add(k);return true;});}
export function filterRoutes(routes,f={}){
  const result=routes.filter(r=>{
    if(!priceStateMatches(r.fareState,f.priceStatus))return false;
    const modes=r.modes??['flight'];
    if(['flight','rail','ferry'].includes(f.transport)&&(modes.length!==1||modes[0]!==f.transport)||f.transport==='mixed'&&modes.length<2)return false;
    if(!dateWindow(r.date,r.arrival,f))return false;
    if(f.include?.length&&(f.includeMode==='any'?!f.include.some(c=>r.cityCodes.includes(cityKey(c))):f.include.some(c=>!r.cityCodes.includes(cityKey(c)))))return false;
    if(f.exclude?.some(c=>r.cityCodes.includes(cityKey(c))))return false;
    if(!containsTerms(r.search,f.query))return false;
    if(f.start&&r.start!==f.start||f.end&&r.end!==f.end)return false;
    if(f.flightEndpoints){
      const first=r.legsResolved?.[0],last=r.legsResolved?.at(-1);
      const firstFlight=Boolean(first&&!isSurface(first)),lastFlight=Boolean(last&&!isSurface(last));
      if(f.flightEndpoints==='first'&&!firstFlight||f.flightEndpoints==='last'&&!lastFlight||f.flightEndpoints==='both'&&!(firstFlight&&lastFlight)||f.flightEndpoints==='either'&&!(firstFlight||lastFlight))return false;
    }
    if(f.total!=null&&r.total>f.total+1e-8||f.perLeg!=null&&r.maxLeg>f.perLeg+1e-8)return false;
    if(!between(r.duration,f.minDays,f.maxDays)||!between(r.cityCodes.length,f.minCities,f.maxCities))return false;
    if((f.minStay!=null||f.maxStay!=null)&&(!r.nights.length||r.nights.some(n=>!between(n,f.minStay,f.maxStay))))return false;
    if(f.railOperator&&!r.legsResolved.some(x=>isSurface(x)&&x.operator===f.railOperator))return false;
    if(f.airline==='mixed'&&!(r.airlines.includes('ryanair')&&r.airlines.includes('wizz')))return false;
    if(f.airline==='multi'&&r.airlines.length<2)return false;
    if(f.airline&&!['mixed','multi'].includes(f.airline)&&(r.airlines.length!==1||r.airlines[0]!==f.airline))return false;
    if(f.verification==='timed'&&!r.allTimed||f.verification==='provisional'&&r.allTimed)return false;
    if(f.noAirportChanges&&r.airport_changes?.length)return false;
    if(f.noOvernight&&(r.overnight_flights?.length||r.legsResolved.some(x=>!isTimed(x)||x.arrival_date!==x.date)))return false;
    return true;
  });
  return ['checked','checked_estimates','estimates'].includes(f.priceStatus)?uniqueBy(result,r=>r.legsResolved.map(fareKey).join('~')):result;
}
export function filterFlights(flights,f={}){
  const result=flights.filter(x=>{
    if(!priceStateMatches(x.fareState,f.priceStatus))return false;
    if(['flight','rail','ferry'].includes(f.transport)&&transportKey(x)!==f.transport)return false;
    if((!isSurface(x)||x.date)&&!dateWindow(x.date,x.arrival_date||x.date,f))return false;
    if(f.origin&&x.origin!==f.origin||f.destination&&x.destination!==f.destination)return false;
    if(x.price==null&&f.perLeg!=null&&f.priceStatus!=='schedule'||f.perLeg!=null&&x.price!=null&&Number(x.price)>f.perLeg+1e-8)return false;
    if(f.railOperator&&(!isSurface(x)||x.operator!==f.railOperator))return false;
    if(f.airline&&!['mixed','multi'].includes(f.airline)&&(!isSurface(x)?airlineKey(x.airline)!==f.airline:true))return false;
    if(f.verification==='timed'&&!isTimed(x)||f.verification==='provisional'&&isTimed(x))return false;
    return containsTerms(normalize([x.from_name,x.to_name,x.origin,x.destination,x.from_city,x.to_city,x.flight,x.airline,x.operator,x.origin_station,x.destination_station,displayCity(x.from_city),displayCity(x.to_city)].join(' ')),f.query);
  });
  return ['checked','checked_estimates','estimates'].includes(f.priceStatus)?uniqueBy(result,fareKey):result;
}
export function sortRoutes(routes,mode='price'){
  const cmp=(a,b)=>{switch(mode){case 'price-desc':return b.total-a.total;case 'cities':return b.cityCodes.length-a.cityCodes.length;case 'days':return a.duration-b.duration;case 'longest':return b.duration-a.duration;case 'date':return a.date.localeCompare(b.date);case 'average':return a.average-b.average;default:return a.total-b.total;}};
  return [...routes].sort((a,b)=>cmp(a,b)||a.total-b.total||String(a.date||'9999').localeCompare(String(b.date||'9999'))||String(a.id).localeCompare(String(b.id)));
}
export function sortFlights(flights,mode='price'){
  return [...flights].sort((a,b)=>(mode==='date'?String(a.date||'9999').localeCompare(String(b.date||'9999')):a.price==null?b.price==null?0:1:b.price==null?-1:mode==='price-desc'?Number(b.price)-Number(a.price):Number(a.price)-Number(b.price))||String(a.date||'9999').localeCompare(String(b.date||'9999'))||String(a.id).localeCompare(String(b.id)));
}
const AIRLINE_HOSTS={ryanair:'ryanair.com',wizz:'wizzair.com',vueling:'vueling.com',norwegian:'norwegian.com',easyjet:'easyjet.com',eurowings:'eurowings.com',transavia:'transavia.com',volotea:'volotea.com',pegasus:'flypgs.com',airserbia:'airserbia.com',airbaltic:'airbaltic.com',aerlingus:'aerlingus.com',sas:'flysas.com',aegean:'aegeanair.com',skyexpress:'skyexpress.gr',binter:'bintercanarias.com',canaryfly:'canaryfly.es',tapairportugal:'flytap.com',aireuropa:'aireuropa.com',aircorsica:'aircorsica.com',smartwings:'smartwings.com',croatiaairlines:'croatiaairlines.com',lot:'lot.com',jet2:'jet2.com',ajet:'ajet.com',sunexpress:'sunexpress.com',airmontenegro:'airmontenegro.com',aeroitalia:'aeroitalia.com',itaairways:'ita-airways.com',iberia:'iberia.com',tarom:'tarom.ro'};
export function safeBookingUrl(f){
  const key=airlineKey(f.airline),domain=AIRLINE_HOSTS[key];
  try{const u=new URL(f.booking_url||f.source);if(u.protocol==='https:'&&!u.username&&!u.password&&(isSurface(f)||domain&&(u.hostname===domain||u.hostname.endsWith('.'+domain))))return u.href;}catch{}
  return domain?'https://'+(key==='ajet'?'':'www.')+domain+'/':'';
}
export const airportPoint = (airports,code)=>{const a=airports[code];return a&&Number.isFinite(Number(a.lat))&&Number.isFinite(Number(a.lon))&&a.lat!=null&&a.lon!=null?[Number(a.lat),Number(a.lon)]:null;};
export function graphEdges(flights){
  const map=new Map();
  for(const f of flights){
    const key=f.origin+'-'+f.destination+'-'+airlineKey(f.airline);
    const old=map.get(key);
    if(!old)map.set(key,{...f,count:1});else{old.count++;if((old.price==null&&f.price!=null||f.price!=null&&Number(f.price)<Number(old.price)))Object.assign(old,{...f,count:old.count});}
  }
  return [...map.values()];
}

// A city may use several airports. Put one dot at a real representative
// airport (the one with most observed flights), not an invented city centre.
// A compact reusable basis preserves airport frequency, ordering and the
// original first-seen city name; counts/prices are calculated from each filter.
export function createCityBasis(flights,airports,routeLegs=[]){
  const groups=new Map(),keys=new Set();
  for(const f of flights){
    const key=fareKey(f);if(keys.has(key))continue;keys.add(key);
    addCityFrequency(groups,airports,f);
  }
  return {groups:[...groups.values()].map(g=>({...g,frequency:[...g.frequency]})),
    representedRouteKeys:[...new Set(routeLegs.map(fareKey).filter(k=>keys.has(k)))]};
}
function addCityFrequency(groups,airports,f){
  for(const side of ['from','to']){
    const airport=side==='from'?f.origin:f.destination,code=cityKey(f[side+'_city']||airport);
    if(!code||!airportPoint(airports,airport))continue;
    if(!groups.has(code))groups.set(code,{code,name:displayCity(code,f[side+'_name']||airport),frequency:new Map()});
    const freq=groups.get(code).frequency;
    freq.set(airport,(freq.get(airport)||0)+1);
  }
}
export function cityCatalogueFromBasis(basis,airports,filtered=[],direction='inbound',extraLegs=[]){
  const groups=new Map(basis.groups.map(g=>[g.code,{...g,frequency:new Map(g.frequency),incoming:0,outgoing:0,matching:0,minPrice:null}]));
  if(extraLegs.length){
    const keys=new Set(basis.representedRouteKeys);
    for(const f of extraLegs){const k=fareKey(f);if(keys.has(k))continue;keys.add(k);addCityFrequency(groups,airports,f);}
  }
  for(const f of filtered){
    const from=cityKey(f.from_city||f.origin),to=cityKey(f.to_city||f.destination);
    if(groups.has(from))groups.get(from).outgoing=(groups.get(from).outgoing||0)+1;
    if(groups.has(to))groups.get(to).incoming=(groups.get(to).incoming||0)+1;
    const relevant=new Set(direction==='inbound'?[to]:direction==='outbound'?[from]:[from,to]);
    for(const code of relevant){
      const g=groups.get(code);if(!g)continue;
      g.matching=(g.matching||0)+1;
      const price=numberOrNull(f.price);
      if(price!=null&&(g.minPrice==null||price<g.minPrice))g.minPrice=price;
    }
  }
  return [...groups.values()].map(g=>{
    const codes=[...g.frequency].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([code])=>code);
    return {code:g.code,name:g.name,airports:codes,airport:codes[0],point:airportPoint(airports,codes[0]),incoming:g.incoming||0,outgoing:g.outgoing||0,matching:g.matching||0,minPrice:g.minPrice??null};
  }).sort((a,b)=>a.name.localeCompare(b.name,'de')||a.code.localeCompare(b.code));
}
export function cityCatalogue(flights,airports,filtered=flights,direction='inbound'){
  return cityCatalogueFromBasis(createCityBasis(flights,airports),airports,filtered,direction);
}

export function flightsForCity(flights,code,direction='inbound'){
  if(!code)return [];
  const city=cityKey(code);
  return flights.filter(f=>{
    const from=cityKey(f.from_city||f.origin)===city,to=cityKey(f.to_city||f.destination)===city;
    return direction==='outbound'?from:['both','roundtrip'].includes(direction)?from||to:to;
  });
}

// Resolve overlaps by the pointer's actual position, not the marker whose
// larger interaction hitbox happened to be stacked on top.
export function nearestCityPoint(points,x,y,fallback,maxDistance=18){
  if(!Number.isFinite(x)||!Number.isFinite(y))return fallback;
  let best=fallback,distance=maxDistance*maxDistance;
  for(const p of points){
    const d=(p.x-x)**2+(p.y-y)**2;
    if(d<distance||(d===distance&&p.code===fallback)){distance=d;best=p.code;}
  }
  return best;
}

// Restrict the city explorer to direct connections between a selected home
// airport (or group of hubs) and another city. Do not mix in unrelated flights.
export const HOME_AIRPORTS=['VIE','BTS','BUD'];
export function homeAirportSet(value){
  return new Set(String(value??'').split(',').map(cityKey).filter(code=>HOME_AIRPORTS.includes(code)));
}
export function homeConnectedFlights(flights,homeSelection){
  const hubs=homeAirportSet(homeSelection);
  if(!hubs.size)return flights;
  return flights.filter(f=>hubs.has(isSurface(f)?f.from_city:f.origin)!==hubs.has(isSurface(f)?f.to_city:f.destination));
}
export function visibleCityGroups(groups,homeSelection,direction='inbound',onlyMatching=false){
  const hubs=homeAirportSet(homeSelection);
  return groups.filter(c=>{
    if(hubs.size&&hubs.has(c.code))return false;
    if(direction==='roundtrip'&&(!c.incoming||!c.outgoing))return false;
    return !(hubs.size||onlyMatching)||c.matching>0;
  });
}

// A city is a trip stop only when an actual catalogued itinerary starts
// and ends at an allowed hub. A direct flight alone is not a complete trip.
export function tripCityConnections(routes,filters={},homeSelection=''){
  const hubs=homeAirportSet(homeSelection),allowed=new Set(HOME_AIRPORTS);
  const trips=[],byCity=new Map(),matchedLegs=[];
  const fromCity=f=>cityKey(f.from_city||f.origin),toCity=f=>cityKey(f.to_city||f.destination);
  const matchesLeg=f=>(!filters.origin||f.origin===filters.origin)&&(!filters.destination||f.destination===filters.destination);
  for(const r of filterRoutes(routes,filters)){
    const first=r.legsResolved?.[0],last=r.legsResolved?.at(-1);
    // Verify the actual journey endpoints as well as the declared metadata.
    // Surface trips use the home city, aircraft use the selected airport.
    if(!first||!last||r.legsResolved.length<2||!allowed.has(r.start)||!allowed.has(r.end)||hubs.size&&!hubs.has(r.start)||['invalid','unavailable'].includes(r.fareState))continue;
    if((isSurface(first)?fromCity(first):first.origin)!==r.start||(isSurface(last)?toCity(last):last.destination)!==r.end)continue;
    const stops=new Set(r.cityCodes.filter(c=>!allowed.has(c)));
    const matched=r.legsResolved.filter(matchesLeg);
    if(!matched.length)continue;
    const incoming=new Set(matched.map(toCity)),outgoing=new Set(matched.map(fromCity));
    const eligible=[...stops].filter(code=>incoming.has(code)||outgoing.has(code));
    if(!eligible.length)continue;
    trips.push(r);matchedLegs.push(...matched);
    for(const code of eligible){
      if(!byCity.has(code))byCity.set(code,{inbound:[],outbound:[],both:[],roundtrip:[]});
      const g=byCity.get(code),arrives=incoming.has(code),departs=outgoing.has(code);
      if(arrives)g.inbound.push(r);
      if(departs)g.outbound.push(r);
      g.both.push(r);
      if(arrives&&departs)g.roundtrip.push(r);
    }
  }
  return {trips,cities:new Set(byCity.keys()),legs:uniqueBy(matchedLegs,f=>String(f.id)),byCity};
}

// A matching city leg identifies its complete itinerary. Never discard the
// journey's prefix/suffix and accidentally advertise a detached segment.
export function tripsForCity(tripData,code,direction='inbound'){
  const g=tripData.byCity.get(cityKey(code));
  return g?.[direction]??[];
}

// The city dropdown, marker counts, minimum prices and result list use the
// same exact set of eligible whole journeys for the selected direction.
export function tripCityCatalogue(flights,airports,tripData,direction='inbound',basis=null){
  const cities=basis?cityCatalogueFromBasis(basis,airports,tripData.legs,direction,tripData.legs):cityCatalogue([...flights,...tripData.legs],airports,tripData.legs,direction);
  return cities.flatMap(city=>{
    const trips=tripsForCity(tripData,city.code,direction);
    if(!trips.length)return [];
    return [{...city,incoming:tripsForCity(tripData,city.code,'inbound').length,outgoing:tripsForCity(tripData,city.code,'outbound').length,matching:trips.length,minPrice:trips.reduce((min,r)=>Math.min(min,r.total),Infinity)}];
  });
}

// Group filtered options by the direction of their city pair, or the exact
// ordered sightseeing-city sequence and home endpoints. Airport/operator
// variants stay available in the group instead of losing their dates.
export function groupKey(item,isRoute=false){
  return JSON.stringify(isRoute?['route',item.start,...item.cityCodes,item.end]:['connection',cityKey(item.from_city||item.origin),cityKey(item.to_city||item.destination)]);
}
export function groupResults(rows,isRoute=false,sort='price'){
  const groups=new Map();
  for(const item of rows){
    const key=groupKey(item,isRoute),price=numberOrNull(isRoute?item.total:item.price);
    let g=groups.get(key);
    if(!g){g={key,items:[],representative:item,minPrice:price,maxPrice:price,best:item,dates:new Map(),undated:[]};groups.set(key,g);}
    g.items.push(item);
    if(price!=null&&(g.minPrice==null||price<g.minPrice)){g.minPrice=price;g.best=item;}
    if(price!=null)g.maxPrice=g.maxPrice==null?price:Math.max(g.maxPrice,price);
    if(validDay(item.date)){
      if(!g.dates.has(item.date))g.dates.set(item.date,[]);
      g.dates.get(item.date).push(item);
    }else g.undated.push(item);
  }
  const arr=[...groups.values()];
  for(const g of arr){
    g.dateKeys=[...g.dates.keys()].sort();
    for(const entries of g.dates.values())entries.sort((a,b)=>(numberOrNull(isRoute?a.total:a.price)??Infinity)-(numberOrNull(isRoute?b.total:b.price)??Infinity)||String(a.id).localeCompare(String(b.id)));
    g.undated.sort((a,b)=>(numberOrNull(a.price)??Infinity)-(numberOrNull(b.price)??Infinity));
  }
  if(sort==='price'||sort==='price-desc')arr.sort((a,b)=>(a.minPrice==null?b.minPrice==null?0:1:b.minPrice==null?-1:(sort==='price'?1:-1)*(a.minPrice-b.minPrice))||a.key.localeCompare(b.key));
  return arr;
}
export function calendarMonth(month){
  if(!/^\d{4}-\d{2}$/.test(month))return [];
  const [y,m]=month.split('-').map(Number);if(m<1||m>12)return [];
  const pad=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(y,m,0)).getUTCDate();
  return [...Array(pad).fill(null),...Array.from({length:days},(_,i)=>month+'-'+String(i+1).padStart(2,'0'))];
}

// The startup projection is a derived, versioned snapshot, not a replacement
// for the immutable raw audit files. Keep every resolved route and its legs.
export const STARTUP_SCHEMA=1;
export function catalogueMetadata(c){
  const routeLegs=[...new Set(c.routes.flatMap(r=>r.legsResolved))];
  const aps=new Set(),carriers=new Set(),operators=new Set();
  for(const f of c.flights){
    aps.add(f.origin);aps.add(f.destination);
    if(isSurface(f)){if(f.operator)operators.add(f.operator);}else carriers.add(airlineKey(f.airline));
  }
  return {flightCount:c.flights.length,airportCodes:[...aps],carriers:[...carriers],operators:[...operators],
    basis:createCityBasis(c.flights,c.airports,routeLegs)};
}
// Column dictionaries remove repeated route metadata, city arrays and leg
// provenance without discarding fields. -1 denotes an absent property.
function packRecords(records){
  const keys=[...new Set(records.flatMap(Object.keys))],values=keys.map(()=>[]),indices=keys.map(()=>new Map());
  const rows=records.map(record=>keys.map((key,i)=>{
    const value=record[key];if(value===undefined)return -1;
    const token=JSON.stringify(value);
    if(!indices[i].has(token)){indices[i].set(token,values[i].length);values[i].push(value);}
    return indices[i].get(token);
  }));
  return {keys,values,rows};
}
function unpackRecords(p){
  if(!Array.isArray(p?.keys)||!Array.isArray(p.values)||p.values.length!==p.keys.length||
    p.keys.some(k=>typeof k!=='string'||['__proto__','constructor','prototype'].includes(k))||
    new Set(p.keys).size!==p.keys.length||p.values.some(v=>!Array.isArray(v))||!Array.isArray(p.rows))throw Error('Invalid startup table');
  return p.rows.map(row=>{
    if(!Array.isArray(row)||row.length!==p.keys.length)throw Error('Invalid startup row');
    const result={};for(let i=0;i<row.length;i++){
      const n=row[i];if(n===-1)continue;
      if(!Number.isInteger(n)||n<0||n>=p.values[i].length)throw Error('Invalid startup table index');
      result[p.keys[i]]=p.values[i][n];
    }return result;
  });
}
export function createStartupProjection(c,stamp,coverage){
  const legs=[],legIndex=new Map();
  const routes=c.routes.map(r=>({...r,legsResolved:r.legsResolved.map(f=>{
    if(!legIndex.has(f)){legIndex.set(f,legs.length);legs.push(f);}
    return legIndex.get(f);
  })}));
  return {schema:STARTUP_SCHEMA,stamp,coverage,unresolved:c.unresolved,airports:c.airports,
    cityNames:[...c.cityNames],metadata:catalogueMetadata(c),legs:packRecords(legs),routes:packRecords(routes)};
}
export function decodeStartupProjection(p){
  if(p?.schema!==STARTUP_SCHEMA||
    !Array.isArray(p.cityNames)||!Array.isArray(p.metadata?.basis?.groups)||
    !Array.isArray(p.metadata?.basis?.representedRouteKeys)||!Array.isArray(p.metadata?.airportCodes)||
    !Array.isArray(p.metadata?.carriers)||!Array.isArray(p.metadata?.operators)||
    !Number.isInteger(p.metadata?.flightCount)||!p.airports||typeof p.airports!=='object')throw Error('Invalid startup projection');
  const legs=unpackRecords(p.legs);
  const routes=unpackRecords(p.routes).map(r=>{
    if(!Array.isArray(r.legsResolved)||!r.legsResolved.length||r.legsResolved.some(i=>!Number.isInteger(i)||i<0||i>=legs.length)||!Array.isArray(r.cityCodes))throw Error('Invalid startup route');
    return {...r,legsResolved:r.legsResolved.map(i=>legs[i])};
  });
  const published=p.fullPath!==undefined||p.snapshotToken!==undefined;
  if(published&&(!/^catalogue-v1-[0-9a-f]{24}\.json$/.test(p.fullPath??'')||!/^([0-9a-f]{64})$/.test(p.snapshotToken??'')))throw Error('Invalid full catalogue reference');
  return {routes,airports:p.airports,cityNames:new Map(p.cityNames),unresolved:p.unresolved,metadata:p.metadata,stamp:p.stamp,coverage:p.coverage,flights:null,fullPath:p.fullPath,snapshotToken:p.snapshotToken};
}

export function createFullProjection(c,snapshotToken){
  return {schema:STARTUP_SCHEMA,snapshotToken,flights:packRecords(c.flights)};
}
export function decodeFullProjection(p,startup){
  if(p?.schema!==STARTUP_SCHEMA||!startup.snapshotToken||p.snapshotToken!==startup.snapshotToken)throw Error('Complete catalogue snapshot differs from startup; reload page');
  const flights=unpackRecords(p.flights);
  if(flights.length!==startup.metadata.flightCount||flights.some(f=>!f.id||!f.origin||!f.destination))throw Error('Invalid complete catalogue');
  return {...startup,flights};
}
