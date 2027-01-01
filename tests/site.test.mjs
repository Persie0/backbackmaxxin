import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mergeAuditBatches,enrich,filterRoutes,filterFlights,sortRoutes,sortFlights,airlineKey,isTimed,safeBookingUrl,airportPoint,graphEdges,displayCity,daysBetween,flightAllowed} from '../model.js';

const readRaw = name=>JSON.parse(fs.readFileSync(new URL('../data/'+name+'.json',import.meta.url),'utf8'));
const auditIndex=readRaw('audit-index');
const auditMerged=mergeAuditBatches({flights:readRaw('flights'),routes:readRaw('routes'),airports:readRaw('airports'),checks:readRaw('fare-checks'),rail:readRaw('rail')},auditIndex.batches.map(p=>JSON.parse(fs.readFileSync(new URL('../data/'+p,import.meta.url),'utf8'))));
const read = name=>({'flights':auditMerged.flights,'routes':auditMerged.routes,'airports':auditMerged.airports,'fare-checks':auditMerged.checks,'rail':auditMerged.rail}[name]??readRaw(name));
const fsData=read('flights'),rsData=read('routes'),apData=read('airports');
const c=enrich(fsData,rsData,apData);
const allFlights=c.flights,allRoutes=c.routes;

test('catalogue resolves every route flight ID and airport location',()=>{
  assert(allFlights.length>0&&allRoutes.length>0);
  assert.equal(c.unresolved,0);
  assert.equal(allRoutes.length,rsData.routes.length);
  assert.equal(c.flightById.size,allFlights.length);
  assert.equal(new Set(allRoutes.map(r=>r.id)).size,allRoutes.length);
  for(const f of allFlights){
    assert(airportPoint(c.airports,f.origin),f.origin);
    assert(airportPoint(c.airports,f.destination),f.destination);
    assert(Number.isFinite(f.price)&&f.price>=0&&f.price<60,f.id);
    assert(f.date>='2027-07-01'&&f.date<='2027-08-31',f.id);
    assert(['ryanair','wizz','vueling','norwegian','volotea','aegean','airbaltic','sas','easyjet','eurowings','transavia','tapairportugal','jet2','lot','pegasus','croatiaairlines','aireuropa','aircorsica','smartwings','skyexpress','binter','canaryfly','ajet','sunexpress','airmontenegro','aeroitalia','itaairways','iberia','tarom','airserbia','aerlingus'].includes(airlineKey(f.airline)),f.id);
    assert(safeBookingUrl(f).startsWith('https://'),f.id);
  }
  for(const r of allRoutes){
    assert(['VIE','BTS','BUD'].includes(r.start),r.id);
    assert(['VIE','BTS','BUD'].includes(r.end),r.id);
    assert.equal(r.nights.length,r.cityCodes.length,r.id);
    assert(r.legsResolved.length===r.cityCodes.length+1,r.id);
    assert(r.legsResolved.every(f=>f.price<60),r.id);
    assert(Math.abs(r.total-r.legsResolved.reduce((s,f)=>s+f.price,0))<0.015,r.id);
    assert(r.date<=r.arrival,r.id);
  }
});
test('include all and exclude target metro cities work together',()=>{
  const results=filterRoutes(allRoutes,{include:['ROME','MILAN'],exclude:['WARSAW'],start:'BTS',end:'BUD',perLeg:40});
  assert(results.length>0);
  assert(results.every(r=>r.cityCodes.includes('ROME')&&r.cityCodes.includes('MILAN')&&!r.cityCodes.includes('WARSAW')&&r.start==='BTS'&&r.end==='BUD'));
  const any=filterRoutes(allRoutes,{include:['ROME','MILAN'],includeMode:'any'});
  const both=filterRoutes(allRoutes,{include:['ROME','MILAN']});
  assert(any.length>both.length);
  assert(any.every(r=>r.cityCodes.some(x=>['ROME','MILAN'].includes(x))));
});
test('German and English searches plus airport codes',()=>{
  for(const q of ['Mailand','Milan','Rom','Rome','Warschau','Warsaw','FCO','MXP','BUD']){
    assert(filterRoutes(allRoutes,{query:q}).length>0,q);
  }
  assert.equal(displayCity('ROME','Rome'),'Rom');
  assert.equal(displayCity('WARSAW','Warsaw'),'Warschau');
});
test('budget, dates, duration, overnight and airport-change filters combine',()=>{
  const filters={fromDate:'2027-07-05',toDate:'2027-08-25',minDays:5,maxDays:14,minCities:2,maxCities:5,total:220,perLeg:38,noAirportChanges:true,noOvernight:true};
  const rows=filterRoutes(allRoutes,filters);assert(rows.length>0);
  for(const r of rows){
    assert(r.date>=filters.fromDate&&r.arrival<=filters.toDate);
    assert(r.duration>=5&&r.duration<=14);
    assert(r.cityCodes.length>=2&&r.cityCodes.length<=5);
    assert(r.total<=220&&r.maxLeg<=38);
    assert(!r.airport_changes?.length&&!r.overnight_flights?.length);
    assert(r.legsResolved.every(f=>isTimed(f)&&f.arrival_date===f.date));
  }
  assert.equal(filterRoutes(allRoutes,{total:0}).length,0);
});
test('overnight duration counts arrival date; inclusive travel days are explicit',()=>{
  assert.equal(daysBetween('2027-07-01','2027-07-02'),1);
  const overnight=allRoutes.find(r=>r.legsResolved.at(-1).arrival_date>r.legsResolved.at(-1).date);
  if(overnight)assert.equal(overnight.duration,daysBetween(overnight.date,overnight.arrival)+1);
});
test('only timed means every leg has date and time; provisional complements',()=>{
  const timed=filterRoutes(allRoutes,{verification:'timed'});
  const prov=filterRoutes(allRoutes,{verification:'provisional'});
  assert(timed.length&&prov.length);
  assert.equal(timed.length+prov.length,allRoutes.length);
  assert(timed.every(r=>!r.some_times_unconfirmed&&r.legsResolved.every(isTimed)));
  assert(prov.every(r=>!r.allTimed));
});
test('airline and stay filters enforce every applicable leg and stay',()=>{
  const mixed=filterRoutes(allRoutes,{airline:'mixed',minStay:2,maxStay:4});
  assert(mixed.length&&mixed.every(r=>r.airlines.includes('ryanair')&&r.airlines.includes('wizz')&&r.nights.every(n=>n>=2&&n<=4)));
  assert(filterRoutes(allRoutes,{airline:'ryanair'}).every(r=>r.airlines.length===1&&r.airlines[0]==='ryanair'));
});
test('sorters are monotonic by user-selected criteria',()=>{
  for(const [mode,key,descending] of [['price','total',false],['price-desc','total',true],['average','average',false],['days','duration',false],['longest','duration',true]]){
    const rows=sortRoutes(allRoutes,mode);
    assert(rows.every((r,i)=>!i||(descending?rows[i-1][key]>=r[key]:rows[i-1][key]<=r[key])));
  }
  const f=sortFlights(allFlights,'price');assert(f.every((r,i)=>!i||f[i-1].price<=r.price));
});
test('flight filters and graph edge grouping preserve dated records',()=>{
  const rows=filterFlights(allFlights,{origin:'BTS',destination:'FCO',perLeg:40,airline:'wizz'});
  assert(rows.length>0&&rows.every(f=>f.origin==='BTS'&&f.destination==='FCO'&&airlineKey(f.airline)==='wizz'));
  const edges=graphEdges(allFlights);assert.equal(edges.reduce((n,e)=>n+e.count,0),allFlights.length);
  for(const e of edges){assert.equal(e.price,Math.min(...allFlights.filter(f=>f.origin===e.origin&&f.destination===e.destination&&airlineKey(f.airline)===airlineKey(e.airline)).map(f=>f.price)));}
});
test('untrusted booking URL cannot become an executable link',()=>{
  assert.equal(safeBookingUrl({airline:'Ryanair',booking_url:'javascript:alert(1)'}),'https://www.ryanair.com/');
  assert.equal(safeBookingUrl({airline:'Wizz Air',booking_url:'https://wizzair.com.evil.example/'}),'https://www.wizzair.com/');
});
test('entrypoint includes matching asset references, canonical map SRI, all controls',()=>{
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert(html.includes('sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='));
  assert(html.includes('sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='));
  assert(html.includes('src="site.js"')&&html.includes('href="site.css"'));
  for(const id of ['map','detail','include','exclude','include-mode','min-days','max-days','min-cities','max-cities','total','per-leg','start','end','no-overnight','no-airport-changes','verification','price-status','origin','destination','export','more'])assert(html.includes('id="'+id+'"'),id);
});
test('fresh fare overlay updates old prices, excludes stale and missing, keeps snapshots',()=>{
  const r=rsData.routes.find(x=>x.legs.length>=3);
  const old=fsData.flights.filter(x=>r.legs.includes(x.id));
  const map=Object.fromEntries(old.map(f=>[[airlineKey(f.airline),f.origin,f.destination,f.date].join('|'),{status:'priced',price:55.5,checked:'2027-01-01',departure_time:f.departure_time,arrival_time:f.arrival_time,arrival_date:f.arrival_date,source:f.source}]));
  const updated=enrich({flights:old},{routes:[r]},apData,{checks:map}).routes[0];
  assert.equal(updated.total,old.length*55.5);assert.equal(updated.historicalTotal,r.total);
  assert.equal(updated.fareState,'checked');assert.equal(filterRoutes([updated],{priceStatus:'checked',perLeg:40}).length,0);
  assert.equal(filterRoutes([updated],{priceStatus:'checked',perLeg:59.99}).length,1);
  const key=Object.keys(map)[0];map[key]={status:'not_returned'};
  const missing=enrich({flights:old},{routes:[r]},apData,{checks:map}).routes[0];
  assert.equal(missing.fareState,'unavailable');assert.equal(filterRoutes([missing],{priceStatus:'checked'}).length,0);
  assert.equal(filterRoutes([missing],{priceStatus:'unavailable'}).length,1);
  delete map[key];const partial=enrich({flights:old},{routes:[r]},apData,{checks:map}).routes[0];assert.equal(partial.fareState,'partial');
  assert.equal(filterRoutes([partial],{priceStatus:'checked'}).length,0);
  assert.equal(filterRoutes([partial],{priceStatus:'partial'}).length,1);
});

test('compact current snapshot resolves new dates, current price totals and filter status',()=>{
  const base=fsData.flights.find(x=>x.origin==='VIE'&&x.destination==='VCE');
  const key=[airlineKey(base.airline),base.origin,base.destination,base.date].join('|');
  const extraKey='ryanair|VIE|VCE|2027-08-31';
  const compact={schema:2,updated:'2027-01-01',sources:[base.source],airports:{VIE:['VIE','Vienna'],VCE:['VENICE','Venice']},
    checks:{[key]:['priced',54.99,'11:00',base.date,'12:10',0,null],[extraKey]:['priced',58.99,'11:00','2027-08-31','12:10',0,null]}};
  const res=enrich({flights:[base]},{routes:[]},apData,compact);
  const updated=filterFlights(res.flights,{priceStatus:'checked',perLeg:59.99});
  assert.equal(updated.length,2);
  assert(updated.every(x=>x.fareState==='checked'&&x.source===base.source&&safeBookingUrl(x).includes('ryanair.com')));
  assert.equal(filterFlights(res.flights,{priceStatus:'checked',perLeg:40}).length,0);
});

test('published current fare snapshot and fully checked route graph are consistent',()=>{
  const snap=read('fare-checks');
  assert.equal(snap.schema,2);assert.equal(snap.coverage.existing_priced+snap.coverage.existing_no_current_price+snap.coverage.existing_unverified,snap.coverage.existing_unique_dates);
  for(const [key,c] of Object.entries(snap.checks)){
    assert.equal(key.split('|').length,4);assert(snap.sources[c[5]]?.startsWith('https://'));
    if(['priced','advertised'].includes(c[0]))assert(Number.isFinite(c[1])&&c[1]>0);
  }
  const fresh=enrich(fsData,rsData,apData,snap);
  assert.equal(fresh.unresolved,0);assert.equal(fresh.routes.length,rsData.routes.length);
  const routes=filterRoutes(fresh.routes,{priceStatus:'checked',perLeg:59.99});assert(routes.length>0);
  for(const r of routes){assert(r.legsResolved.every(f=>f.fareState==='checked'&&f.price<60));assert(Math.abs(r.total-r.legsResolved.reduce((sum,f)=>sum+f.price,0))<0.015);assert(r.nights.every(n=>n>=2&&n<=4));}
  assert.equal(new Set(routes.map(r=>r.legsResolved.map(f=>[airlineKey(f.airline),f.origin,f.destination,f.date].join('|')).join('~'))).size,routes.length);
});

test('city map groups metro airports and filters inbound, outbound and both',async()=>{
  const {cityCatalogue,flightsForCity}=await import('../model.js');
  const current=enrich(fsData,rsData,apData,read('fare-checks'));
  const eligible=filterFlights(current.flights,{priceStatus:'checked',perLeg:59.99});
  const all=cityCatalogue(current.flights,apData.airports,eligible);
  const expected=new Set(current.flights.flatMap(f=>[f.from_city||f.origin,f.to_city||f.destination]));
  assert.equal(all.length,expected.size);
  assert.equal(new Set(all.map(c=>c.code)).size,all.length);
  assert(all.every(c=>c.point&&c.airports.includes(c.airport)));
  const rome=all.find(c=>c.code==='ROME');assert(rome.airports.includes('FCO')&&rome.airports.includes('CIA'));
  const inbound=flightsForCity(eligible,'ROME','inbound'),outbound=flightsForCity(eligible,'ROME','outbound'),both=flightsForCity(eligible,'ROME','both');
  assert(inbound.length&&outbound.length);
  assert.equal(rome.matching,inbound.length);assert.equal(rome.incoming,inbound.length);assert.equal(rome.outgoing,outbound.length);
  assert.equal(rome.minPrice,Math.min(...inbound.map(f=>f.price)));
  assert.equal(both.length,inbound.length+outbound.length);
  assert(inbound.every(f=>f.to_city==='ROME'&&['FCO','CIA'].includes(f.destination)));
  assert(outbound.every(f=>f.from_city==='ROME'));
  assert.equal(flightsForCity(eligible,'','inbound').length,0);
  const empty=cityCatalogue(current.flights,apData.airports,[],'outbound');assert.equal(empty.length,all.length);assert(empty.every(c=>c.matching===0&&c.minPrice===null));
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const id of ['tab-cities','city-select','city-direction','city-legend','city-selection'])assert(html.includes('id="'+id+'"'));
});

