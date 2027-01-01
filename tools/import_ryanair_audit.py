#!/usr/bin/env python3
"""Import bounded public Ryanair search evidence as an append-only audit shard.
Supports origin windows and pair-month calendar responses from scan_ryanair_audit.py.
Preserves history, records partial/blocked tasks, updates coverage queue; no purchases.
"""
import argparse, csv, datetime, functools, hashlib, heapq, itertools, json, pathlib, re
from urllib.parse import urlparse
from collections import defaultdict, Counter
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--input',action='append',type=pathlib.Path,required=True)
p.add_argument('--airports-csv',required=True,type=pathlib.Path,help='OurAirports public domain airports.csv')
p.add_argument('--slug',required=True)
p.add_argument('--date',required=True)
p.add_argument('--source-checks',type=pathlib.Path)
p.add_argument('--extra-fares',type=pathlib.Path,help='Optional independently dated and source-linked fare indications; never label a cached price as current checkout')
p.add_argument('--official-fares',type=pathlib.Path,help='Live airline booking-calendar/selected-availability evidence, distinct from cached ads; direct one adult EUR only')
p.add_argument('--route-cap',type=int,default=80)
args=p.parse_args()
from airport_availability import flight_allowed
if not re.fullmatch(r'[a-zA-Z0-9_-]+',args.slug):p.error('invalid slug')
root=pathlib.Path('.')
def load(n):return json.loads((root/n).read_text())
def write(n,v):(root/n).write_text(json.dumps(v,ensure_ascii=False,separators=(',',':'))+'\n')
def date(s):return datetime.date.fromisoformat(s)
def hash20(s):return hashlib.sha256(s.encode()).hexdigest()[:20]
def ak(a):
 a=a.lower()
 if 'ryanair' in a:return 'ryanair'
 if 'wizz' in a:return 'wizz'
 if 'jet2' in a or 'jet 2' in a:return 'jet2'
 if a=='lot' or a.startswith('lot '):return 'lot'
 if 'aegean' in a:return 'aegean'
 return re.sub('[^a-z]','',a)
def checkkey(f):return '|'.join([ak(f['airline']),f['origin'],f['destination'],f['date']])
index=load('data/audit-index.json');shardname='audit-batches/'+args.slug+'.json'
if shardname in index['batches']:p.error('slug already imported')
s=load('data/fare-checks.json');aps=load('data/airports.json')['airports'];flights=load('data/flights.json')['flights'];routes=load('data/routes.json')['routes'];rail=load('data/rail.json');ledger=load('data/coverage-audit.json');summary=load('data/summary.json')
checks=s['checks'];sources=s['sources'];meta=s['airports'];source_ix={v:i for i,v in enumerate(sources)}
def source_index(u):
 if u not in source_ix:source_ix[u]=len(sources);sources.append(u)
 return source_ix[u]
for fn in index['batches']:
 b=load('data/'+fn);flights.extend(b.get('flights',[]));routes.extend(b.get('routes',[]));aps.update(b.get('airports',{}));c=b.get('fare_checks',{});meta.update(c.get('airports',{}));srcs=[source_index(u) for u in c.get('sources',[])]
 for k,row in c.get('checks',{}).items():
  row=list(row);row[5]=srcs[row[5]];checks[k]=row
