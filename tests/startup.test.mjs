import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {enrich,mergeAuditBatches,createStartupProjection,decodeStartupProjection,filterRoutes,sortRoutes,groupResults,tripCityConnections,tripCityCatalogue,cityCatalogue,cityCatalogueFromBasis,safeBookingUrl} from '../model.js';
const read=n=>JSON.parse(fs.readFileSync(new URL('../data/'+n+'.json',import.meta.url)));
const index=read('audit-index');
const m=mergeAuditBatches({flights:read('flights'),routes:read('routes'),airports:read('airports'),checks:read('fare-checks'),rail:read('rail')},index.batches.map(n=>read(n.slice(0,-5))));
const full=enrich(m.flights,m.routes,m.airports,m.checks,m.rail);
const compact=decodeStartupProjection(JSON.parse(JSON.stringify(createStartupProjection(full,'2027-01-01',m.checks.coverage))));
test('projection preserves every route, resolved leg, exact price, ID, airport, and all option metadata',()=>{
  assert.equal(compact.metadata.flightCount,full.flights.length);
  assert.equal(compact.unresolved,full.unresolved);
  assert.deepEqual(compact.cityNames,full.cityNames);
  assert.deepEqual(compact.airports,full.airports);
  assert.equal(compact.flights,null);
  for(let i=0;i<full.routes.length;i++){
    const original=full.routes[i], projected=compact.routes[i];
    assert.deepEqual(projected,JSON.parse(JSON.stringify(original)),original.id);
    assert.deepEqual(projected.legsResolved.map(safeBookingUrl),original.legsResolved.map(safeBookingUrl));
  }
  assert.deepEqual(cityCatalogueFromBasis(compact.metadata.basis,compact.airports,[]),cityCatalogue(full.flights,full.airports,[]));
});
test('projection returns exactly the same routes, grouped calendar prices, cities, directions and representatives across filter combinations',()=>{
  const filters=[{}, {priceStatus:'checked_estimates',perLeg:60,transport:'mixed'},
    {include:['ROME','MILAN'],includeMode:'any',exclude:['WARSAW'],start:'BTS',end:'BUD',perLeg:40},
    {query:'Berlin',minDays:5,maxDays:21,flightEndpoints:'both'},{transport:'rail',railOperator:'ÖBB'},
    {fromDate:'2027-08-01',toDate:'2027-08-31',verification:'timed',noOvernight:true,noAirportChanges:true},
    {origin:'VIE',destination:'FCO',priceStatus:'all'},
    {airline:'ryanair',priceStatus:'checked',minStay:2,maxStay:4}];
  for(const f of filters){
    const original=sortRoutes(filterRoutes(full.routes,f),'price'),projected=sortRoutes(filterRoutes(compact.routes,f),'price');
    assert.deepEqual(projected.map(r=>[r.id,r.total]),original.map(r=>[r.id,r.total]));
    const summarize=rows=>groupResults(rows,true,'price').map(g=>[g.key,g.minPrice,g.maxPrice,g.dateKeys,g.items.map(x=>x.id)]);
    assert.deepEqual(summarize(projected),summarize(original));
    for(const home of ['','VIE','BTS','BUD']){
      const originalTrips=tripCityConnections(full.routes,f,home),projectedTrips=tripCityConnections(compact.routes,f,home);
      for(const direction of ['inbound','outbound','both','roundtrip']){
        // Each full baseline uses all flights plus precisely the current filtered
        // trip legs. Use compact frequency basis + those same legs.
        assert.deepEqual(tripCityCatalogue(null,compact.airports,projectedTrips,direction,compact.metadata.basis),tripCityCatalogue(full.flights,full.airports,originalTrips,direction),JSON.stringify({f,home,direction}));
      }
    }
  }
});
test('malformed startup projections fail closed and allow raw fallback',()=>{
  assert.throws(()=>decodeStartupProjection({schema:999}));
  assert.throws(()=>decodeStartupProjection({schema:1,cityNames:[],metadata:{basis:{groups:[],representedRouteKeys:[]},airportCodes:[],carriers:[],operators:[],flightCount:1},airports:{},legs:{keys:['id'],values:[['x']],rows:[[1]]},routes:{keys:[],values:[],rows:[]}}));
});
test('full lazy snapshot retains all individual fares and export/filter data, rejects stale version',async()=>{
  const {createFullProjection,decodeFullProjection,filterFlights,sortFlights}=await import('../model.js');
  const startup={...compact,snapshotToken:'fixed-snapshot'};
  const raw=JSON.parse(JSON.stringify(createFullProjection(full,startup.snapshotToken)));
  assert.throws(()=>decodeFullProjection({...raw,snapshotToken:'different'},startup),/snapshot differs/);
  const loaded=decodeFullProjection(raw,startup);
  assert.equal(loaded.flights.length,full.flights.length);
  for(let i=0;i<full.flights.length;i++)assert.deepEqual(loaded.flights[i],JSON.parse(JSON.stringify(full.flights[i])));
  const exportRows=rows=>rows.map(f=>[f.id,f.date,f.departure_time,f.arrival_date,f.arrival_time,f.origin,f.destination,f.price,f.mode,f.operator||f.airline,f.flight,f.origin_station,f.destination_station,f.fareState,f.status,safeBookingUrl(f)]);
  for(const filter of [{},{origin:'VIE',destination:'FCO',perLeg:60},{transport:'ferry',priceStatus:'schedule'},{transport:'rail',railOperator:'CFL'},{airline:'wizz',priceStatus:'checked_estimates',verification:'timed'},{query:'London',fromDate:'2027-08-01',toDate:'2027-08-31'}]){
    assert.deepEqual(exportRows(sortFlights(filterFlights(loaded.flights,filter),'price')),exportRows(sortFlights(filterFlights(full.flights,filter),'price')));
  }
});
