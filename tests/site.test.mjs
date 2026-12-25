import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {enrich,filterRoutes,filterFlights,sortRoutes,sortFlights,airlineKey,isTimed,safeBookingUrl,airportPoint,graphEdges,displayCity,daysBetween} from '../model.js';

const read = name=>JSON.parse(fs.readFileSync(new URL('../data/'+name+'.json',import.meta.url),'utf8'));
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
    assert(Number.isFinite(f.price)&&f.price>=0&&f.price<=40,f.id);
    assert(f.date>='2027-07-01'&&f.date<='2027-08-31',f.id);
    assert(['ryanair','wizz'].includes(airlineKey(f.airline)),f.id);
    assert(safeBookingUrl(f).startsWith('https://'),f.id);
  }
  for(const r of allRoutes){
    assert(['VIE','BTS'].includes(r.start),r.id);
    assert(['VIE','BTS','BUD'].includes(r.end),r.id);
    assert.equal(r.nights.length,r.cityCodes.length,r.id);
    assert(r.legsResolved.length===r.cityCodes.length+1,r.id);
    assert(r.legsResolved.every(f=>f.price<=40),r.id);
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
  for(const id of ['map','detail','include','exclude','include-mode','min-days','max-days','min-cities','max-cities','total','per-leg','start','end','no-overnight','no-airport-changes','verification','origin','destination','export','more'])assert(html.includes('id="'+id+'"'),id);
});