old_aps=set(aps);old_keys=set(checks);old_f=set(f['id'] for f in flights);oldr=len(routes)
excluded={'AMS','ARN','BMA','BRU','CRL','NYO','VST'}
home={'VIE','BTS','BUD'}
with args.airports_csv.open() as fp:oa={x['iata_code']:x for x in csv.DictReader(fp) if x['iata_code'] and x['scheduled_service']=='yes'}
def ap(code,info=None):
 if code in aps and code in meta:return True
 a=oa.get(code)
 if not a:return False
 groups={'JER':('JER','Jersey (St. Peter)'),'BHD':('BFS','Belfast City'),'PIK':('GLA','Glasgow (Prestwick)'),'OTP':('BBU','Bucharest (Otopeni)'),'STN':('LONDON','London (Stansted)'),'LTN':('LONDON','London (Luton)'),'LGW':('LONDON','London (Gatwick)'),'LHR':('LONDON','London (Heathrow)'),'SEN':('LONDON','London (Southend)'),'MXP':('MILAN','Milan (Malpensa)'),'BGY':('MILAN','Bergamo / Milan'),'LIN':('MILAN','Milan (Linate)'),'BVA':('PARIS','Paris (Beauvais)'),'CDG':('PARIS','Paris (Charles de Gaulle)'),'ORY':('PARIS','Paris (Orly)'),'CIA':('ROME','Rome (Ciampino)'),'FCO':('ROME','Rome (Fiumicino)'),'TSF':('VENICE','Venice (Treviso)'),'VCE':('VENICE','Venice'),'WMI':('WARSAW','Warsaw (Modlin)'),'WAW':('WARSAW','Warsaw (Chopin)'),'TRF':('OSLO','Oslo (Torp)'),'OSL':('OSLO','Oslo'),'HHN':('FRA','Frankfurt (Hahn)')}
 name=(info or {}).get('city',{}).get('name') or a['municipality'] or a['name']
 metro,name=groups.get(code,(code,name))
 if code not in aps:aps[code]=dict(name=a['name'],city=name,country=a['iso_country'],lat=float(a['latitude_deg']),lon=float(a['longitude_deg']),source='https://ourairports.com/data/')
 meta[code]=[metro,name];return True
records={}
for fn in args.input:
 for l in fn.read_text().splitlines():
  if not l.strip():continue
  x=json.loads(l)
  ident=(x['origin'],x.get('destination'),x.get('month',x.get('start')))
  # prefer an unpaginated complete response to a partial page or failure
  old=records.get(ident)
  if old and 'response' in old and (not x.get('response') or x['response'].get('nextPage') is not None and old['response'].get('nextPage') is None):continue
  records[ident]=x
deltas={};newcheap=set();freshcheap=set();coverage=[];returned=defaultdict(set);direct_cheap=defaultdict(list);blocked=0;partial=0;above=0;no_fare=0;done_window=0;done_pair=0
def update(key,row,authoritative=False):
 old=checks.get(key)
 # A three-day origin minimum is not daily coverage; retain a cheaper same-day verified quote.
 if not authoritative and old and old[0]=='priced' and isinstance(old[1],(int,float)) and old[1]<row[1]:return
 if old and old[0]==row[0] and old[1:5]==row[1:5] and old[6] and not row[6]:return
 if old!=row:checks[key]=row;deltas[key]=row
 if row[0]=='priced' and 0<row[1]<60:
  freshcheap.add(key)
  if key not in old_keys:newcheap.add(key)
def add(o,d,t,p,dp,ar,src,no,authoritative=False,oinfo=None,dinfo=None):
 global above
 if not isinstance(p,(int,float)) or not p>0 or not '2027-07-01'<=t<='2027-08-31':return
 if p>=60:above+=1
 if o in excluded or d in excluded or not flight_allowed(o,d,t,ar[:10] if ar else None):return
 k='|'.join(['ryanair',o,d,t])
 if p<60:
  direct_cheap[(o,d)].append(p)
  if not ap(o,oinfo) or not ap(d,dinfo):return
 elif not authoritative or k not in checks:return
 update(k,['priced',p,dp[11:16] if dp else None,ar[:10] if ar else None,ar[11:16] if ar else None,source_index(src),no],authoritative)