test('overlapping map marker hitboxes resolve to the closest actual city dot',async()=>{
  const {nearestCityPoint}=await import('../model.js');
  const points=[{code:'ROME',x:264,y:267},{code:'NAP',x:275,y:274}];
  assert.equal(nearestCityPoint(points,264,267,'NAP'),'ROME');
  assert.equal(nearestCityPoint(points,275,274,'ROME'),'NAP');
  assert.equal(nearestCityPoint(points,400,400,'ROME'),'ROME');
  assert.equal(nearestCityPoint(points,NaN,NaN,'NAP'),'NAP');
});

test('home-airport city filter keeps only selected direct links and matching direction dots',async()=>{
  const {homeAirportSet,homeConnectedFlights,visibleCityGroups,cityCatalogue,flightsForCity}=await import('../model.js');
  const current=enrich(fsData,rsData,apData,read('fare-checks'));
  const flights=filterFlights(current.flights,{priceStatus:'checked',perLeg:59.99});
  for(const selection of ['VIE','BTS','BUD','VIE,BTS','VIE,BTS,BUD']){
    const hubs=homeAirportSet(selection),linked=homeConnectedFlights(flights,selection);
    assert(linked.length>0&&linked.length<flights.length);
    assert(linked.every(f=>hubs.has(f.origin)!==hubs.has(f.destination)));
    for(const direction of ['inbound','outbound','both','roundtrip']){
      const groups=visibleCityGroups(cityCatalogue(current.flights,apData.airports,linked,direction),selection,direction);
      assert(groups.length>0&&groups.every(c=>c.matching>0&&!hubs.has(c.code)));
      for(const city of groups){
        const list=flightsForCity(linked,city.code,direction);assert(list.length===city.matching);
        if(direction==='inbound')assert(list.every(f=>hubs.has(f.origin)));
        if(direction==='outbound')assert(list.every(f=>hubs.has(f.destination)));
        if(direction==='roundtrip')assert(city.incoming>0&&city.outgoing>0);
      }
    }
  }
  assert.equal(homeConnectedFlights(flights,'').length,flights.length);
  const none=cityCatalogue(current.flights,apData.airports,[],'inbound');
  assert.equal(visibleCityGroups(none,'VIE','inbound').length,0);
  assert.equal(visibleCityGroups(none,'','inbound',true).length,0);
  assert.equal(visibleCityGroups(none,'','inbound',false).length,none.length);
});

test('rail corridors, dated trains and combined route data keep estimates separate',async()=>{
  const {isRail,homeConnectedFlights,visibleCityGroups,cityCatalogue,transportKey}=await import('../model.js');
  const rail=read('rail'),snap=read('fare-checks'),c=enrich(fsData,rsData,apData,snap,rail);
  assert.equal(c.unresolved,0);assert.equal(c.routes.length,rsData.routes.length+rail.routes.length);
  assert(rail.connections.length>=190&&rail.routes.length>=100);
  assert(rail.connections.every(x=>['rail','ferry'].includes(x.mode)&&(x.fareState==='schedule_only'?x.price===null:(x.price>0||x.price===0&&x.free_service===true)&&x.price<60)&&safeBookingUrl(x).startsWith('https://')));
  const priced=rail.connections.filter(x=>x.fareState==='checked');assert(priced.length>=8&&priced.every(x=>x.date));
  assert(rail.connections.filter(x=>x.fareState==='indicative').every(x=>x.date===null));
  assert(rail.legs.every(x=>x.planned_date===true&&x.fareState==='indicative'&&!x.departure_time&&!x.arrival_time&&!x.arrival_date));
  const checked=filterRoutes(c.routes,{priceStatus:'checked',perLeg:59.99});assert(checked.every(r=>r.fareState==='checked'));
  const hybrids=filterRoutes(c.routes,{priceStatus:'checked_estimates',transport:'mixed',perLeg:59.99});assert(hybrids.length>0&&hybrids.every(r=>r.modes.length>=2&&r.maxLeg<60));
  const railOnly=filterRoutes(c.routes,{priceStatus:'checked_estimates',transport:'rail',perLeg:59.99});assert(railOnly.length&&railOnly.every(r=>r.legsResolved.every(isRail)));
  const flights=filterFlights(c.flights,{transport:'flight',priceStatus:'checked_estimates',perLeg:59.99});
  const trains=filterFlights(c.flights,{transport:'rail',priceStatus:'checked_estimates',perLeg:59.99});assert(trains.length>=rail.connections.filter(x=>x.mode==='rail'&&x.price!=null).length-5);
  assert(flights.every(x=>!isRail(x))&&trains.every(isRail));
  const mixedHome=homeConnectedFlights([...flights,...trains],'VIE');assert(mixedHome.some(isRail)&&mixedHome.some(x=>!isRail(x)));
  assert(mixedHome.every(x=>isRail(x)?x.from_city==='VIE'||x.to_city==='VIE':x.origin==='VIE'||x.destination==='VIE'));
  assert(visibleCityGroups(cityCatalogue(c.flights,c.airports,mixedHome,'inbound'),'VIE','inbound').every(g=>g.matching>0));
  for (const airline of ['vueling','norwegian','volotea'])assert(flights.some(x=>airlineKey(x.airline)===airline));
  assert(filterFlights(c.flights,{airline:'vueling',priceStatus:'checked'}).length===0);
  assert.equal(safeBookingUrl({mode:'rail',airline:'Rail',booking_url:'javascript:alert(1)'}),'');
  assert.equal(safeBookingUrl({airline:'Vueling',booking_url:'https://vueling.com.evil.example/'}),'https://www.vueling.com/');
});

test('gap audit includes Edinburgh, separate advertised HUF estimates and traceable coverage',()=>{
 const snapshot=read('fare-checks'),rail=read('rail'),ledger=read('coverage-audit');
 const model=enrich(fsData,rsData,apData,snapshot,rail);
 const edi=model.flights.filter(f=>f.origin==='EDI'||f.destination==='EDI');
 assert(edi.length>=292);
 assert(edi.some(f=>f.origin==='EDI'&&f.destination==='DUB'&&f.fareState==='checked'));
 assert(edi.some(f=>f.origin==='CPH'&&f.destination==='EDI'));
 assert(model.routes.some(r=>r.cityCodes.includes('EDI')&&r.fareState==='checked'&&r.allTimed&&r.maxLeg<60));
 assert(model.flights.some(f=>f.fareState==='advertised'&&f.fare_note?.includes('HUF')));
 assert(model.flights.filter(f=>f.fare_note?.includes('not EUR checkout')).every(f=>f.fareState==='advertised'));
 assert.equal(ledger.results.home_windows,66);
 assert.equal(ledger.status,'in_progress');
 assert(ledger.remaining.some(x=>x.includes('Glasgow')));
 assert.equal(model.unresolved,0);
});

test('Glasgow audit groups Glasgow and Prestwick, includes routes outside London',async()=>{
 const {cityCatalogue,flightsForCity}=await import('../model.js');
 const m=enrich(fsData,rsData,apData,read('fare-checks'),read('rail')),ledger=read('coverage-audit');
 const cheap=filterFlights(m.flights,{priceStatus:'checked',perLeg:59.99,transport:'flight'});
 const g=cityCatalogue(m.flights,m.airports,cheap,'both').find(c=>c.code==='GLA');
 assert(g.airports.includes('GLA')&&g.airports.includes('PIK'));
 const incoming=flightsForCity(cheap,'GLA','inbound'),outgoing=flightsForCity(cheap,'GLA','outbound');
 assert(incoming.some(f=>f.origin==='DUB')&&outgoing.some(f=>f.destination==='WMI'));
 assert(outgoing.some(f=>f.origin==='PIK'&&f.destination==='BCN'));
 assert(incoming.some(f=>f.destination==='PIK'&&f.origin==='BCN'));
 assert(m.routes.some(r=>r.cityCodes.includes('GLA')&&r.fareState==='checked'&&r.allTimed&&r.maxLeg<60));
 const b=ledger.batches.find(x=>x.airport_scope?.includes('PIK'));
 assert.equal(b.successful_origin_windows,44);assert.equal(b.successful_pair_months,76);
 assert(ledger.queue.ryanair_origin_inventory.length>0&&ledger.queue.ryanair_pair_month.length>0);
 assert(!ledger.queue.ryanair_origin_inventory.some(x=>['GLA','PIK'].includes(x.origin)));
});

test('append-only coverage shards preserve source indexes and original fare check dates',async()=>{
 const {decodeFareChecks}=await import('../model.js');
 const base={flights:{flights:[]},routes:{routes:[]},airports:{airports:{}},checks:{schema:2,updated:'2027-01-01',sources:['https://example.test/old'],airports:{},checks:{'ryanair|VIE|KRK|2027-07-01':['priced',20,'06:00','2027-07-01','07:00',0,null]}}};
 const shard={schema:1,updated:'2027-01-02',flights:[],routes:[],airports:{},fare_checks:{sources:['https://example.test/new'],airports:{},checks:{'ryanair|KRK|VIE|2027-07-03':['priced',21,'06:00','2027-07-03','07:00',0,null]}}};
 const m=mergeAuditBatches(base,[shard]);const d=decodeFareChecks(m.checks);
 assert.equal(d.checks['ryanair|VIE|KRK|2027-07-01'].source,'https://example.test/old');
 assert.equal(d.checks['ryanair|VIE|KRK|2027-07-01'].checked,'2027-01-01');
 assert.equal(d.checks['ryanair|KRK|VIE|2027-07-03'].source,'https://example.test/new');
 assert.equal(d.checks['ryanair|KRK|VIE|2027-07-03'].checked,'2027-01-02');
 assert.equal(base.checks.sources.length,1);
 assert.throws(()=>mergeAuditBatches(base,[{...shard,fare_checks:{sources:[],checks:shard.fare_checks.checks}}]),/Missing audit source/);
});
test('Dublin Krakow Modlin audit is complete only after pagination and adds new routes',()=>{
 const l=read('coverage-audit'),b=l.batches.find(x=>x.batch==='2027-01-01-dublin-krakow-modlin');
 assert.equal(b.successful_origin_windows,66);assert.equal(b.partial_windows,0);
 assert(b.new_cheap_dates>=1200&&b.new_routes>=50);
 assert(!l.queue.ryanair_origin_inventory.some(x=>['DUB','KRK','WMI'].includes(x.origin)));
 const d=l.coverage.filter(x=>x.origin==='DUB'&&x.status==='checked_origin_window'&&x.source.includes('limit=200'));
 assert.equal(d.length,22);assert(d.some(x=>x.destinations.length>100));
 assert(l.source_checks.some(x=>x.origin==='VIE'&&x.carrier==='Wizz Air'&&x.status==='origin_not_selectable'));
 const m=enrich(fsData,rsData,apData,read('fare-checks'),read('rail'));assert.equal(m.unresolved,0);
 assert(m.routes.some(r=>r.catalog_id==='R5928'&&r.fareState==='checked'&&r.allTimed));
});

test('group connections by ordered city pair across dates, airports and operators; keep all options',async()=>{
 const {groupResults,calendarMonth}=await import('../model.js');
 const rows=[
  {id:'a',from_city:'GLA',to_city:'LONDON',origin:'GLA',destination:'STN',date:'2027-07-01',price:42},
  {id:'b',from_city:'GLA',to_city:'LONDON',origin:'PIK',destination:'LGW',date:'2027-07-01',price:31},
  {id:'c',from_city:'GLA',to_city:'LONDON',origin:'GLA',destination:'STN',date:'2027-08-03',price:29},
  {id:'d',from_city:'LONDON',to_city:'GLA',origin:'STN',destination:'GLA',date:'2027-07-01',price:25},
  {id:'e',from_city:'GLA',to_city:'LONDON',origin:'rail:GLA',destination:'rail:LONDON',date:null,price:48}
 ];
 const gs=groupResults(rows,false,'price');assert.equal(gs.length,2);
 const g=gs.find(g=>g.items.length===4);assert(g);assert.equal(g.minPrice,29);assert.deepEqual(g.dateKeys,['2027-07-01','2027-08-03']);assert.deepEqual(g.dates.get('2027-07-01').map(x=>x.id),['b','a']);assert.equal(g.undated[0].id,'e');
 assert.equal(groupResults(rows,false,'price-desc')[0].key,g.key);
 assert.equal(calendarMonth('2027-07').filter(Boolean).length,31);assert.equal(calendarMonth('2027-07')[3],'2027-07-01');
 assert.equal(calendarMonth('2027-08')[6],'2027-08-01');assert.equal(calendarMonth('bad').length,0);
});
test('route calendar groups exact ordered city sequences and home endpoints without dropping variants',async()=>{
 const {groupResults}=await import('../model.js');const a={id:'a',start:'VIE',end:'BTS',cityCodes:['GLA','DUB'],date:'2027-07-01',arrival:'2027-07-08',total:120};
 const rows=[a,{...a,id:'b',date:'2027-08-01',arrival:'2027-08-09',total:99},{...a,id:'c',cityCodes:['DUB','GLA']},{...a,id:'d',end:'BUD'}];
 const gs=groupResults(rows,true);assert.equal(gs.length,3);assert.equal(gs.reduce((n,g)=>n+g.items.length,0),rows.length);
 assert.equal(gs[0].best.id,'b');assert.equal(gs[0].dates.get('2027-08-01')[0].arrival,'2027-08-09');
 const m=enrich(fsData,rsData,apData,read('fare-checks'),read('rail')),variants=filterRoutes(m.routes,{priceStatus:'checked_estimates',perLeg:60}),groups=groupResults(variants,true);
 assert(groups.length<variants.length);assert.equal(groups.reduce((n,g)=>n+g.items.length,0),variants.length);
 const grouped=groupResults(filterFlights(m.flights,{priceStatus:'checked_estimates',perLeg:60}),false);assert(grouped.some(g=>g.dates.size>20));
 const site=fs.readFileSync(new URL('../site.js',import.meta.url),'utf8');for(const n of ['calendarPage','openCalendar','pickCalendarDate','closeCalendar','groupResults'].filter(n=>n!=='calendarPage'))assert(site.includes(n));
});

test('independent Belfast fare indications are dated, grouped and never checked prices',async()=>{
 const {cityCatalogue,flightsForCity}=await import('../model.js');
 const m=enrich(fsData,rsData,apData,read('fare-checks'),read('rail')),l=read('coverage-audit');
 const added=m.flights.filter(x=>airlineKey(x.airline)==='easyjet'&&x.fare_note?.includes('Skyscanner'));
 assert(added.length>=6&&added.every(x=>x.fareState==='advertised'&&x.price<60&&!isTimed(x)));
 assert(added.some(x=>x.origin==='GLA'&&x.destination==='BHD'&&x.to_city==='BFS'));
 assert(added.some(x=>x.origin==='BFS'&&x.destination==='GLA'));
 assert.equal(filterFlights(added,{priceStatus:'checked'}).length,0);
 const belfast=cityCatalogue(m.flights,m.airports).find(x=>x.code==='BFS');assert(belfast.airports.includes('BFS')&&belfast.airports.includes('BHD'));
 const b=l.batches.find(x=>x.batch==='2027-01-01-new-airport-pairs-and-belfast');assert.equal(b.successful_pair_months,76);assert.equal(b.advertised_extra_dates,6);
});