for x in records.values():
 o=x['origin'];src=x['source'];res=x.get('response');base=dict(carrier='Ryanair',origin=o,source=src,checked=args.date)
 if x.get('destination'):
  d=x['destination'];m=x['month'];base.update(destination=d,month=m)
  if not res or 'outbound' not in res:coverage.append(dict(base,status='source_blocked',note=x.get('error','Unexpected response')));blocked+=1;continue
  rows=res['outbound']['fares'];ps=[]
  for f in rows:
   t=f['day'];z=f.get('price');k=f'ryanair|{o}|{d}|{t}'
   if z and z.get('currencyCode')=='EUR':
    ps.append(z['value']);add(o,d,t,z['value'],f.get('departureDate'),f.get('arrivalDate'),src,None,True)
   else:
    no_fare+=1
    if k in checks and checks[k][0] in ('priced','advertised'):
     update(k,['sold_out' if f.get('soldOut') else 'unavailable' if f.get('unavailable') else 'not_returned',None,None,None,None,source_index(src),None],True)
  coverage.append(dict(base,status='checked_pair_month',minimum_eur=min(ps) if ps else None,cheap_dates=sum(0<p<60 for p in ps),calendar_rows=len(rows)));done_pair+=1
 else:
  base.update(start=x['start'],end=x['end'])
  if not res or 'fares' not in res:coverage.append(dict(base,status='source_blocked',note=x.get('error','Unexpected response')));blocked+=1;continue
  dest=[]
  for row in res['fares']:
   f=row['outbound'];d=f['arrivalAirport']['iataCode'];z=f['price'];dp=f['departureDate'];ar=f['arrivalDate']
   if z.get('currencyCode')!='EUR':continue
   dest.append([d,z['value']]);returned[o].add(d);add(o,d,dp[:10],z['value'],dp,ar,src,f.get('flightNumber'),False,f['departureAirport'],f['arrivalAirport'])
  full=res.get('nextPage') is None
  coverage.append(dict(base,status='checked_origin_window' if full else 'partial_origin_window',destinations=dest,note='Cheapest per returned destination for window; not all dates.',next_page=res.get('nextPage')))
  if full:done_window+=1
  else:partial+=1
# Independently dated, direct advertised fares are retained as tentative observations.
# A cached/local currency quote cannot overwrite an exact EUR observation.
extra_added=0
if args.extra_fares:
 for x in json.loads(args.extra_fares.read_text()):
  o,d,t=x['origin'],x['destination'],x['date'];price=x['price_eur'];carrier_key=ak(x['airline'])
  if x.get('direct') is not True or x.get('status')!='advertised' or not 0<price<60 or not '2027-07-01'<=t<='2027-08-31' or o in excluded or d in excluded or not flight_allowed(o,d,t) or not (ap(o) and ap(d)):continue
  k='|'.join([carrier_key,o,d,t])
  if checks.get(k,[None])[0]=='priced':continue
  old=checks.get(k)
  if old and old[0]=='advertised' and old[1]<=price and not x.get('fresh_official_calendar'):continue
  row=['advertised',round(price,2),x.get('departure_time') if re.fullmatch(r'[0-2][0-9]:[0-5][0-9]',str(x.get('departure_time',''))) else None,None,None,source_index(x['source']),None,x['booking_url'],args.date,x['note']]
  checks[k]=row;deltas[k]=row;extra_added+=1
# Live airline booking-calendar prices can be current dated observations even
# without time data. Only explicitly observed selected direct flights receive
# departure and arrival fields. Do not assign a calendar minimum to invented times.
official_count=official_timed_count=0
official_hosts={'airbaltic':'airbaltic.com','sas':'flysas.com','volotea':'volotea.com','aegean':'aegeanair.com','skyexpress':'skyexpress.gr'}
def official_url(url,domain):
 try:
  u=urlparse(url)
  return u.scheme=='https' and not u.username and not u.password and (u.hostname==domain or u.hostname.endswith('.'+domain))
 except (ValueError,AttributeError):return False
def valid_time(value):return isinstance(value,str) and bool(re.fullmatch(r'(?:[01][0-9]|2[0-3]):[0-5][0-9]',value))
if args.official_fares:
 for x in json.loads(args.official_fares.read_text()):
  a=ak(x['airline']);domain=official_hosts.get(a);o,d,t=x['origin'],x['destination'],x['date'];price=x['price_eur'];kind=x['observation']
  if not domain or not official_url(x.get('source',''),domain) or not official_url(x.get('booking_url',''),domain) or x.get('currency')!='EUR' or x.get('direct') is not True:continue
  if kind not in ('live_booking_calendar','live_selected_availability') or not isinstance(price,(int,float)) or not 0<price<60 or not '2027-07-01'<=t<='2027-08-31' or o in excluded or d in excluded or not flight_allowed(o,d,t,x.get('arrival_date')) or not (ap(o) and ap(d)):continue
  try:travel=date(t)
  except (TypeError,ValueError):continue
  dp=ad=ar=None
  if kind=='live_selected_availability':
   dp,ad,ar=x.get('departure_time'),x.get('arrival_date'),x.get('arrival_time')
   try:arrival=date(ad)
   except (TypeError,ValueError):continue
   if not valid_time(dp) or not valid_time(ar) or not 0<=(arrival-travel).days<=1:continue
   official_timed_count+=1
  k='|'.join([a,o,d,t]);old=checks.get(k)
  if kind=='live_booking_calendar' and old and old[0]=='priced' and old[1]==price and all(old[2:5]):continue
  direct_cheap[(o,d)].append(price);official_count+=1
  update(k,['priced',round(price,2),dp,ad,ar,source_index(x['source']),x.get('flight') if kind=='live_selected_availability' else None,x['booking_url'],args.date,x.get('note','Official live fare observation; checkout unconfirmed')],True)
# Timing-confirmed graph; construct routes around new dates in both directions.
eligible={};carrier={'ryanair':'Ryanair','wizz':'Wizz Air','norwegian':'Norwegian','vueling':'Vueling','volotea':'Volotea','easyjet':'easyJet','eurowings':'Eurowings','transavia':'Transavia','airbaltic':'airBaltic','sas':'SAS','tapairportugal':'TAP Air Portugal','jet2':'Jet2','lot':'LOT Polish Airlines','aegean':'Aegean Airlines','pegasus':'Pegasus','croatiaairlines':'Croatia Airlines','aireuropa':'Air Europa','smartwings':'Smartwings','aircorsica':'Air Corsica','skyexpress':'SKY express','binter':'Binter','canaryfly':'Canaryfly','ajet':'AJet','sunexpress':'SunExpress','airmontenegro':'Air Montenegro','aeroitalia':'Aeroitalia','itaairways':'ITA Airways','iberia':'Iberia','tarom':'TAROM','airserbia':'Air Serbia'}
for k,row in checks.items():
 a,o,d,t=k.split('|');st,p,dp,ad,ar,src,no,*rest=row
 if st!='priced' or not isinstance(p,(int,float)) or not 0<p<60 or not all((dp,ad,ar)) or ad>'2027-08-31' or o not in meta or d not in meta or o in excluded or d in excluded or not flight_allowed(o,d,t,ad):continue
 fc,fn=meta[o];tc,tn=meta[d];url=sources[src];bk=rest[0] if rest and rest[0] else f'https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut={t}&isReturn=false&originIata={o}&destinationIata={d}' if a=='ryanair' else f'https://wizzair.com/en-gb/booking/select-flight/{o}/{d}/{t}/null/1/0/0/null' if a=='wizz' else url
 eligible[k]=dict(origin=o,destination=d,date=t,departure_time=dp,arrival_date=ad,arrival_time=ar,price=p,airline=carrier.get(a,a),flight=no,status='official dated fare',source=url,booking_url=bk,from_city=fc,to_city=tc,from_name=fn,to_name=tn)
inc=defaultdict(list);out=defaultdict(list)
for k,f in eligible.items():inc[(f['to_city'],f['arrival_date'])].append(k);out[(f['from_city'],f['date'])].append(k)
for ix in [inc,out]:
 for l in ix.values():l.sort(key=lambda k:(eligible[k]['price'],k))