test('first / last trip-leg flight filters allow rail in the middle and support either or both',async()=>{
 const {isSurface}=await import('../model.js');
 const m=enrich(fsData,rsData,apData,read('fare-checks'),read('rail'));
 const base={priceStatus:'checked_estimates',perLeg:59.99},rows=filterRoutes(m.routes,base);
 const first=r=>!isSurface(r.legsResolved[0]),last=r=>!isSurface(r.legsResolved.at(-1));
 for(const [mode,accept] of [['first',first],['last',last],['both',r=>first(r)&&last(r)],['either',r=>first(r)||last(r)]]){
   const f=filterRoutes(m.routes,{...base,flightEndpoints:mode});
   assert(f.length>0&&f.every(accept));assert.equal(f.length,rows.filter(accept).length);
 }
 const mixed=filterRoutes(m.routes,{...base,transport:'mixed',flightEndpoints:'both'});
 assert(mixed.length&&mixed.every(r=>first(r)&&last(r)&&r.railCount+r.ferryCount>0));
 assert.equal(filterRoutes(m.routes,{...base,transport:'rail',flightEndpoints:'either'}).length,0);
 assert(rows.some(r=>first(r)&&!last(r))&&rows.some(r=>!first(r)&&last(r)));
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert(html.includes('id="flight-endpoints"'));assert(html.includes('<option value="both" selected>'));
 for(const mode of ['first','last','both','either'])assert(html.includes('value="'+mode+'"'));
});

test('ferries are independent mode; scheduled but unpriced corridors never pretend to cost zero',async()=>{
 const {isFerry,transportKey,groupResults}=await import('../model.js');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const ferries=filterFlights(m.flights,{transport:'ferry',priceStatus:'checked_estimates',perLeg:59.99});
 assert(ferries.length>10&&ferries.every(isFerry));
 const hall=ferries.find(x=>x.from_city==='HALLSTATT-STATION'&&x.to_city==='HALLSTATT');
 assert(hall?.price===4&&m.airports[hall.origin].lon!==m.airports[hall.destination].lon);
 assert.equal(transportKey(hall),'ferry');
 assert(!filterFlights(m.flights,{transport:'flight'}).some(isFerry));
 const unknown=filterFlights(m.flights,{priceStatus:'schedule',perLeg:59.99});
 assert(unknown.length>10&&unknown.every(x=>x.price===null));
 assert(groupResults(unknown).every(g=>g.minPrice===null));
 assert(!filterFlights(m.flights,{priceStatus:'checked_estimates',perLeg:59.99}).some(x=>x.price===null));
});

test('Slovakia free ferry and Tatras rail remain distinct from unknown fares',async()=>{
 const {isFerry,groupResults}=await import('../model.js');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const free=filterFlights(m.flights,{transport:'ferry',priceStatus:'checked_estimates',perLeg:59.99}).filter(x=>x.free_service);
 assert.equal(free.filter(x=>['VOJKANADDUNAJOM','KYSELICA'].includes(x.from_city)&&['VOJKANADDUNAJOM','KYSELICA'].includes(x.to_city)).length,2);assert(free.every(x=>isFerry(x)&&x.price===0));
 assert(groupResults(free).every(x=>x.minPrice===0));
 const tatras=m.flights.find(x=>x.from_city==='STRBSKEPLESO'&&x.to_city==='STARYSMOKOVEC');
 assert.equal(tatras?.price,4);assert(!m.flights.some(x=>x.from_city==='LEVOCA'&&x.mode==='rail'));
 assert(m.routes.some(r=>r.catalog_id==='SK-003'&&r.modes.includes('ferry')&&r.modes.includes('rail')));
});

test('map offers expanded layout and focus-aware keyboard/trackpad controls',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),js=fs.readFileSync(new URL('../site.js',import.meta.url),'utf8'),css=fs.readFileSync(new URL('../site.css',import.meta.url),'utf8');
 assert(html.includes('id="expand-map"')&&html.includes('aria-describedby="map-controls-help"')&&html.includes('tabindex="0"'));
 assert(js.includes('touchZoom:true')&&js.includes("container.addEventListener('wheel'")&&js.includes("container.addEventListener('keydown'")&&js.includes("container.matches(':focus-within')"));
 assert(css.includes('clamp(420px,64vh,720px)')&&css.includes('.workspace.map-expanded'));
});

test('city trip-only filter requires actual home-to-home itinerary and membership, honors trip filters, defaults on',async()=>{
 const {tripCityConnections,cityCatalogue}=await import('../model.js');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const f={priceStatus:'checked_estimates',flightEndpoints:'both',perLeg:59.99,fromDate:'2027-07-01',toDate:'2027-08-31'};
 const result=tripCityConnections(m.routes,f);
 assert(result.trips.length>0&&result.cities.size>0&&result.legs.length>0);
 assert(result.trips.every(r=>['VIE','BTS','BUD'].includes(r.start)&&['VIE','BTS','BUD'].includes(r.end)));
 assert(result.trips.every(r=>r.legsResolved[0].mode!=='rail'&&r.legsResolved.at(-1).mode!=='rail'));
 assert(!result.cities.has('VIE')&&!result.cities.has('BUD')&&!result.cities.has('BTS'));
 assert([...result.cities].every(c=>result.trips.some(r=>r.cityCodes.includes(c))));
 assert(result.legs.every(l=>result.trips.some(r=>r.legsResolved.some(x=>x.id===l.id))));
 const vienna=tripCityConnections(m.routes,f,'VIE');assert(vienna.trips.length&&vienna.trips.every(r=>r.start==='VIE'));
 const impossible=tripCityConnections(m.routes,{...f,total:0});assert.equal(impossible.cities.size,0);
 const isolated={...result.trips[0],id:'invalid-home',start:'XXX',cityCodes:['ONLY-ISOLATED']};
 assert(!tripCityConnections([...m.routes,isolated],f).cities.has('ONLY-ISOLATED'));
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/id="city-trip-only" checked/);
 const js=fs.readFileSync(new URL('../site.js',import.meta.url),'utf8');assert.match(js,/cityGroups=tripOnly\?tripCityCatalogue/);assert.match(js,/results=tripOnly\?sortRoutes\(tripsForCity/);assert.match(js,/const isRouteView=\(\)=>view==='routes'\|\|isCityTripView\(\)/);assert.match(js,/const rows=isRouteView\(\)\?/);assert.match(js,/\$\('city-trip-only'\).checked=true/);
});

test('Hungary scenic rail and ferry research preserves HUF tariffs and seasonal uncertainty',()=>{
 const hu=readRaw('audit-batches/2027-01-01-hungary-rail-ferry').rail;
 const vac=hu.connections.find(c=>c.from_city==='BUD'&&c.to_city==='VAC'&&c.price!=null);
 assert.equal(vac.local_fare,650);assert.equal(vac.local_currency,'HUF');assert.equal(vac.price,1.78);
 const historical=hu.connections.find(c=>c.from_city==='FONYOD'&&c.to_city==='BADACSONY'&&c.mode==='ferry');
 assert(historical&&historical.route_eligible===false&&historical.notes.includes('2026'));
 assert(hu.connections.some(c=>c.price===null&&c.fareState==='schedule_only'));
 assert.equal(hu.routes.length,6);assert(hu.routes.every(r=>r.flight_count===0&&r.some_times_unconfirmed));
 assert(hu.legs.every(x=>x.planned_date===true&&x.arrival_date===null&&x.departure_time===null));
});

test('Košice and Tallinn carrier supplement retains only verified advertised timing, including airBaltic',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch10-kosice-tallinn');
 const w=b.fare_checks.checks['wizz|LTN|KSC|2027-08-27'];
 assert.deepEqual(w.slice(0,5),['advertised',39.99,'12:45',null,null]);
 const a=b.fare_checks.checks['airbaltic|RIX|TMP|2027-08-29'];
 assert.deepEqual(a.slice(0,5),['advertised',54,null,null,null]);
 assert(b.routes.length>0&&b.routes.every(r=>r.some_times_unconfirmed===false));
 const ledger=readRaw('coverage-audit');
 assert(ledger.source_checks.some(x=>x.origin==='LTN'&&x.destination==='KSC'&&x.status==='no_below_60_in_observed_official_calendar'));
});

test('Poland route audit uses rail/ferry modes, preserves PLN and flags seasonal sailings',()=>{
 const pl=readRaw('audit-batches/2027-01-01-poland-rail-ferry').rail;
 const hel=pl.connections.find(c=>c.mode==='rail'&&c.from_city==='GDYNIA'&&c.to_city==='HEL');
 assert.equal(hel.local_fare,22);assert.equal(hel.local_currency,'PLN');assert.equal(hel.price,4.95);
 const ferries=pl.connections.filter(x=>x.mode==='ferry'&&x.operator==='Unity Line / POLSCA');
 assert(ferries.length>0&&ferries.every(x=>x.route_eligible===false&&x.local_fare===100));
 assert(pl.routes.length===36&&pl.routes.every(r=>r.flight_count>=2&&r.rail_count>=1&&r.some_times_unconfirmed));
 assert(pl.legs.every(x=>x.planned_date===true&&x.arrival_date===null&&x.departure_time===null));
});

test('Tallinn dated Wizz calendar plans are distinct from checked timed routes',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch11-baltic-inventory');
 const indicative=b.routes.filter(r=>r.some_times_unconfirmed);
 assert.equal(indicative.length,40);
 assert(b.airports.TKU.country==='FI');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 for(const r of indicative){
  const route=m.routes.find(x=>x.id===r.id);assert(route&&route.fareState==='indicative'&&!route.allTimed);
  const legs=route.legsResolved;assert(isTimed(legs.at(-1)));
  const unknown=legs.filter(x=>x.fareState==='advertised');assert(unknown.length>=1&&unknown.length<=2);
  assert(unknown.every(x=>x.arrival_date===null&&x.arrival_time===null));
  for(let i=0;i<legs.length-1;i++)if(legs[i].fareState==='advertised')assert(daysBetween(legs[i].date,legs[i+1].date)>=3);
 }
});

test('live airBaltic booking calendar preserves checked date prices without fabricating timing',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch12-nordic');
 const c=b.fare_checks.checks;
 assert.equal(Object.keys(c).filter(k=>k.startsWith('airbaltic|RIX|HEL|')).length,62);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('airbaltic|HEL|RIX|')).length,62);
 assert.deepEqual(c['airbaltic|RIX|HEL|2027-07-22'].slice(0,5),['priced',39.99,'07:35','2027-07-22','08:35']);
 assert.deepEqual(c['airbaltic|RIX|HEL|2027-07-26'].slice(0,5),['priced',46.99,null,null,null]);
 assert.deepEqual(c['airbaltic|HEL|RIX|2027-08-31'].slice(0,5),['priced',50.99,null,null,null]);
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const selected=m.flights.find(x=>x.origin==='RIX'&&x.destination==='HEL'&&x.date==='2027-07-22'&&airlineKey(x.airline)==='airbaltic');
 const cal=m.flights.find(x=>x.origin==='HEL'&&x.destination==='RIX'&&x.date==='2027-08-31'&&airlineKey(x.airline)==='airbaltic');
 assert(selected?.fareState==='checked'&&isTimed(selected));assert(cal?.fareState==='checked'&&!isTimed(cal));
 assert(b.routes.filter(r=>!r.some_times_unconfirmed).length===70);
 assert(b.routes.filter(r=>r.some_times_unconfirmed).length===40);
});

test('Croatian summer ferry routes respect published direction, season and weekday',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-croatia-rail-ferry.json',import.meta.url),'utf8')).rail;
 const ferry=b.legs.filter(x=>x.mode==='ferry');
 assert(ferry.length>0&&b.routes.some(r=>r.ferry_count>0));
 for(const f of ferry){
  assert(f.planned_date&&f.fareState==='indicative'&&f.departure_time===null);
  assert(f.published_schedule.some(s=>s.valid_from<=f.date&&s.valid_to>=f.date&&s.weekdays.includes(new Date(f.date+'T00:00:00Z').getUTCDay())));
 }
 const seasonal=b.connections.find(x=>x.from_name==='Korčula'&&x.to_name==='Dubrovnik');
 assert.equal(seasonal.price,13.55);
 assert(seasonal.published_schedule.every(s=>s.valid_to==='2027-08-29'));
});

test('SAS calendar observations preserve exact EUR prices but do not infer flight times',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch13-denmark-sas.json',import.meta.url),'utf8'));
 const rows=Object.entries(b.fare_checks.checks).filter(([k])=>k.startsWith('sas|CPH|RIX|'));
 assert.equal(rows.length,22);
 assert(rows.every(([,v])=>v[0]==='priced'&&v[1]===54.03&&v[2]===null&&v[3]===null&&v[4]===null));
 assert(rows.every(([,v])=>v[9].includes('40 × 30 × 15 cm')));
 assert(b.fare_checks.checks['wizz|KUN|LTN|2027-07-09'][1]===24.99);
});

test('Slovenia separates two Bled stations and prevents historical ferry prices from generating dated trips',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-slovenia-rail-ferry.json',import.meta.url),'utf8')).rail;
 assert(b.stations['rail:LESCEBLED']&&b.stations['rail:BLEDJEZERO']);
 assert.notEqual(b.stations['rail:LESCEBLED'].lon,b.stations['rail:BLEDJEZERO'].lon);
 const ferries=b.connections.filter(x=>x.mode==='ferry'&&x.price!==null);
 assert(ferries.length>0&&ferries.every(x=>x.route_eligible===false&&x.price_status.includes('historical 2026')));
 assert.equal(b.routes.length,6);
 assert(b.routes.every(r=>r.flight_count===0&&r.some_times_unconfirmed&&r.rail_count===3));
 assert.equal(Math.min(...b.routes.map(r=>r.total)),67.9);
});

test('Danish Wizz and GBP easyJet prices retain currency and single-traveller caveats',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch14-scandinavia-glasgow.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks,w=c['wizz|BLL|GDN|2027-07-31'],e=c['easyjet|GLA|CDG|2027-07-05'];
 assert.deepEqual(w.slice(0,5),['advertised',15.92,'17:20',null,null]);
 assert(w[9].includes('119 DKK')&&w[9].includes('not EUR checkout'));
 assert.deepEqual(e.slice(0,5),['advertised',52.2,'19:35',null,null]);
 assert(e[9].includes('based on 2')&&e[9].includes('1-adult quote not verified'));
 assert(!c['norwegian|BGO|CHQ|2027-08-02']);
 assert(b.routes.filter(r=>r.some_times_unconfirmed).length===40);
});