large={'ROME','MILAN','WARSAW','LONDON','PARIS','BER','BCN','MAD','ATH','NAP','VENICE','VLC','TRN','CPH','KRK','GDN','DUB','MAN','HAM','CGN','PRG','SOF','TIA','SKP','LIS','OPO','SVQ','PMO','BLQ','BRS','GLA','OSLO','RIX','VNO','TLL','BFS','MUC','FRA','LYS','BOD','STR','LIL','MRS','ALC','AGP','WRO','LPL','BHX','KTW','EIN','PSA','LJU','ZAG','GOT','AAR','SZG','GRZ','LNZ','FLR','EDI'}
def cost(seq):return sum(eligible[k]['price'] for k in seq)
@functools.lru_cache(maxsize=20000)
def prefix(city,t,remaining):
 if not remaining:return []
 ans=[]
 for n in range(2,5 if city in large else 4):
  day=(date(t)-datetime.timedelta(days=n)).isoformat()
  for k in inc[(city,day)][:25]:
   f=eligible[k]
   if f['origin'] in home:ans.append((k,))
   elif f['from_city'] not in home and remaining>1:
    for s in prefix(f['from_city'],f['date'],remaining-1):ans.append(s+(k,))
 return heapq.nsmallest(14,ans,key=lambda a:(cost(a),a))
@functools.lru_cache(maxsize=20000)
def suffix(city,t,remaining):
 if not remaining:return []
 ans=[]
 for n in range(2,5 if city in large else 4):
  day=(date(t)+datetime.timedelta(days=n)).isoformat()
  for k in out[(city,day)][:25]:
   f=eligible[k]
   if f['destination'] in home:ans.append((k,))
   elif f['to_city'] not in home and remaining>1:
    for s in suffix(f['to_city'],f['arrival_date'],remaining-1):ans.append((k,)+s)
 return heapq.nsmallest(14,ans,key=lambda a:(cost(a),a))
fby={f['id']:f for f in flights};idx=defaultdict(list)
for f in flights:idx[(checkkey(f),f['price'],f['departure_time'],f['arrival_date'],f['arrival_time'])].append(f)
existing={tuple(checkkey(fby[i]) for i in r['legs']) for r in routes if all(i in fby for i in r['legs'])}
best={};best_new={}
for k in sorted(freshcheap):
 if k not in eligible or k not in deltas:continue
 f=eligible[k]
 pre=[()] if f['origin'] in home else [] if f['from_city'] in home else prefix(f['from_city'],f['date'],2)
 post=[()] if f['destination'] in home else [] if f['to_city'] in home else suffix(f['to_city'],f['arrival_date'],2)
 for a,b in itertools.product(pre,post):
  chain=a+(k,)+b
  if len(chain)<3 or chain in existing:continue
  fs=[eligible[z] for z in chain];seq=tuple(x['to_city'] for x in fs[:-1])
  if len(set(seq))!=len(seq) or set(seq)&home:continue
  total=round(cost(chain),2)
  if total>250:continue
  sig=(fs[0]['date'][:7],fs[0]['origin'],fs[-1]['destination'],seq)
  if sig not in best or total<best[sig][0]:best[sig]=(total,chain)
  for c in seq:
   if c not in old_aps and (c not in best_new or total<best_new[c][0]):best_new[c]=(total,chain)
chosen={k:p for p,k in best_new.values()}
for p,k in sorted(best.values()):
 if len(chosen)>=args.route_cap:break
 chosen[k]=p
newf=[];newr=[]
def materialize(k):
 c=eligible[k];ident=(k,c['price'],c['departure_time'],c['arrival_date'],c['arrival_time'])
 if idx.get(ident):return idx[ident][-1]
 f=c.copy();f['id']='f-'+hash20(json.dumps(f,ensure_ascii=False,sort_keys=True,separators=(',',':')));f['checked']=args.date
 if f['id'] not in fby:newf.append(f);fby[f['id']]=f;idx[ident].append(f)
 return fby[f['id']]