test('Italy coverage maps scenic stops and preserves ferry base caps as unknown total fares',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-italy-rail-ferry.json',import.meta.url),'utf8')).rail;
 assert(b.stations['rail:TAORMINAGIARDINI']);
 assert.equal(b.stations['ferry:MLA'].country,'MT');
 const caps=b.connections.filter(x=>x.operator==='Grimaldi Lines');
 assert(caps.length>=8&&caps.every(x=>x.price===null&&x.route_eligible===false));
 assert(caps.some(x=>x.local_fare===48.61&&x.published_schedule?.length>0));
 assert(b.connections.some(x=>x.from_name==='Bari'&&x.to_name==='Matera'&&x.price===6.4));
 assert(b.connections.some(x=>x.from_name==='Messina'&&x.to_name==='Villa San Giovanni'&&x.price===2.5));
 assert(!b.connections.some(x=>x.from_name==='Ivrea'&&x.to_name==='Aosta'));
 assert(b.routes.length===3&&b.routes.every(r=>r.flight_count>0&&r.rail_count>0&&r.some_times_unconfirmed));
});

test('Scandinavian local currency and Scottish easyJet fares remain provisional; Aer Lingus is filterable',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch15-nordic-pairs-scotland.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks,w=c['wizz|BGO|GDN|2027-08-03'],e=c['easyjet|CDG|ABZ|2027-08-20'],a=c['aerlingus|DUB|ABZ|2027-08-04'];
 assert.deepEqual(w.slice(0,5),['advertised',26.34,null,null,null]);
 assert(w[9].includes('279 NOK')&&w[9].includes('not EUR checkout'));
 assert.deepEqual(e.slice(0,5),['advertised',49.15,null,null,null]);
 assert(e[9].includes('2 people')&&e[9].includes('1-adult quote not verified'));
 assert(a[0]==='advertised'&&a[1]===55.22);
 assert.equal(airlineKey('Aer Lingus'),'aerlingus');
 assert.equal(safeBookingUrl({airline:'Aer Lingus',booking_url:'https://example.com/'}),'https://www.aerlingus.com/');
 assert(b.airports.BEG&&b.airports.SVG&&b.airports.INV);
});

test('Greece keeps distinct ports, closed rail segments, historical ferry tariffs and public schedule exceptions separate',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-greece-rail-ferry.json',import.meta.url),'utf8')).rail;
 const report=JSON.parse(fs.readFileSync(new URL('../reports/2027-01-01-greece-rail-ferry.json',import.meta.url),'utf8'));
 assert(b.stations['ferry:POROSSARONIC']&&b.stations['ferry:KEFPOROS']);
 assert.notEqual(b.stations['ferry:POROSSARONIC'].lon,b.stations['ferry:KEFPOROS'].lon);
 assert(b.connections.some(x=>x.from_name==='Kyllini'&&x.to_name==='Zakynthos Town'&&x.price===13.5&&x.published_schedule?.length>0));
 assert(!b.connections.some(x=>x.from_name==='Diakopto'&&x.to_name==='Kalavryta'));
 assert(b.connections.filter(x=>x.mode==='ferry'&&x.price_status.includes('historical')).every(x=>x.route_eligible===false));
 assert(report.day_pattern_exceptions.some(x=>x.date==='2027-08-15'));
 assert.equal(report.published_schedule_patterns.length,58);
});

test('Volotea live selected fares are timed while Spanish marketing fares remain provisional',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch16-iberia-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks,v=c['volotea|AGP|EAS|2027-07-01'],w=c['wizz|AGP|BIO|2027-07-21'];
 assert.deepEqual(v.slice(0,5),['priced',30.83,'08:55','2027-07-01','10:35']);
 assert(v[9].includes('non-member')&&v[9].includes('one adult'));
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,34);
 assert(w[0]==='advertised'&&w[1]===19.99&&w[3]===null);
 assert(w[9].includes('no residency discount selected'));
 assert(b.routes.filter(r=>!r.some_times_unconfirmed).length===80);
 assert(b.routes.filter(r=>r.some_times_unconfirmed).length===40);
});

test('French dated ferry day floors preserve local currency and do not assign cheapest price to multiple sailings',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-france-rail-ferry.json',import.meta.url),'utf8')).rail;
 const dated=b.connections.filter(x=>x.operator==='Manche Îles Express'&&x.date!==null);
 assert.equal(dated.length,160);
 assert(dated.every(x=>x.fareState==='checked'&&x.price_status.includes('day-floor')&&x.route_eligible===false));
 assert(dated.filter(x=>x.published_sailings.length>1).every(x=>x.departure_time===null&&x.arrival_time===null&&x.arrival_date===null));
 assert.equal(dated.filter(x=>x.local_currency==='GBP').length,109);
 assert.equal(b.stations['ferry:JER'].country,'JE');assert.equal(b.stations['ferry:GCI'].country,'GG');
 const rhine=b.connections.filter(x=>x.free_service);assert(rhine.length>=6&&rhine.every(x=>x.price===0));
 assert(b.connections.filter(x=>x.operator==='SNCF Connect (rail route page)').every(x=>x.route_eligible===false));
});

test('Barcelona Wizz and Madrid advertised fares remain distinct from live Bilbao–Bari Volotea',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch17-barcelona-madrid-bari.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks,v=c['volotea|BIO|BRI|2027-07-05'],w=c['wizz|BCN|TRN|2027-07-21'];
 assert.deepEqual(v.slice(0,5),['priced',57.56,'12:10','2027-07-05','14:45']);
 assert(v[9].includes('non-member')&&v[9].includes('one adult'));
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,26);
 assert.deepEqual(w.slice(0,5),['advertised',17.99,'13:10',null,null]);
 assert(b.routes.filter(r=>!r.some_times_unconfirmed).length===80);
 assert(b.routes.filter(r=>r.some_times_unconfirmed).length===40);
});

test('Spain FGC fares and Portugal cross-border tariff are mapped without invented summer departures',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-spain-rail-ferry.json',import.meta.url),'utf8')).rail;
 assert(b.stations['rail:POLINDUSTRIALDELSEGRE']);
 assert(b.stations['rail:CELLERSLLIMIANA']);
 assert.equal(b.stations['rail:NINE'].country,'PT');
 assert(b.connections.some(x=>x.from_name==='Badajoz'&&x.to_name==='Entroncamento'&&x.price===14.15));
 assert(b.connections.filter(x=>x.operator==='FGC Lleida–La Pobla').length>=300);
 assert(b.connections.filter(x=>x.operator==='GNV').every(x=>x.route_eligible===false));
 assert(b.routes.length===40&&b.routes.every(r=>r.flight_count>0&&r.rail_count>0&&r.some_times_unconfirmed));
});

test('Madrid/Bilbao Wizz and Lyon easyJet stay provisional while Volotea selected times are checked',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch18-madrid-bilbao-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks,v=c['volotea|BRI|MPL|2027-07-06'],w=c['wizz|BIO|MXP|2027-07-22'],e=c['easyjet|LYS|BUD|2027-08-23'];
 assert.deepEqual(v.slice(0,5),['priced',33.91,'14:50','2027-07-06','16:50']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,58);
 assert.deepEqual(w.slice(0,5),['advertised',17.99,'22:00',null,null]);
 assert(e[0]==='advertised'&&e[9].includes('1-adult quote not verified'));
 assert(!c['volotea|BRI|MPL|2027-07-02']);
 assert(b.routes.filter(r=>!r.some_times_unconfirmed).length===80);
 assert(b.routes.filter(r=>r.some_times_unconfirmed).length===40);
});

test('Portugal published rail fares, island estimates and closed corridors retain their evidence status',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-portugal-rail-ferry.json',import.meta.url),'utf8')).rail;
 const find=(a,z)=>b.connections.find(f=>f.from_name===a&&f.to_name===z);
 assert.equal(find('Lisbon','Porto').price,21.2);
 assert.equal(find('Faro','Tavira').price,3.7);
 assert.equal(find('Porto','Pinhão').route_eligible,false);
 assert.equal(find('Horta','Madalena (Pico)').route_eligible,false);
 assert.equal(find('Horta','Madalena (Pico)').price,8.37);
 assert.ok(b.connections.every(f=>f.date===null&&f.departure_time===null));
});

test('Athens, Bari and Verona Wizz calendars stay indicative, selected Volotea dates retain times',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch19-athens-bari-verona.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|BRI|SKP|2027-07-06'].slice(0,5),['advertised',14.99,'22:45',null,null]);
 assert.deepEqual(c['volotea|MPL|AGP|2027-07-01'].slice(0,5),['priced',41.11,'18:55','2027-07-01','20:55']);
 assert(c['easyjet|BOD|BUD|2027-08-26'][9].includes('two travellers'));
 assert(c['transavia|MPL|FCO|2027-07-01'][9].includes('carrier checkout'));
 assert(!c['volotea|BOD|ALC|2027-07-06']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,36);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('UK distinct Bangor stops, published Scottish ferry tariff and tentative rail loops',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-uk-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.from_name==='Scrabster'&&x.to_name==='Stromness');
 assert.equal(f.price,31.81);assert.equal(f.local_fare,26.5);assert.equal(f.local_currency,'GBP');
 assert.equal(f.route_eligible,false);
 assert(b.stations['rail:BANGORWALES'].lat<54);
 assert(b.stations['rail:BANGORNORTHERNIRELAND'].lat>54);
 assert(b.connections.every(f=>['rail','ferry'].includes(f.mode)&&f.date===null));
 assert(b.routes.length===40&&b.routes.every(r=>r.flight_count>0&&r.rail_count>0&&r.some_times_unconfirmed));
});

test('Eindhoven closure blocks only flight days through July 18; TAP preserves advertised fare provenance',()=>{
 assert.equal(flightAllowed({origin:'EIN',destination:'VIE',date:'2027-07-18'}),false);
 assert.equal(flightAllowed({origin:'VIE',destination:'EIN',date:'2027-07-18',arrival_date:'2027-07-19'}),true);
 assert.equal(flightAllowed({origin:'EIN',destination:'VIE',date:'2027-07-19'}),true);
 assert.equal(flightAllowed({mode:'rail',origin:'EIN',destination:'VIE',date:'2027-07-08'}),true);
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch20-portugal-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['volotea|MRS|DBV|2027-07-03'].slice(0,5),['priced',37,'15:00','2027-07-03','16:50']);
 assert.deepEqual(c['wizz|OPO|FCO|2027-07-06'].slice(0,5),['advertised',59.99,'09:00',null,null]);
 assert.equal(airlineKey('TAP Air Portugal'),'tapairportugal');
 assert(c['tapairportugal|LIS|FAO|2027-07-27'][9].includes('carrier checkout'));
 assert(c['easyjet|FAO|ORY|2027-07-03'][9].includes('two travellers'));
 assert(!c['transavia|OPO|ORY|2027-07-01']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,149);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,6);
 const current=enrich(auditMerged.flights,auditMerged.routes,auditMerged.airports,auditMerged.checks);
 const tap=current.flights.find(f=>f.origin==='LIS'&&f.destination==='FAO'&&f.date==='2027-07-27'&&airlineKey(f.airline)==='tapairportugal');
 assert.equal(tap?.fareState,'advertised');
});

test('Netherlands preserves all-in ferry tax, pre-June domestic fares and overnight references',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-netherlands-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.from_name==='Harlingen'&&x.to_name==='West-Terschelling'&&x.operator==='Rederij Doeksen regular ferry');
 assert.equal(f.price,26.3);assert.equal(f.route_eligible,false);
 const domestic=b.connections.find(x=>x.from_name==='Utrecht'&&x.to_name==='Amersfoort'&&x.price===6);
 assert.equal(domestic.route_eligible,false);
 const overnight=b.connections.find(x=>x.from_name==='Utrecht'&&x.to_name==='Vienna'&&x.price===35);
 assert.equal(overnight.route_eligible,false);
 assert(b.connections.some(x=>x.mode==='ferry'&&x.free_service&&x.day_trip_only));
 assert(b.routes.length===35&&b.routes.every(r=>r.flight_count>0&&r.rail_count>0&&r.some_times_unconfirmed&&!r.cities.includes('AMS')&&!r.cities.includes('BRU')));
});

test('Bucharest RON calendar is provisional and Jet2 comparison fares are separately filterable',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch21-bucharest-uk-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|OTP|BGY|2027-08-07'].slice(0,5),['advertised',18.51,null,null,null]);
 assert(c['wizz|OTP|BGY|2027-08-07'][9].includes('RON 99'));
 assert.equal(airlineKey('Jet2'),'jet2');
 assert(c['jet2|LPL|PMI|2027-07-12'][9].includes('carrier checkout'));
 assert.deepEqual(c['volotea|FLR|PRG|2027-07-02'].slice(0,5),['priced',32.89,'06:15','2027-07-02','07:50']);
 assert.deepEqual(c['volotea|FLR|BOD|2027-07-04'].slice(0,5),['priced',33.91,'09:15','2027-07-04','11:10']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,52);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Ireland retains Galway published seasonal timings and separates Kerry sightseeing towns',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ireland-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.from_name==='Galway'&&x.to_name==='Inis Mór (Kilronan)');
 assert.equal(f.price,35);assert.equal(f.date,null);
 assert.equal(f.published_schedule[0].departure_time,'09:30');
 assert.equal(f.published_schedule[0].valid_to,'2027-10-03');
 const k=b.connections.find(x=>x.from_name==='Dublin'&&x.to_name==='Killarney');
 const t=b.connections.find(x=>x.from_name==='Dublin'&&x.to_name==='Tralee');
 assert(k.to_city!==t.to_city);
 assert(b.connections.filter(x=>x.from_name==='Manulla Junction'||x.to_name==='Manulla Junction').every(x=>!x.route_eligible));
 assert.equal(b.routes.length,0);
});

test('Sofia calendar, Baltic cached fares and Lyon overnight arrivals preserve evidence',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch22-sofia-baltic-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|SOF|FCO|2027-07-12'].slice(0,5),['advertised',17.99,'18:55',null,null]);
 assert.deepEqual(c['volotea|LYS|VLC|2027-07-02'].slice(0,5),['priced',37,'11:25','2027-07-02','13:10']);
 assert.equal(c['volotea|BRI|LYS|2027-07-02'][3],'2027-07-03');
 assert(c['norwegian|TLL|OSL|2027-08-19'][9].includes('explicitly displayed IATA codes'));
 assert(c['airbaltic|RIX|TMP|2027-07-18'][0]==='advertised');
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,94);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Denmark maps regional station coordinates and seasonal ferry rates without mixed-ticket pseudo legs',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-denmark-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.from_name==='Svendborg'&&x.to_name==='Ærøskøbing');
 assert.equal(f.price,9.79);assert.equal(f.local_currency,'DKK');assert.equal(f.local_fare,73);
 assert(f.notes.includes('07:00')&&f.date===null);
 assert(b.connections.some(x=>x.mode==='ferry'&&x.free_service&&x.day_trip_only));
 assert(b.connections.every(f=>['rail','ferry'].includes(f.mode)));
 assert(b.connections.filter(f=>f.operator==='Aarhus Letbane / Midttrafik').every(f=>f.day_trip_only&&!f.route_eligible));
 assert.equal(b.routes.filter(r=>r.flight_count>0&&r.rail_count>0&&r.some_times_unconfirmed).length,40);
});

test('Romanian RON calendar, LOT and Eurowings advertisements and selected Volotea fares stay distinct',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch23-romania-central-volotea.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|IAS|BGY|2027-07-07'].slice(0,5),['advertised',25.99,'20:40',null,null]);
 assert.equal(airlineKey('LOT Polish Airlines'),'lot');
 assert(c['lot|LUZ|WAW|2027-07-17'][9].includes('carrier checkout'));
 assert.deepEqual(c['eurowings|VIE|STR|2027-07-27'].slice(0,5),['advertised',54.99,null,null,null]);
 assert.deepEqual(c['volotea|NAP|NTE|2027-07-03'].slice(0,5),['priced',33.91,'09:00','2027-07-03','11:35']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,121);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Sweden free road ferries remain local and Wasaline summer tariff has a limited season',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-sweden-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.operator==='Wasaline'&&x.price===47);
 assert(f.notes.includes('8 Aug')||f.notes.includes('8 August'));
 assert.equal(f.route_eligible,false);
 assert(b.connections.filter(x=>x.operator==='Trafikverket Färjerederiet'&&x.price===0).length>=82);
 assert(b.connections.filter(x=>x.operator==='Trafikverket Färjerederiet'&&x.price===0).every(x=>x.day_trip_only&&!x.route_eligible));
 assert(b.connections.every(f=>['rail','ferry'].includes(f.mode)));
 assert(b.connections.filter(x=>x.from_name==='Stockholm'||x.to_name==='Stockholm').every(x=>!x.route_eligible));
 assert.equal(b.routes.length,0);
});

test('Aegean direct live selections and same-day alternatives retain their provenance',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch24-chisinau-balkans-aegean.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['aegean|SKG|ATH|2027-07-02'].slice(0,5),['priced',53.8,'23:25','2027-07-03','00:20']);
 const a=c['aegean|ATH|CHQ|2027-08-28'];
 assert.equal(a[6],'A3330');assert(a[9].includes('A3332')&&a[9].includes('A3344')&&a[9].includes('Light'));
 assert.equal(airlineKey('Croatia Airlines'),'croatiaairlines');
 assert.equal(c['pegasus|KUT|SAW|2027-07-01'][0],'advertised');
 assert.equal(c['croatiaairlines|ZAG|DBV|2027-08-02'][0],'advertised');
 assert.equal(Object.keys(c).filter(k=>k.startsWith('aegean|')&&c[k][0]==='priced').length,26);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Finland keeps local free ferry, off-season restrictions and published Viking schedule separate',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-finland-rail-ferry.json',import.meta.url),'utf8')).rail;
 assert(b.connections.filter(x=>x.price===0).length>=142);
 assert(b.connections.filter(x=>x.price===0).every(x=>x.day_trip_only&&!x.route_eligible));
 assert(!b.connections.some(x=>x.operator==='Finferries Nagu Northern commuter'&&x.price===0&&[x.from_name,x.to_name].some(n=>n.includes('Seili'))));
 const v=b.connections.find(x=>x.operator==='Viking Line'&&x.from_city==='HEL'&&x.to_city==='TLL');
 assert.equal(v.price,14);assert.equal(v.date,null);
 assert(v.published_schedule.some(s=>s.valid_to==='2027-08-08'));
 assert(v.published_schedule.some(s=>s.valid_from==='2027-08-09'));
 assert.equal(b.routes.length,0);
 assert(b.connections.every(f=>['rail','ferry'].includes(f.mode)));
});

test('Gdansk PLN calendars and German GBP advertising keep prices and evidence separate',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch25-gdansk-germany.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|GDN|OSL|2027-07-05'].slice(0,5),['advertised',15.52,'06:00',null,null]);
 assert(c['wizz|GDN|OSL|2027-07-05'][9].includes('69 PLN'));
 assert.equal(c['wizz|GDN|EIN|2027-07-20'][1],51.5);
 assert(!Object.keys(c).some(k=>k.includes('|EIN|')&&k.endsWith('2027-07-18')));
 assert.deepEqual(c['easyjet|LJU|BER|2027-07-15'].slice(0,5),['advertised',37.74,null,null,null]);
 assert(c['easyjet|LJU|BER|2027-07-15'][9].includes('two passengers'));
 assert.equal(c['eurowings|DUS|LIS|2027-08-17'][1],50.42);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Norway maps Oslo summer works, free local crossings and unpriced coastal corridors',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-norway-rail-ferry.json',import.meta.url),'utf8')).rail;
 assert(b.connections.some(x=>x.mode==='rail'&&x.notes.includes('Oslo S closed 17 July')));
 assert(b.connections.filter(x=>x.price===0).length>=300);
 assert(b.connections.filter(x=>x.price===0).every(x=>x.day_trip_only&&!x.route_eligible));
 assert(b.connections.filter(x=>['Havila Voyages','Hurtigruten'].includes(x.operator)).every(x=>x.price===null&&!x.route_eligible));
 const f=b.connections.find(x=>x.operator==='Vy / Flåmsbana');
 assert.equal(f.local_fare,399);assert.equal(f.local_currency,'NOK');assert.equal(f.price,37.67);
 assert.equal(b.routes.length,0);
});

test('Polish Wizz calendars, Nordic cached fares and Corfu overnight flights retain verification state',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch26-polish-iberian-nordic.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|BUD|WRO|2027-07-21'].slice(0,5),['advertised',20.02,'17:20',null,null]);
 assert.equal(c['wizz|KTW|MST|2027-07-01'][1],26.76);
 assert(!Object.keys(c).some(k=>k.startsWith('wizz|KTW|MST|2027-08')));
 assert.equal(airlineKey('Air Europa'),'aireuropa');
 assert.equal(c['aireuropa|AGP|MAD|2027-07-15'][1],33.61);
 assert(c['aireuropa|AGP|MAD|2027-07-15'][9].includes('AGP–MAD'));
 assert.deepEqual(c['airbaltic|RIX|TKU|2027-08-11'].slice(0,5),['advertised',53,null,null,null]);
 assert.deepEqual(c['aegean|CFU|ATH|2027-07-02'].slice(0,5),['priced',43.8,'23:55','2027-07-03','00:55']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('aegean|CFU|ATH|')).length,21);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,33);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Estonia latest international online tariff preserves one-direction-only stops and distinct ferry fare caps',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-estonia-rail-ferry.json',import.meta.url),'utf8')).rail;
 const online=b.connections.filter(x=>x.operator==='Elron international online');
 assert.equal(online.length,287);
 const f=online.find(x=>x.from_name==='Tallinn'&&x.to_name==='Riga');
 assert.equal(f.price,29);assert.equal(f.date,null);
 assert(!online.some(x=>x.from_name==='Tallinn'&&['Šķirotava','Salaspils','Alotene'].includes(x.to_name)));
 assert(online.some(x=>x.from_name==='Alotene'&&x.to_name==='Tallinn'));
 assert(b.connections.some(x=>x.mode==='ferry'&&x.price===4.3&&x.from_name==='Virtsu'));
 assert(b.connections.every(x=>x.direct!==false||!x.route_eligible));
 assert.equal(b.routes.length,0);
});

test('UK Wizz solo GBP and Aer Lingus cached one-way fares remain indicative',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch27-bari-canaries-uk.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|TIA|LGW|2027-07-15'].slice(0,5),['advertised',19.2,'10:35',null,null]);
 assert.equal(c['wizz|LTN|BTS|2027-08-31'][1],51.61);
 assert.deepEqual(c['aerlingus|DUB|EDI|2027-07-19'].slice(0,5),['advertised',40.07,null,null,null]);
 assert(c['aerlingus|DUB|EDI|2027-07-19'][9].includes('24 hours'));
 assert.equal(c['easyjet|BHX|PRG|2027-08-28'][1],34.19);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Latvia separates current Vivi tariffs, narrow-gauge historical fares and river day cruises',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-latvia-rail-ferry.json',import.meta.url),'utf8')).rail;
 const narrow=b.connections.filter(x=>x.operator==='Gulbene–Alūksne Bānītis');
 assert.equal(narrow.length,90);assert(narrow.every(x=>!x.route_eligible&&x.date===null));
 assert.equal(narrow.find(x=>x.from_name==='Gulbene'&&x.to_name==='Alūksne').price,5);
 assert.equal(b.connections.find(x=>x.operator==='Jaunā Vecrīga / Elizabete'&&x.from_name==='Riga').price,20);
 assert(b.connections.filter(x=>x.operator==='Jaunā Vecrīga / Agnes').every(x=>x.day_trip_only&&!x.route_eligible));
 assert(!b.connections.some(x=>x.from_name==='Indra'||x.to_name==='Indra'));
 assert.equal(b.routes.length,0);
});

test('Rome direct calendars, regional French and Baltic fares and Heraklion overnight options retain evidence',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-ryanair-batch28-rome-france-baltic.json',import.meta.url),'utf8'));
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|FCO|BOD|2027-07-01'].slice(0,5),['advertised',29.99,'06:40',null,null]);
 assert.equal(c['wizz|BUD|LTN|2027-07-24'][1],31.2);
 assert.equal(airlineKey('Smartwings'),'smartwings');assert.equal(c['smartwings|PRG|VCE|2027-07-18'][1],58.82);
 assert.equal(airlineKey('Air Corsica'),'aircorsica');assert.equal(c['aircorsica|BIA|LYS|2027-07-02'][0],'advertised');
 assert.equal(c['airbaltic|TLL|VNO|2027-07-01'][1],39);
 assert.deepEqual(c['aegean|ATH|HER|2027-07-12'].slice(0,5),['priced',51.62,'23:45','2027-07-13','00:35']);
 assert(c['aegean|ATH|HER|2027-07-04'][9].includes('A3304'));
 assert.equal(Object.keys(c).filter(k=>k.startsWith('aegean|ATH|HER|')).length,23);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,39);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Lithuania excludes expired half-off and transfer-only products, keeps seasonal ferry historical fares separate',()=>{
 const b=JSON.parse(fs.readFileSync(new URL('../data/audit-batches/2027-01-01-lithuania-rail-ferry.json',import.meta.url),'utf8')).rail;
 const f=b.connections.find(x=>x.from_name==='Vilnius'&&x.to_name==='Kaunas'&&x.price!==null);
 assert.equal(f.price,5.16);assert.equal(f.date,null);
 assert.equal(b.connections.find(x=>x.from_name==='Kaunas'&&x.to_name==='Vilnius'&&x.price!==null).price,5.16);
 assert.equal(b.connections.find(x=>x.from_name==='Klaipėda'&&x.to_name==='Nida'&&x.price!==null).price,21.95);
 assert(b.connections.filter(x=>x.operator==='Dreverna harbour').every(x=>x.price===11&&!x.route_eligible));
 assert(!b.connections.some(x=>x.operator==='LTG Link'&&[x.from_name,x.to_name].includes('Riga')&&[x.from_name,x.to_name].includes('Jelgava')));
 assert(b.routes.every(x=>x.some_times_unconfirmed&&x.flight_count>0&&x.rail_count>0));
 assert.equal(b.routes.length,6);
});

test('Swiss dated GTFS evidence distinguishes one-way ferries, airport rail and day passes',()=>{
 const b=readRaw('audit-batches/2027-01-01-switzerland-rail-ferry').rail;
 assert(b.connections.some(f=>f.from_name==='Zurich Airport'&&f.to_name==='Zurich'&&f.local_fare===7.4));
 assert(b.connections.some(f=>f.from_name==='Horgen Autoquai'&&f.to_name==='Meilen Autoquai'&&f.price===2.71));
 assert(b.connections.some(f=>f.from_name==='Lindau Hafen'&&f.to_name==='Rorschach Hafen (See)'&&f.price===19.2));
 assert(b.connections.filter(f=>f.fareState==='schedule_only').every(f=>f.price===null&&!f.route_eligible));
 assert(!b.connections.some(f=>f.price===56.47)); // Saver Day Pass is a separate day product.
 assert(b.connections.every(f=>f.origin!==f.destination));
 assert.equal(b.routes.length,0);
});

test('Sky express selected dates and Canary nonresident market fares stay distinct',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch30-paris-milan-islands');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['skyexpress|ATH|SKG|2027-07-08'].slice(0,5),['priced',48.62,'22:35','2027-07-08','23:30']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('skyexpress|')&&c[k][0]==='priced').length,18);
 assert(c['skyexpress|ATH|SKG|2027-07-08'][9].includes('Observed alternatives'));
 assert.deepEqual(c['volotea|VRN|CAG|2027-07-01'].slice(0,5),['advertised',31,null,null,null]);
 assert.equal(airlineKey('SKY express'),'skyexpress');
 assert.equal(airlineKey('Binter Canarias'),'binter');
 assert.equal(airlineKey('Canaryfly'),'canaryfly');
 assert(c['binter|GMZ|TFN|2027-07-05'][9].includes('resident'));
 assert(c['canaryfly|TFN|VDE|2027-07-02'][0]==='advertised');
 assert.equal(safeBookingUrl({airline:'SKY express',booking_url:'https://flights.skyexpress.gr/en/search'}),'https://flights.skyexpress.gr/en/search');
 assert.equal(safeBookingUrl({airline:'Binter',booking_url:'https://example.test/'}),'https://www.bintercanarias.com/');
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Belgium keeps Brussels transit-only and free MDK ferry separate from paid DeWaterbus',()=>{
 const b=readRaw('audit-batches/2027-01-01-belgium-rail-ferry').rail;
 assert.equal(b.connections.length,1823);
 assert.equal(b.connections.filter(f=>f.price!==null).length,31);
 assert.equal(b.connections.filter(f=>f.free_service&&f.operator==='Agentschap MDK').length,18);
 assert(b.connections.filter(f=>f.free_service).every(f=>f.day_trip_only&&!f.route_eligible));
 assert(b.connections.some(f=>f.operator==='DeWaterbus'&&f.price===5&&f.day_trip_only));
 assert(b.connections.filter(f=>/Brussels/.test(f.from_name+' '+f.to_name)).every(f=>!f.route_eligible));
 assert(b.connections.some(f=>f.from_name==='Antwerp'&&f.to_name==='Breda'&&f.price===6&&!f.route_eligible));
 assert(!b.connections.some(f=>f.price===15&&f.operator==='Train+'));
 assert.equal(b.routes.length,0);
});