for chain,total in sorted(chosen.items(),key=lambda x:(x[1],x[0])):
 fs=[materialize(k) for k in chain];ids=[f['id'] for f in fs];rid='r-'+hash20('|'.join(ids))
 if chain in existing:continue
 r=dict(id=rid,catalog_id=f'R{len(routes)+len(newr)+1:04d}',name='',total=total,nights_by_city=[(date(b['date'])-date(a['arrival_date'])).days for a,b in zip(fs,fs[1:])],start=fs[0]['date'],end=fs[-1]['arrival_date'],cities=[x['to_city'] for x in fs[:-1]],city_names=[x['to_name'] for x in fs[:-1]],airport_changes=[a['destination']+'→'+b['origin'] for a,b in zip(fs,fs[1:]) if a['destination']!=b['origin']],station_transfers=[],overnight_flights=[x['origin']+'→'+x['destination'] for x in fs if x['date']!=x['arrival_date']],verification='official dated prices and times',some_times_unconfirmed=False,legs=ids,final_airport=fs[-1]['destination'],start_airport=fs[0]['origin'],flight_count=len(fs),rail_count=0,checked=args.date)
 newr.append(r);existing.add(chain)
# Shard remaps its own source indices, never rewrites the base.
local_sources=[];local_ix={};local_checks={}
for k,row in deltas.items():
 row=list(row);u=sources[row[5]]
 if u not in local_ix:local_ix[u]=len(local_sources);local_sources.append(u)
 row[5]=local_ix[u];local_checks[k]=row
new_aps=set(aps)-old_aps
batch=dict(schema=1,updated=args.date,flights=newf,routes=newr,airports={c:aps[c] for c in sorted(new_aps)},fare_checks=dict(sources=local_sources,airports={c:meta[c] for c in sorted(new_aps)},checks=local_checks))
write('data/'+shardname,batch);index['batches'].append(shardname);write('data/audit-index.json',index)
# Monotonic task ledger, one entry per attempted source response, no partial page counted complete.
ledger['coverage'].extend(coverage)
if args.source_checks:ledger.setdefault('source_checks',[]).extend(json.loads(args.source_checks.read_text()))
all_codes=set(aps)
for x in ledger['coverage']:
 if not isinstance(x,dict):continue
 for d in x.get('destinations',[]):
  if isinstance(d,str):all_codes.add(d)
  if isinstance(d,list) and d and isinstance(d[0],str):all_codes.add(d[0])
 if x.get('origin'):all_codes.add(x['origin'])
 if x.get('destination') and x['destination']!='*':all_codes.add(x['destination'])
all_codes={c for c in all_codes if len(c)==3 and c.isalpha() and c not in excluded}
done_w=defaultdict(set);done_pairs=set()
for x in ledger['coverage']:
 if x.get('carrier')=='Ryanair' and x.get('status')=='checked_origin_window' and x.get('start') and x.get('end') and ((date(x['end'])-date(x['start'])).days==2 or x['start'][-2:]=='31'):done_w[x['origin']].add(x['start'])
 if x.get('carrier')=='Ryanair' and x.get('status')=='checked_pair_month':done_pairs.add((x['origin'],x['destination'],x['month']))
todo=[]
for o in sorted(all_codes):
 for m in ['07','08']:
  missing=[f'2027-{m}-{d:02}' for d in range(1,32,3) if f'2027-{m}-{d:02}' not in done_w[o]]
  if missing:todo.append(dict(origin=o,month='2027-'+m,missing_window_starts=missing,status='pending'))
pairs_todo=set()
for x in ledger['coverage']:
 if x.get('carrier')!='Ryanair' or x.get('status') not in ('checked_origin_window','partial_origin_window') or not x.get('start'):continue
 o=x['origin'];m=x['start'][:7]
 for ds in x.get('destinations',[]):
  d=ds if isinstance(ds,str) else ds[0] if isinstance(ds,list) and ds else None
  if d not in all_codes or o not in all_codes or o==d:continue
  for a,b in [(o,d),(d,o)]:
   if (a,b,m) not in done_pairs:pairs_todo.add((a,b,m))
queue=ledger['queue'];queue['ryanair_origin_inventory']=todo;queue['ryanair_pair_month']=[dict(origin=o,destination=d,month=m,status='pending') for o,d,m in sorted(pairs_todo)];queue['other_carriers_and_comparators']['per_airport']=sorted(all_codes)
stats=dict(checked=args.date,batch=args.slug,airport_scope=sorted({x['origin'] for x in records.values()}),successful_origin_windows=done_window,successful_pair_months=done_pair,partial_windows=partial,blocked=blocked,cheap_window_or_calendar_dates=len(freshcheap),new_cheap_dates=len(newcheap),changed_rows=len(deltas),advertised_extra_dates=extra_added,official_live_dates=official_count,official_timed_dates=official_timed_count,cheap_directed_pairs=len(direct_cheap),above_cap_observations=above,no_fare_dates=no_fare,new_airports=sorted(new_aps),new_routes=len(newr),origin_inventory_pending=sum(len(x['missing_window_starts']) for x in todo),pair_month_pending=len(pairs_todo),airport_queue=len(all_codes))
ledger.setdefault('batches',[]).append(stats);ledger['updated']=args.date
write('data/coverage-audit.json',ledger)
st=summary['stats'];st['flight_observations']+=len(newf);st['flight_records_including_route_specific_observations']=len(flights)+len(newf);st['routes']=len(routes)+len(newr);st['city_sequences']=len({tuple(r['cities']) for r in routes+newr});st['timed_routes']=sum(not r['some_times_unconfirmed'] for r in routes+newr);st['bud_routes']=sum(r['final_airport']=='BUD' for r in routes+newr);st['airport_count']=len(aps);st['statuses']=dict(Counter(f['status'] for f in flights+newf));st['verification']=dict(Counter(r['verification'] for r in routes+newr));summary['latest_coverage_batch']=stats;summary['updated']=args.date;write('data/summary.json',summary)
report=['# Flight coverage audit — '+args.slug,'',f"Completed {done_window} origin windows and {done_pair} directed pair-months; {partial} incomplete pagination windows; {blocked} blocked requests. {len(freshcheap)} dated qualifying fare observations, {len(newcheap)} previously absent fare keys, {len(newr)} new complete routes. {len(new_aps)} new physical airport records.",'', 'New airports: '+(', '.join(sorted(new_aps)) or 'none'),'','| Origin | Destination | priced dates/observations under €60 | minimum |','|---|---|---:|---:|']
for (o,d),ls in sorted(direct_cheap.items()):report.append(f'| {o} | {d} | {len(ls)} | €{min(ls):.2f} |')
report+=['','## Example complete routes']
for r in newr[:12]:
 report+=['',f"- {r['catalog_id']} · {r['start']} – {r['end']} · €{r['total']:.2f} · {r['start_airport']} → "+' → '.join(r['city_names'])+' → '+r['final_airport']]
 for i in r['legs']:
  z=fby[i];report.append(f"  - {z['date']} {z['origin']} → {z['destination']} €{z['price']:.2f} ([fare source]({z['source']}))")
if args.source_checks:
 report+=['','## Other source checks']
 for x in json.loads(args.source_checks.read_text()):report.append(f"- {x['carrier']} {x['origin']} → {x['destination']}: {x['status']}; {x['details']} ([source]({x['source']}))")
if args.official_fares:
 report+=['','## Official live calendar / selected availability',f"{official_count} dated direct one-adult live prices; {official_timed_count} timed selected-date observation(s); distinct from cached advertised fares. Booking not guaranteed."]
 for x in json.loads(args.official_fares.read_text()):report.append(f"- {x['origin']} → {x['destination']} · {x['date']} · EUR {x['price_eur']:.2f} · {x['observation']} ([source]({x['source']}))")
if args.extra_fares:
 report+=['','## Independently advertised fare candidates']
 for x in json.loads(args.extra_fares.read_text()):report.append(f"- {x['origin']} → {x['destination']} · {x['date']} · EUR estimate {x['price_eur']:.2f} · {x['note']} ([source]({x['source']}))")
report+=['',f"Queue: {stats['airport_queue']} airport codes; {stats['origin_inventory_pending']} open origin windows and {stats['pair_month_pending']} identified directed pair-month checks. Other carriers and independent comparisons remain in progress. No booking; prices can change. Origin windows provide a dated per-destination minimum, not every available departure."]
(root/'reports'/f'{args.slug}.md').write_text('\n'.join(report)+'\n')
print(json.dumps(stats));print('examples',[(r['catalog_id'],r['total'],r['cities'],r['start']) for r in newr[:3]])