test('Romanian national rail service-origin masks preserve evidence without inventing boarding dates or fares',()=>{
 const b=readRaw('audit-batches/2027-01-01-romania-rail-ferry').rail;
 assert.equal(b.connections.length,1840);
 assert.equal(b.connections.filter(f=>f.price!==null).length,14);
 const a=b.connections.find(f=>f.from_name==='Oravița'&&f.to_name==='Anina'&&f.price!==null);
 assert.equal(a.price,7.38);assert.equal(a.local_fare,39.5);assert.equal(a.local_currency,'RON');
 assert.equal(a.service_start_days_mask_hex,'3fffffffffffffff');assert.equal(a.service_start_date_count,62);assert(a.service_date_basis.includes('trip start'));assert.equal(a.date,null);
 assert.equal(b.connections.filter(f=>f.service_start_days_mask_hex).length,1830);
 for(const f of b.connections.filter(f=>f.service_start_days_mask_hex)){
  assert.equal(BigInt('0x'+f.service_start_days_mask_hex).toString(2).replaceAll('0','').length,f.service_start_date_count);
  assert.equal(f.departure_time,null);assert.equal(f.date,null);
 }
 assert.equal(b.stations['rail:UNGHENI'].country,'MD');
 assert(b.connections.some(f=>f.from_name==='Budapest'&&f.to_name==='Arad'&&f.price===14.3&&!f.direct&&!f.route_eligible));
 assert(!b.connections.some(f=>f.mode==='ferry'));
 assert.equal(b.routes.length,0);
});

test('city trip mode returns whole itineraries, not detached segments, for every home and direction',async()=>{
 const {tripCityConnections,tripsForCity,tripCityCatalogue,homeAirportSet}=await import('../model.js');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const f={priceStatus:'checked_estimates',flightEndpoints:'both',perLeg:59.99,fromDate:'2027-07-01',toDate:'2027-08-31'};
 for(const selection of ['', 'VIE','BTS','BUD','VIE,BTS','VIE,BUD','BTS,BUD','VIE,BTS,BUD']){
   const homes=homeAirportSet(selection), data=tripCityConnections(m.routes,f,selection);
   for(const direction of ['inbound','outbound','both','roundtrip']){
     const groups=tripCityCatalogue(m.flights,m.airports,data,direction);
     assert(groups.length>0,selection+' '+direction);
     for(const city of groups){
       const rows=tripsForCity(data,city.code,direction);
       assert.equal(rows.length,city.matching,selection+' '+city.code);
       assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
       assert.equal(city.minPrice,Math.min(...rows.map(r=>r.total)));
       for(const route of rows){
         assert(!homes.size||homes.has(route.start));
         assert(route.cityCodes.includes(city.code));
         assert(route.legsResolved.length>=2);
         assert(route.date>=f.fromDate&&route.arrival<=f.toDate);
         assert.equal(route.legsResolved[0].origin,route.start);
         assert(['VIE','BTS','BUD'].includes(route.end));
       }
     }
   }
 }
 const vienna=tripCityConnections(m.routes,f,'VIE');
 const edi=tripsForCity(vienna,'EDI','inbound');
 assert(edi.length>0);
 assert(edi.some(r=>r.legsResolved.some(x=>x.origin!=='VIE'&&x.destination==='EDI')));
 assert(edi.some(r=>r.legsResolved.some(x=>x.mode==='rail')));
 assert(edi.every(r=>r.start==='VIE'&&r.legsResolved[0].origin==='VIE'));
 const impossible=tripCityConnections(m.routes,{...f,total:0},'VIE');
 assert.equal(tripCityCatalogue(m.flights,m.airports,impossible,'inbound').length,0);
 assert.equal(tripsForCity(impossible,'EDI','inbound').length,0);
});

test('direction and leg endpoint filters keep full routes with matching city leg, not unrelated routes',async()=>{
 const {tripCityConnections,tripsForCity}=await import('../model.js');
 const m=enrich(read('flights'),read('routes'),read('airports'),read('fare-checks'),read('rail'));
 const f={priceStatus:'checked_estimates',flightEndpoints:'both',perLeg:59.99,origin:'BGY',destination:'EDI'};
 const data=tripCityConnections(m.routes,f,'VIE');
 const incoming=tripsForCity(data,'EDI','inbound');
 assert(incoming.length>0);
 assert(incoming.every(r=>r.start==='VIE'&&r.legsResolved.some(x=>x.origin==='BGY'&&x.destination==='EDI')));
 assert.equal(tripsForCity(data,'EDI','outbound').length,0);
 assert.equal(tripsForCity(data,'EDI','roundtrip').length,0);
 const forged={...incoming[0],id:'forged-vie-start',start:'BTS'};
 assert(!tripCityConnections([forged],{},'BTS').trips.length);
});

test('Tirana ALL and Turkey advertised calendar candidates preserve FX and direct-source caveats',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch32-sardinia-france-tirana-turkey');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|TIA|PSR|2027-07-01'].slice(0,5),['advertised',14.49,'13:15',null,null]);
 assert(c['wizz|TIA|PSR|2027-07-01'][9].includes('Original ALL 1290'));
 assert.deepEqual(c['airserbia|INI|VIE|2027-07-14'].slice(0,5),['advertised',22.81,null,null,null]);
 assert.equal(c['pegasus|SAW|ADB|2027-07-01'][0],'advertised');
 assert.equal(c['ajet|SKP|SAW|2027-07-12'][1],45.62);
 assert.equal(airlineKey('AJet'),'ajet');assert.equal(airlineKey('Air Montenegro'),'airmontenegro');
 assert.equal(safeBookingUrl({airline:'AJet',booking_url:'https://example.test/'}),'https://ajet.com/');
 assert(!c['sunexpress|STN|ADB|2027-08-30']);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Bulgarian national rail service-origin masks and urban fares exclude unconfirmed ferries',()=>{
 const b=readRaw('audit-batches/2027-01-01-bulgaria-rail-ferry').rail;
 assert.equal(b.connections.length,2562);
 assert.equal(b.connections.filter(f=>f.price!==null).length,17);
 assert(b.connections.filter(f=>f.price!==null).every(f=>f.price===0.82&&f.day_trip_only&&!f.route_eligible));
 assert(b.connections.some(f=>f.from_name==='Sofia'&&f.to_name==='Bankya'&&f.price===0.82));
 assert(b.connections.every(f=>f.mode==='rail'&&f.date===null&&!f.route_eligible&&f.departure_time===null));
 assert(b.connections.every(f=>BigInt('0x'+f.service_start_days_mask_hex).toString(2).replaceAll('0','').length===f.service_start_date_count));
 assert.equal(Object.values(b.stations).find(x=>x.city==='Golenți').country,'RO');
 assert.equal(Object.values(b.stations).find(x=>x.city==='Kapıkule').country,'TR');
 assert.equal(b.routes.length,0);
});

test('Skopje and Warsaw currency calendars and Italian market prices retain passenger conditions',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch33-corfu-cologne-skopje-warsaw');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|SKP|BTS|2027-07-14'].slice(0,5),['advertised',15.76,'16:10',null,null]);
 assert(c['wizz|SKP|BTS|2027-07-14'][9].includes('Original MKD 969'));
 assert.deepEqual(c['wizz|WAW|BTS|2027-07-01'].slice(0,5),['advertised',24.51,'06:30',null,null]);
 assert(c['wizz|WAW|BTS|2027-07-01'][9].includes('Original PLN 109'));
 assert.equal(c['itaairways|FCO|GOA|2027-07-10'][0],'advertised');
 assert(c['aeroitalia|CIY|PSA|2027-07-15'][9].includes('resident'));
 assert(c['easyjet|CTA|NAP|2027-07-06'][9].includes('two passengers'));
 assert.equal(airlineKey('Aeroitalia'),'aeroitalia');assert.equal(airlineKey('ITA Airways'),'itaairways');
 assert.equal(safeBookingUrl({airline:'Aeroitalia',booking_url:'https://example.test/'}),'https://www.aeroitalia.com/');
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Luxembourg free domestic rail is not a confirmed later summer timetable',()=>{
 const b=readRaw('audit-batches/2027-01-01-luxembourg-rail-ferry').rail;
 assert.equal(b.connections.length,1363);
 assert.equal(b.connections.filter(f=>f.free_service&&f.price===0&&f.mode==='rail').length,1085);
 assert.equal(b.connections.filter(f=>f.price!==null).length,1089);
 assert.equal(b.connections.filter(f=>f.service_start_days_mask_hex).length,1359);
 assert(b.connections.filter(f=>f.service_start_days_mask_hex).every(f=>BigInt('0x'+f.service_start_days_mask_hex)<=3n&&f.date===null&&!f.route_eligible));
 assert(b.connections.some(f=>f.from_name==='Wasserbillig Ferry'&&f.to_name==='Oberbillig Ferry'&&f.price===1&&f.day_trip_only));
 assert(b.connections.some(f=>f.from_name==='Oberbillig Ferry'&&f.to_name==='Wasserbillig Ferry'&&f.price===1));
 assert.equal(b.routes.length,0);
});

test('Warsaw and Kraków converted calendars and Eurowings indexed fares stay advertised',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch34-crete-rome-romania-poland');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|KRK|GOA|2027-07-29'].slice(0,5),['advertised',20.02,'06:30',null,null]);
 assert(c['wizz|KRK|GOA|2027-07-29'][9].includes('Original PLN 89'));
 assert.deepEqual(c['eurowings|STR|BUD|2027-08-01'].slice(0,5),['advertised',54.99,null,null,null]);
 assert(c['eurowings|STR|BUD|2027-08-01'][9].includes('search-index snapshot'));
 assert.equal(c['eurowings|CGN|BCN|2027-08-24'][1],30.01);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Albania contains ferry tariffs but no invented operational passenger railway',()=>{
 const b=readRaw('audit-batches/2027-01-01-albania-rail-ferry').rail;
 assert.equal(b.connections.length,4);
 assert(b.connections.every(f=>f.mode==='ferry'&&f.date===null&&!f.route_eligible));
 assert(b.connections.some(f=>f.from_name==='Corfu'&&f.to_name==='Sarandë'&&f.price===19));
 assert(b.connections.some(f=>f.from_name==='Sarandë'&&f.to_name==='Corfu'&&f.price===19));
 const k=b.connections.find(f=>f.from_name==='Koman ferry terminal'&&f.to_name==='Fierzë ferry terminal');
 assert.equal(k.price,10);assert.equal(k.example_departure_local,'09:00');assert.equal(k.departure_time,null);assert(k.day_trip_only);
 assert.equal(b.routes.length,0);
});

test('Băneasa stays distinct from Otopeni and UK/Iberian market conditions remain explicit',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch35-catania-cardiff-baneasa-prague-naples');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|BUD|BBU|2027-08-30'].slice(0,5),['advertised',25.99,'10:05',null,null]);
 assert(c['wizz|BUD|BBU|2027-08-30'][9].includes('Original RON 139'));
 assert.deepEqual(c['wizz|PRG|SCV|2027-07-07'].slice(0,5),['advertised',41.99,'14:40',null,null]);
 assert.equal(c['iberia|PNA|MAD|2027-07-03'][1],26.41);
 assert.equal(airlineKey('Iberia'),'iberia');
 assert.equal(safeBookingUrl({airline:'Iberia',booking_url:'https://example.test/'}),'https://www.iberia.com/');
 assert(c['easyjet|NCL|BFS|2027-08-30'][9].includes('two passengers'));
 assert.equal(c['norwegian|BGO|PLQ|2027-08-14'][0],'advertised');
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Montenegro seat fares, overnight examples, airport halt and free ferry are separated',()=>{
 const b=readRaw('audit-batches/2027-01-01-montenegro-rail-ferry').rail;
 assert.equal(b.connections.length,99);
 assert.equal(b.connections.filter(f=>f.price!==null).length,94);
 assert.equal(b.connections.filter(f=>f.free_service&&f.day_trip_only&&f.mode==='ferry').length,2);
 const n=b.connections.find(f=>f.from_name==='Podgorica'&&f.to_name==='Belgrade');
 assert.equal(n.price,24.6);assert.equal(n.example_arrival_day_offset,1);assert.equal(n.date,null);assert.equal(n.departure_time,null);assert(!n.route_eligible);
 assert(b.connections.some(f=>f.from_name==='Podgorica'&&f.to_name==='Bar'&&f.price===2.8));
 assert(b.connections.some(f=>f.to_name==='Aerodrom (Podgorica Airport rail halt)'&&f.price===null&&f.day_trip_only));
 assert(b.connections.every(f=>!f.route_eligible));
 assert.equal(b.routes.length,0);
});

test('Larnaca Gyumri, Balkan market fares and live SKY express Heraklion remain separate',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch36-dubrovnik-dortmund-bergamo-greece');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|LCA|LWN|2027-08-28'].slice(0,5),['advertised',17.99,'06:10',null,null]);
 assert.equal(c['airserbia|BNX|BEG|2027-07-30'][1],36);
 assert.equal(c['airserbia|BNX|BEG|2027-07-30'][0],'advertised');
 assert.equal(c['transavia|NCE|ORY|2027-07-08'][1],38.42);
 assert.equal(c['lot|WAW|IEG|2027-07-12'][1],20.41);
 assert.deepEqual(c['skyexpress|HER|SKG|2027-07-05'].slice(0,5),['priced',49.69,'16:00','2027-07-05','17:10']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('skyexpress|HER|SKG|')&&c[k][0]==='priced').length,18);
 assert(c['skyexpress|HER|SKG|2027-07-05'][9].includes('Observed alternatives'));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Serbia rail fares preserve Soko separate, transfer-only international tariffs and ferry closures',()=>{
 const b=readRaw('audit-batches/2027-01-01-serbia-rail-ferry').rail;
 assert.equal(b.connections.length,85);
 assert.equal(b.connections.filter(f=>f.price!==null).length,25);
 const n=b.connections.find(f=>f.from_name==='Belgrade'&&f.to_name==='Niš');
 assert.equal(n.price,11.26);assert.equal(n.local_currency,'RSD');assert.equal(n.local_fare,1322);
 const s=b.connections.filter(f=>f.from_name==='Belgrade'&&f.to_name==='Subotica');
 assert(s.some(f=>f.price===8.26)&&s.some(f=>f.price===11.33&&f.operator.includes('Soko')));
 assert(b.connections.some(f=>f.from_name==='Budapest'&&f.to_name==='Belgrade'&&f.price===26&&!f.direct&&!f.route_eligible));
 assert(!b.connections.some(f=>f.mode==='ferry'));
 assert(b.connections.every(f=>!f.route_eligible&&f.date===null));
 assert.equal(b.routes.length,0);
});

test('Dortmund calendar and selected Athens flights preserve evidence distinction',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch37-edinburgh-catania-valencia');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|DTM|BNX|2027-08-11'].slice(0,5),['advertised',49.99,'08:50',null,null]);
 assert.deepEqual(c['aegean|TIA|ATH|2027-08-26'].slice(0,5),['priced',49,'19:25','2027-08-26','21:35']);
 assert.deepEqual(c['skyexpress|ATH|VIE|2027-07-01'].slice(0,5),['priced',39.44,'11:40','2027-07-01','13:00']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('aegean|TIA|ATH|')&&c[k][0]==='priced').length,30);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('skyexpress|ATH|VIE|')&&c[k][0]==='priced').length,9);
 assert(!Object.keys(c).some(k=>k.startsWith('aegean|SOF|ATH|')));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Bosnia summer Neretva railway preserves weekend restriction and historical fares',()=>{
 const b=readRaw('audit-batches/2027-01-01-bosnia-rail-ferry').rail;
 assert.equal(b.connections.length,22);
 assert.equal(b.connections.filter(f=>f.price!==null).length,5);
 const current=b.connections.filter(f=>f.route_eligible);
 assert.equal(current.length,4);
 assert(current.every(f=>f.price===15||f.price===5.3));
 assert(current.every(f=>f.published_schedule[0].valid_from==='2027-06-25'&&f.published_schedule[0].valid_to==='2027-09-26'&&f.published_schedule[0].weekdays.join(',')==='5,6,0'));
 const hist=b.connections.find(f=>f.from_name==='Sarajevo'&&f.to_name==='Mostar');
 assert.equal(hist.price,8.64);assert.equal(hist.local_fare,16.9);assert.equal(hist.local_currency,'BAM');assert(!hist.route_eligible);
 assert(b.connections.filter(f=>f.from_name==='Metković'||f.to_name==='Metković').every(f=>f.price===null&&!f.route_eligible));
 assert(!b.connections.some(f=>f.mode==='ferry'));
 assert.equal(b.routes.length,0);
});

test('Home reverse Wizz estimates preserve exchange rates and Eindhoven closure',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch38-eindhoven-home-wizz');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|BSL|BTS|2027-07-02'].slice(0,5),['advertised',52.11,'08:10',null,null]);
 assert(c['wizz|BSL|BTS|2027-07-02'][9].includes('Original CHF 47.99'));
 assert.equal(c['wizz|GHV|BUD|2027-07-01'][1],18.51);
 assert(c['wizz|GHV|BUD|2027-07-01'][9].includes('Original RON 99'));
 assert.deepEqual(c['wizz|PRN|TRS|2027-07-17'].slice(0,5),['advertised',29.99,null,null,null]);
 assert.equal(c['norwegian|CPH|MUC|2027-07-28'][1],57.62);
 assert(!Object.keys(c).some(k=>k.includes('|EIN|')&&k.slice(-10)<='2027-07-18'&&['priced','advertised'].includes(c[k][0])));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,1);
});

test('Kosovo maps every published Pejë corridor stop without inferring intermediate fares',()=>{
 const b=readRaw('audit-batches/2027-01-01-kosovo-rail-ferry').rail;
 assert.equal(Object.keys(b.stations).length,20);
 assert.equal(b.connections.length,380);
 assert.equal(b.connections.filter(f=>f.price!==null).length,30);
 assert(b.connections.some(f=>f.from_name==='Pristina'&&f.to_name==='Pejë'&&f.price===3));
 assert(b.connections.some(f=>f.from_name==='Fushë Kosovë'&&f.to_name==='Bardh i Madh'&&f.price===0.3));
 assert(b.connections.some(f=>f.from_name==='Budisalc'&&f.to_name==='Pejë'&&f.price===null));
 assert(!b.connections.some(f=>f.to_name==='Skopje'||f.to_name==='Hani i Elezit'||f.mode==='ferry'));
 assert(b.connections.every(f=>!f.route_eligible&&f.date===null&&f.departure_time===null));
 assert.equal(b.routes.length,0);
});

test('Basel market code and Turkish advertised fare evidence stay explicit',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch39-turkey-basel-memmingen');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['ajet|SAW|ADB|2027-07-27'].slice(0,5),['advertised',25.21,null,null,null]);
 assert.equal(c['ajet|SAW|ADB|2027-08-24'][1],26.41);
 assert(!c['pegasus|IST|ADB|2027-08-18']);
 assert.equal(c['wizz|TGM|FMM|2027-07-01'][1],17.99);
 assert(c['wizz|TGM|BSL|2027-07-12'][9].includes('Original CHF 18.99'));
 assert.equal(c['wizz|BUD|ESB|2027-07-21'][1],59.99);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,0);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,19);
 assert.deepEqual(Object.keys(b.airports).sort(),['ASR','DLM','NAV','TZX']);
});

test('North Macedonia keeps dated outbound schedules and historical rail prices separate',()=>{
 const b=readRaw('audit-batches/2027-01-01-north-macedonia-rail-ferry').rail;
 assert.equal(Object.keys(b.stations).length,18);
 assert.equal(b.connections.length,50);
 assert.equal(b.connections.filter(f=>f.price!==null).length,18);
 const k=b.connections.find(f=>f.from_name==='Skopje'&&f.to_name==='Kumanovo');
 assert.equal(k.price,1.41);assert.equal(k.local_fare,87);assert.equal(k.service_start_date_count,53);
 assert.equal(BigInt('0x'+k.service_start_days_mask_hex).toString(2).replaceAll('0','').length,53);
 assert.equal(b.connections.filter(f=>f.service_start_days_mask_hex).length,9);
 assert(b.connections.filter(f=>f.service_start_days_mask_hex).every(f=>f.from_name==='Skopje'));
 assert(b.connections.find(f=>f.from_name==='Skopje'&&f.to_name==='Martolci').price===null);
 assert(b.connections.every(f=>!f.route_eligible&&f.date===null));
 assert(!b.connections.some(f=>f.mode==='ferry'||f.to_name==='Pristina'));
 assert.equal(b.routes.length,0);
});

test('Volotea selected nonmember Monday fares remain timed and Wizz closure dates valid',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch40-faro-rome-volotea');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['volotea|BOD|BCN|2027-07-05'].slice(0,5),['priced',37,'10:35','2027-07-05','11:50']);
 assert.deepEqual(c['volotea|BCN|BOD|2027-08-30'].slice(0,5),['priced',30.83,'08:40','2027-08-30','10:00']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,18);
 assert(Object.keys(c).filter(k=>k.startsWith('volotea|')).every(k=>new Date(k.slice(-10)+'T00:00:00Z').getUTCDay()===1));
 assert.equal(c['wizz|BUD|EIN|2027-07-23'][1],55.99);
 assert(!Object.keys(c).some(k=>k.includes('|EIN|')&&k.slice(-10)<='2027-07-18'&&['priced','advertised'].includes(c[k][0])));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,2);
});

test('Turkey published ferry fares distinguish ports and mandatory charges from old rail prices',()=>{
 const b=readRaw('audit-batches/2027-01-01-turkey-rail-ferry').rail;
 assert.equal(b.connections.length,191);
 assert.equal(b.connections.filter(f=>f.price!==null).length,48);
 const a=b.connections.find(f=>f.from_name==='Ayvalık'&&f.to_name==='Mytilene'&&f.price!==null);
 assert.equal(a.price,33.64);assert.equal(a.base_fare_eur,30);assert.equal(a.mandatory_port_fee_local,200);assert.equal(a.mandatory_port_fee_currency,'TRY');
 assert(b.connections.some(f=>f.from_name==='Kuşadası'&&f.to_name==='Vathy, Samos'&&f.price===37&&!f.route_eligible));
 assert(b.connections.some(f=>f.from_name==='Kuşadası'&&f.to_name==='Pythagoreio, Samos'&&f.price===37&&!f.route_eligible));
 assert.equal(b.connections.find(f=>f.from_name==='Vathy, Samos'&&f.to_name==='Kuşadası').price,null);
 assert(b.connections.filter(f=>f.mode==='rail').every(f=>!f.route_eligible&&f.date===null));
 assert(!b.connections.some(f=>f.from_name==='Fethiye'&&f.to_name==='Rhodes Town'&&f.price!==null));
 assert.equal(b.routes.length,0);
});

test('Tuzla and Sibiu currency evidence stays advertised while Volotea dates are timed',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch41-fez-karlsruhe-volotea');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['volotea|TLS|PMO|2027-07-20'].slice(0,5),['priced',56.53,'18:50','2027-07-20','20:55']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&c[k][0]==='priced').length,14);
 assert.equal(c['wizz|TZL|HHN|2027-07-03'][1],26.07);
 assert(c['wizz|TZL|HHN|2027-07-03'][9].includes('Original BAM 50.99'));
 assert.equal(c['wizz|SBZ|FKB|2027-07-08'][1],52.16);
 assert(c['wizz|SBZ|FKB|2027-07-08'][9].includes('Original RON 279'));
 assert.deepEqual(c['wizz|TGD|BTS|2027-07-01'].slice(0,5),['advertised',24.99,'08:25',null,null]);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,7);
});

test('Cyprus ferry remains unpriced for 2027 and does not invent domestic rail',()=>{
 const b=readRaw('audit-batches/2027-01-01-cyprus-rail-ferry').rail;
 assert.equal(Object.keys(b.stations).length,2);
 assert.equal(b.connections.length,2);
 assert(b.connections.every(f=>f.mode==='ferry'&&f.price===null&&!f.route_eligible&&f.date===null));
 assert(b.connections.some(f=>f.from_name==='Limassol New Port'&&f.to_name==='Piraeus Gate E11'));
 assert(b.connections.some(f=>f.from_name==='Piraeus Gate E11'&&f.to_name==='Limassol New Port'));
 assert(b.connections.every(f=>f.notes.includes('2026')));
 assert.equal(b.routes.length,0);
});

test('Wizz EUR-market threshold differences remain indicative and Israel research is not promoted',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch42-memmingen-madeira');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['wizz|PMO|BEG|2027-07-24'].slice(0,5),['advertised',59.99,'09:25',null,null]);
 assert.equal(c['wizz|FKB|SBZ|2027-07-08'][1],59.99);
 assert.equal(c['wizz|FDH|SJJ|2027-07-01'][1],59.99);
 assert.equal(c['wizz|VCE|BOD|2027-07-01'][1],19.99);
 assert.equal(c['wizz|BUD|MLA|2027-08-29'][1],49.99);
 assert(!c['wizz|PMO|TLV|2027-07-28']);
 assert(!Object.keys(c).some(k=>k.startsWith('wizz|')&&k.includes('|TLV|')));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
 assert.equal(b.routes.filter(r=>r.some_times_unconfirmed).length,40);
});

test('Malta ferries preserve return-only fares and pending tourist increases',()=>{
 const b=readRaw('audit-batches/2027-01-01-malta-rail-ferry').rail;
 assert.equal(Object.keys(b.stations).length,14);
 assert.equal(b.connections.length,24);
 assert.equal(b.connections.filter(f=>f.price!==null).length,14);
 assert(b.connections.every(f=>f.mode==='ferry'&&f.date===null));
 const channel=b.connections.filter(f=>f.operator==='Gozo Channel');
 assert(channel.every(f=>f.price===null&&!f.route_eligible));
 assert(!b.connections.some(f=>f.price===5.5));
 const fast=b.connections.filter(f=>f.operator==='Gozo Highspeed');
 assert.equal(fast.length,8);assert(fast.every(f=>!f.route_eligible));
 assert(b.connections.some(f=>f.price===3&&f.from_name==='Sliema The Strand Ferry Terminal'&&f.to_name==='Valletta Marsamxett Ferry Terminal'));
 assert(b.connections.filter(f=>f.source.includes('cominoferries')).every(f=>!f.route_eligible));
 assert.equal(b.routes.length,0);
});

test('Moldova preserves separate trains, fare rules and overnight advisory-only evidence',()=>{
 const b=readRaw('audit-batches/2027-01-01-moldova-rail-ferry').rail;
 assert.equal(b.connections.length,276);
 assert.equal(b.connections.filter(f=>f.price!==null).length,70);
 assert.equal(Object.keys(b.stations).length,11);
 assert(b.connections.every(f=>f.mode==='rail'&&!f.route_eligible&&f.date===null));
 assert(b.connections.some(f=>f.from_name==='Chișinău'&&f.to_name==='Bucharest'&&f.price===31&&f.notes.includes('next day')));
 assert(b.connections.some(f=>f.from_name==='Chișinău'&&f.to_name==='Iași Socola'&&f.price===7.01&&f.local_fare===140&&f.local_currency==='MDL'));
 assert(b.connections.some(f=>f.from_name==='Chișinău'&&f.to_name==='Strășeni'&&f.price===1.2));
 assert(b.connections.filter(f=>f.operator.includes('1061/1062')).every(f=>f.price===null));
 assert(b.stations['rail:IASSOCOLA']&&b.stations['rail:IASNICOLINA']&&b.stations['rail:PLOIESTISUD']);
 assert(b.connections.every(f=>!f.from_name.includes('Kiev')&&!f.to_name.includes('Kiev')));
 assert.equal(b.routes.length,0);
});

test('Marseille–Athens selected fares remain distinct from Nordic advertised bag-limited prices',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch44-turkey-comiso-cuneo');
 const c=b.fare_checks.checks;
 assert.deepEqual(c['volotea|MRS|ATH|2027-08-18'].slice(0,5),['priced',37,'16:20','2027-08-18','20:00']);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|MRS|ATH|2027-07')).length,0);
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')&&(k.includes('|MRS|ATH|')||k.includes('|ATH|MRS|'))).length,21);
 assert.deepEqual(c['norwegian|BSL|CPH|2027-07-07'].slice(0,5),['advertised',16.81,null,null,null]);
 assert.deepEqual(c['airbaltic|RIX|PLQ|2027-07-12'].slice(0,5),['advertised',46,null,null,null]);
 assert(c['airbaltic|RIX|PLQ|2027-07-12'][9].includes('40×30×15'));
 assert(!Object.keys(c).some(k=>k.includes('|NTE|PRG|')||k.includes('|PRG|NTE|')));
});

test('Armenia maps verified train stops without turning old tariffs or seasonal timetables into 2027 bookings',()=>{
 const b=readRaw('audit-batches/2027-01-01-armenia-rail-ferry').rail;
 assert.equal(b.connections.length,783);
 assert.equal(Object.keys(b.stations).length,45);
 assert(b.connections.every(f=>f.mode==='rail'&&f.price===null&&!f.route_eligible&&f.date===null));
 assert(b.connections.some(f=>f.from_name==='Yerevan'&&f.to_name==='Gyumri'&&f.operator.includes('Gyumri regional')&&f.notes.includes('07:55–11:03')));
 assert(b.connections.some(f=>f.from_name==='Yerevan'&&f.to_name==='Araks'&&f.operator.includes('Araks regional')));
 assert(b.connections.some(f=>f.from_name==='Yerevan'&&f.to_name==='Shorzha'&&f.origin_station.includes('terminal unconfirmed')));
 assert(!b.connections.some(f=>[f.from_name,f.to_name].includes('Erasx')));
 assert(b.stations['rail:AYGEVAN']&&b.stations['rail:AYGEVANHALT']&&b.stations['rail:ARARATST']&&b.stations['rail:ARARATHALT']);
 assert.equal(b.routes.length,0);
});

test('TAROM regional flights have their own carrier filter, official booking host and aircraft-specific bag caveat',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch45-cuneo-dole-forli-balkan');const c=b.fare_checks.checks;
 assert.equal(airlineKey('TAROM'),'tarom');
 assert.equal(safeBookingUrl({airline:'TAROM',booking_url:'https://example.test/'}),'https://www.tarom.ro/');
 assert.deepEqual(c['tarom|OMR|OTP|2027-07-20'].slice(0,5),['advertised',18.01,null,null,null]);
 assert(c['tarom|OMR|OTP|2027-07-20'][9].includes('35×30×20'));
 assert(c['tarom|RMO|OTP|2027-07-07'][9].includes('BMEIA Moldova level 3'));
 assert.deepEqual(c['airserbia|INI|LJU|2027-07-24'].slice(0,5),['advertised',25.21,null,null,null]);
 assert(!b.flights.some(f=>['TAROM','Air Serbia'].includes(f.airline)));
});

test('Georgia retains winter train prices, source-only international restrictions and distinct Kutaisi interchanges',()=>{
 const b=readRaw('audit-batches/2027-01-01-georgia-rail-ferry').rail;
 assert.equal(b.connections.length,1367);
 assert.equal(b.connections.filter(f=>f.price!==null).length,3);
 assert.equal(Object.keys(b.stations).length,62);
 assert(b.connections.every(f=>f.mode==='rail'&&!f.route_eligible&&f.date===null));
 assert(b.connections.some(f=>f.from_name==='Tbilisi'&&f.to_name==='Batumi'&&f.price===13.15&&f.local_fare===36&&f.local_currency==='GEL'));
 assert(b.connections.some(f=>f.from_name==='Tbilisi'&&f.to_name==='Kutaisi International Airport'&&f.price===5.48&&f.local_fare===15&&f.notes.includes('2027-01-05')));
 assert(b.connections.some(f=>f.from_name==='Tbilisi'&&f.to_name==='Kutaisi International Airport'&&f.price===12.42&&f.local_fare===34));
 assert(b.stations['rail:KUT']&&b.stations['rail:KUTRAIL']&&b.stations['rail:RIONI']&&b.stations['rail:BORJOMIPARKI']&&b.stations['rail:BORJOMI']);
 assert(!b.connections.some(f=>[f.from_name,f.to_name].some(n=>/Baku|Bakuriani|Sachkhere/.test(n))));
 assert.equal(b.routes.length,0);
});

test('Iberian island quotes are advertised only and residency-sensitive or connecting fares remain excluded',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch46-figari-gdansk-islands');const c=b.fare_checks.checks;
 assert.deepEqual(c['vueling|SVQ|IBZ|2027-07-20'].slice(0,5),['advertised',15,null,null,null]);
 assert.deepEqual(c['tapairportugal|FAO|LIS|2027-07-07'].slice(0,5),['advertised',52,null,null,null]);
 assert.deepEqual(c['easyjet|FNC|GVA|2027-07-06'].slice(0,5),['advertised',50,null,null,null]);
 assert(!Object.keys(c).some(k=>k.startsWith('volotea|MAD|NTE|')||k.startsWith('volotea|NTE|MAD|')));
 assert(!c['bintercanarias|LPA|FUE|2027-07-22']&&!c['bintercanarias|LPA|TFS|2027-07-26']&&!c['aireuropa|TFN|SPC|2027-07-01']);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});

test('Morocco distinguishes train station, airport and ferry terminal, date-unknown tariffs and actual same-train calls',()=>{
 const b=readRaw('audit-batches/2027-01-01-morocco-rail-ferry').rail;
 assert.equal(b.connections.length,1807);
 assert.equal(b.connections.filter(f=>f.price!==null).length,33);
 assert.equal(Object.keys(b.stations).length,73);
 assert(b.connections.every(f=>['rail','ferry'].includes(f.mode)&&!f.route_eligible&&f.date===null));
 assert(b.stations['rail:CMN']&&b.stations['rail:CMN_AIRPORT']&&b.stations['rail:CASAPORT']&&b.stations['rail:RABATVILLE']&&b.stations['rail:BENINSARRAIL']&&b.stations['ferry:NADORPORT']&&b.stations['ferry:TANGERVILLEPORT']&&b.stations['ferry:TANGERMED']);
 assert(b.connections.some(f=>f.from_name==='Casablanca'&&f.to_name==='Marrakech'&&f.price===4.51&&f.local_fare===49&&f.operator.includes('Yalla')));
 assert(b.connections.some(f=>f.from_name==='Casablanca'&&f.to_name==='Casablanca Mohammed V Airport'&&f.operator.includes('Al Bidaoui')));
 assert(!b.connections.some(f=>f.from_name==='Casa Port'&&f.to_name==='Casablanca Mohammed V Airport'));
 assert(b.connections.some(f=>f.from_name==='Azemmour Halte'&&f.to_name==='El Jadida'&&f.operator.includes('secondary')));
 assert(b.connections.some(f=>f.from_name==='Almería Ferry Terminal'&&f.to_name==='Beni Ensar (Nador port)'&&f.price===47));
 assert(!b.connections.some(f=>f.mode==='ferry'&&f.price>=60));
 assert.equal(b.routes.length,0);
});

test('Lyon–Heraklion official prices preserve next-day arrival and regional advertisements remain unpriced-time',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch47-genoa-girona-granada');const c=b.fare_checks.checks;
 assert.deepEqual(c['volotea|HER|LYS|2027-07-06'].slice(0,5),['priced',33.91,'23:40','2027-07-07','01:55']);
 assert.deepEqual(c['volotea|LYS|HER|2027-08-31'].slice(0,5),['priced',37,'19:00','2027-08-31','23:05']);
 assert(c['volotea|LYS|HER|2027-08-31'][9].includes('Same-day arrival'));
 assert.deepEqual(c['volotea|SXB|TLS|2027-07-25'].slice(0,5),['advertised',44.42,null,null,null]);
 assert(!Object.keys(c).some(k=>k.startsWith('condor|')));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});

test('Egypt keeps foreign tariffs, winter samples and reference calls separate from bookable summer trips',()=>{
 const b=readRaw('audit-batches/2027-01-01-egypt-rail-ferry').rail;
 assert.equal(b.connections.length,839);
 assert.equal(b.connections.filter(f=>f.price!==null).length,13);
 assert(b.connections.every(f=>f.mode==='rail'&&!f.route_eligible&&f.date===null));
 assert(b.stations['rail:CAIRO']&&b.stations['rail:CAIROUPPER']&&b.stations['rail:SIDIGABER']&&b.stations['rail:MUBEK']);
 assert(b.connections.some(f=>f.from_name==='Cairo'&&f.to_name==='Sidi Gaber'&&f.price===41&&f.operator.includes('winter')));
 assert(b.connections.some(f=>f.from_name==='Luxor'&&f.to_name==='Aswan'&&f.local_currency==='USD'&&f.local_fare===35&&f.operator.includes('Abela')));
 assert(!b.connections.some(f=>/Sinai|Israel|Nuweiba|Taba/.test(f.from_name+' '+f.to_name)));
 assert.equal(b.routes.length,0);
});

test('Jersey is a separate airport destination and UK advertised prices remain unconfirmed',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch48-geneva-hamburg-haugesund-heraklion');
 assert.equal(b.airports.JER.country,'JE');
 assert.equal(b.airports.JER.city,'Jersey (St. Peter)');
 assert.deepEqual(b.fare_checks.checks['easyjet|JER|BFS|2027-07-08'].slice(0,5),['advertised',28.81,null,null,null]);
 assert(!Object.keys(b.fare_checks.checks).some(k=>k.startsWith('aerlingus|')));
 assert(!b.fare_checks.checks['easyjet|LPL|CDG|2027-07-06']);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,32);
});

test('Israel passenger transport research is archive-only under the current travel advisory',()=>{
 const b=readRaw('audit-batches/2027-01-01-israel-rail-ferry').rail;
 assert.equal(b.connections.length,0);
 assert.equal(b.routes.length,0);
 assert.equal(Object.keys(b.stations).length,0);
});

test('Naples–Skiathos selected direct prices preserve local timezone-aware times',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch49-heraklion-hahn-iasi-ibiza');const c=b.fare_checks.checks;
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')).length,21);
 assert.deepEqual(c['volotea|JSI|NAP|2027-07-01'].slice(0,5),['priced',30.83,'13:55','2027-07-01','14:40']);
 assert.deepEqual(c['volotea|NAP|JSI|2027-08-19'].slice(0,5),['priced',33.91,'15:10','2027-08-19','17:45']);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});

test('Jersey dated ferry floors appear in calendars but cannot be mistaken for selected sailings',()=>{
 const b=readRaw('audit-batches/2027-01-01-jersey-rail-ferry').rail;
 assert.equal(b.connections.length,146);
 const dated=b.connections.filter(f=>f.date!==null);
 assert.equal(dated.length,126);
 assert(b.connections.every(f=>f.mode==='ferry'&&!f.route_eligible));
 assert(dated.every(f=>f.fareState==='advertised'&&f.departure_time===null&&f.arrival_time===null&&f.published_sailing_options.length>0&&f.price<60));
 assert(dated.some(f=>f.destination==='ferry:JER'&&f.origin==='ferry:CARTERETFERRY'&&f.price===24.25));
 assert(b.stations['ferry:JER']&&b.stations['ferry:JER'].name==='Elizabeth Ferry Terminal');
 assert(!dated.some(f=>/Diélette/.test(f.from_name+' '+f.to_name)));
 assert.equal(b.routes.length,0);
});

test('Calvi and Toulon regional fares are separate physical airport advertisements',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch50-zielona-gora-nis-inverness-istanbul');const c=b.fare_checks.checks;
 assert.equal(b.airports.CLY.country,'FR');assert.equal(b.airports.TLN.country,'FR');
 assert.deepEqual(c['aircorsica|TLS|CLY|2027-08-22'].slice(0,5),['advertised',58,null,null,null]);
 assert.deepEqual(c['volotea|CLY|NTE|2027-07-03'].slice(0,5),['advertised',31.21,null,null,null]);
 assert.deepEqual(c['transavia|TLN|ORY|2027-07-02'].slice(0,5),['advertised',57.62,null,null,null]);
 assert(Object.values(c).every(x=>x[0]==='advertised'&&x[2]===null));
 assert.equal(b.routes.length,0);
});

test('Strasbourg–Málaga selected fares remain distinct from Vueling cached fares; all three home airports described',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch51-calvi-istanbul-jersey-mykonos');const c=b.fare_checks.checks;
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')).length,28);
 assert.deepEqual(c['volotea|SXB|AGP|2027-07-03'].slice(0,5),['priced',41.11,'17:50','2027-07-03','20:35']);
 assert.deepEqual(c['volotea|AGP|SXB|2027-08-28'].slice(0,5),['priced',46.26,'21:10','2027-08-28','23:55']);
 assert(Object.entries(c).filter(([k])=>k.startsWith('vueling|')).every(([,v])=>v[0]==='advertised'&&v[2]===null));
 assert.equal(b.routes.length,0);
 assert.match(readRaw('summary').criteria.start,/VIE, BTS or BUD/);
 assert.match(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),/Start und Rückkehr in Wien, Bratislava oder Budapest/);
});

test('Nordic independent comparisons preserve stronger Wizz evidence and add Norwegian market dates only',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch52-greek-islands-kerry');const c=b.fare_checks.checks;
 assert.deepEqual(c['norwegian|TRD|RIX|2027-07-30'].slice(0,5),['advertised',49,null,null,null]);
 assert.deepEqual(c['norwegian|TRD|ALC|2027-08-07'].slice(0,5),['advertised',53,null,null,null]);
 assert(!Object.keys(c).some(k=>k.startsWith('wizz|')||k.startsWith('finnair|')||k.includes('|LPX|')));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});

test('Dubrovnik–Nantes selected fare dates preserve direct flight times and exclude undated Air Serbia floors',()=>{
 const b=readRaw('audit-batches/2027-01-01-ryanair-batch53-kerry-klagenfurt-kalamata-katowice');const c=b.fare_checks.checks;
 assert.equal(Object.keys(c).filter(k=>k.startsWith('volotea|')).length,21);
 assert.deepEqual(c['volotea|DBV|NTE|2027-07-01'].slice(0,5),['priced',33.91,'19:45','2027-07-01','22:30']);
 assert.deepEqual(c['volotea|NTE|DBV|2027-08-31'].slice(0,5),['priced',37,'06:20','2027-08-31','08:50']);
 assert(!Object.keys(c).some(k=>k.startsWith('airserbia|')));
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});

test('Central-region independent fares keep exact calendar dates and not proxy quotes or invented times',()=>{
 const b=readRaw('audit-batches/2027-01-02-ryanair-batch54-katowice-kutaisi-leeds-lubeck-larnaca');const c=b.fare_checks.checks;
 assert.equal(Object.values(c).filter(v=>v[0]==='advertised').length,5);
 assert.deepEqual(c['wizz|FDH|SJJ|2027-08-29'].slice(0,5),['advertised',46.82,null,null,null]);
 assert(!c['wizz|FMM|SOF|2027-08-26']&&!c['wizz|DEB|LTN|2027-07-21']);
 assert.equal(b.routes.filter(r=>!r.some_times_unconfirmed).length,80);
});
