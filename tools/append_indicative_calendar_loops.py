"""Plan conservative, explicitly unconfirmed loops around dated official airline calendar
indications (including Wizz cells with multiple departures and no flight-specific time);
permit at most two uncertain arrival legs and require a timed final flight.
Never invent arrival dates or flight times, and reserve 3–4 calendar days
after a leg with unknown arrival to allow 2–3 nights even after midnight.
A confirmed priced flight must end each trip so return date is not guessed.
"""
import json,sys,pathlib,datetime,collections,heapq,functools,hashlib,itertools,re
from airport_availability import flight_allowed
p=pathlib.Path('.')
def load(f):return json.loads((p/f).read_text())
def write(f,d):(p/f).write_text(json.dumps(d,ensure_ascii=False,separators=(',',':'))+'\n')
def h(s):return hashlib.sha256(s.encode()).hexdigest()[:20]
def date(s):return datetime.date.fromisoformat(s)
def day(s,n):return (date(s)+datetime.timedelta(days=n)).isoformat()
def carrier_key(airline):
 a=airline.lower()
 if 'ryanair' in a:return 'ryanair'
 if 'wizz' in a:return 'wizz'
 if 'jet2' in a or 'jet 2' in a:return 'jet2'
 if a=='lot' or a.startswith('lot '):return 'lot'
 if 'aegean' in a:return 'aegean'
 return re.sub('[^a-z]','',a)
def key(f):return '|'.join([carrier_key(f['airline']),f['origin'],f['destination'],f['date']])
name=sys.argv[1]
idx=load('data/audit-index.json');
if not idx['batches'] or idx['batches'][-1]!=name:raise SystemExit('Only append to the most recent, unpublished audit shard.')
if load('data/coverage-audit.json')['batches'][-1].get('indicative_calendar_routes'):raise SystemExit('Indicative routes already generated for this shard.')
base=load('data/fare-checks.json');meta=base['airports'];sources=base['sources'];checks=base['checks'];flights=load('data/flights.json')['flights'];routes=load('data/routes.json')['routes']
checked_dates={k:(v[8] if len(v)>8 and v[8] else base.get('updated')) for k,v in checks.items()}
for n in idx['batches']:
 q=load('data/'+n);flights+=q.get('flights',[]);routes+=q.get('routes',[]);c=q.get('fare_checks',{});meta.update(c.get('airports',{}));old=len(sources);sources+=c.get('sources',[])
 for k,row in c.get('checks',{}).items():
  v=row[:];v[5]+=old;checks[k]=v;checked_dates[k]=v[8] if len(v)>8 and v[8] else c.get('updated') or q.get('updated')
b=load('data/'+name)
candidates={k for k,x in b['fare_checks']['checks'].items() if (k.startswith('wizz|') and x[0]=='advertised' and len(x)>9 and 'Wizz Air regular one-way calendar' in x[9]) or (k.startswith('eurowings|') and x[0]=='advertised' and len(x)>9 and 'Official Eurowings BASIC dated calendar for one adult' in x[9]) or (k.startswith('pegasus|') and x[0]=='advertised' and len(x)>9 and 'Official indicative date-specific one-adult EUR flexible calendar' in x[9]) or (k.startswith('volotea|') and x[0]=='advertised' and len(x)>9 and 'Official live advertised date-specific individual leg prices' in x[9]) or (k.split('|')[0] in {'sas','airbaltic'} and x[0]=='priced' and not x[3] and not x[4])}
home={'VIE','BTS','BUD'};start_home={'VIE','BTS','BUD'}
large={'ROME','MILAN','WARSAW','LONDON','PARIS','BER','BCN','MAD','ATH','NAP','VENICE','VLC','TRN','CPH','KRK','GDN','DUB','MAN','HAM','CGN','PRG','SOF','TIA','SKP','LIS','OPO','SVQ','PMO','BLQ','BRS','GLA','OSLO','RIX','VNO','TLL','BFS','MUC','FRA','LYS','BOD','STR','LIL','MRS','ALC','AGP','WRO','LPL','BHX','KTW','EIN','PSA','LJU','ZAG','GOT','AAR','SZG','GRZ','LNZ','FLR','EDI'}
carriers={'ryanair':'Ryanair','wizz':'Wizz Air','vueling':'Vueling','norwegian':'Norwegian','volotea':'Volotea','easyjet':'easyJet','eurowings':'Eurowings','transavia':'Transavia','airbaltic':'airBaltic','sas':'SAS','tapairportugal':'TAP Air Portugal','jet2':'Jet2','lot':'LOT Polish Airlines','aegean':'Aegean Airlines','pegasus':'Pegasus','croatiaairlines':'Croatia Airlines','aireuropa':'Air Europa','smartwings':'Smartwings','aircorsica':'Air Corsica','skyexpress':'SKY express','binter':'Binter','canaryfly':'Canaryfly','ajet':'AJet','sunexpress':'SunExpress','airmontenegro':'Air Montenegro','aeroitalia':'Aeroitalia','itaairways':'ITA Airways','iberia':'Iberia','tarom':'TAROM','airserbia':'Air Serbia'}
eligible={};inc=collections.defaultdict(list);out=collections.defaultdict(list)
for k,row in checks.items():
 a,o,d,t=k.split('|');st,price,dp,ad,ar,si,no,*rest=row
 if a not in carriers or not isinstance(price,(int,float)) or not 0<price<60 or not ('2027-07-01'<=t<='2027-08-31') or o not in meta or d not in meta or not flight_allowed(o,d,t,ad):continue
 if st=='priced' and dp and ad and ar and ad<='2027-08-31':exact=True
 elif k in candidates and st in ('advertised','priced'):exact=False
 else:continue
 fc,fn=meta[o];tc,tn=meta[d];source=sources[si]
 booking=rest[0] if rest and rest[0] else f'https://www.ryanair.com/at/de/trip/flights/select?adults=1&teens=0&children=0&infants=0&dateOut={t}&isReturn=false&originIata={o}&destinationIata={d}' if a=='ryanair' else f'https://wizzair.com/en-gb/booking/select-flight/{o}/{d}/{t}/null/1/0/0/null' if a=='wizz' else source
 f=dict(origin=o,destination=d,from_city=fc,to_city=tc,from_name=fn,to_name=tn,airline=carriers[a],date=t,price=price,departure_time=dp,arrival_date=ad if exact else None,arrival_time=ar if exact else None,flight=no if exact else None,source=source,booking_url=booking,status='official dated fare' if exact else 'official calendar dated indication (arrival unconfirmed)',checked=checked_dates[k])
 eligible[k]=f
 inc[(tc,ad if exact else t)].append(k);out[(fc,t)].append(k)
for m in [inc,out]:
 for z in m.values():z.sort(key=lambda k:(eligible[k]['price'],k))
def cost(s):return sum(eligible[k]['price'] for k in s)
@functools.lru_cache(maxsize=20000)
def prefix(city,t,depth):
 ans=[]
 for n in range(2,5 if city in large else 4):
  for k in inc[(city,day(t,-n))][:12]:
   f=eligible[k]
   if f['arrival_date'] is None and n<3:continue
   if f['origin'] in start_home:ans.append((k,))
   elif depth>1 and f['from_city'] not in home:ans.extend(s+(k,) for s in prefix(f['from_city'],f['date'],depth-1))
 return heapq.nsmallest(8,ans,key=lambda z:(cost(z),z))
@functools.lru_cache(maxsize=20000)
def suffix(city,t,depth,unknown=False):
 ans=[]
 for n in range(3 if unknown else 2,5 if city in large else 4):
  for k in out[(city,day(t,n))][:12]:
   f=eligible[k]
   if f['destination'] in home and f['arrival_date'] is not None:ans.append((k,))
   elif depth>1 and f['to_city'] not in home:ans.extend((k,)+s for s in suffix(f['to_city'],f['arrival_date'] or f['date'],depth-1,f['arrival_date'] is None))
 return heapq.nsmallest(8,ans,key=lambda z:(cost(z),z))
fids={x['id']:x for x in flights};bykey=collections.defaultdict(list)
for f in flights:bykey[key(f)].append(f)
existing={tuple(key(fids[i]) for i in r['legs']) for r in routes if all(i in fids for i in r['legs'])}
best={}
for k in sorted(candidates):
 if k not in eligible:continue
 f=eligible[k]
 if f['to_city'] in home:continue
 pre=[()] if f['origin'] in start_home else [] if f['from_city'] in home else prefix(f['from_city'],f['date'],2)
 post=suffix(f['to_city'],f['date'],2,True)
 for a,z in itertools.product(pre,post):
  chain=a+(k,)+z
  if len(chain)<3 or chain in existing:continue
  fs=[eligible[i] for i in chain];
  if sum(x['arrival_date'] is None for x in fs)>2:continue
  seq=tuple(x['to_city'] for x in fs[:-1]);total=round(cost(chain),2)
  if len(set(seq))!=len(seq) or set(seq)&home or total>220 or (date(fs[-1]['arrival_date'])-date(fs[0]['date'])).days>16:continue
  sig=(fs[0]['date'][:7],fs[0]['origin'],fs[-1]['destination'],seq)
  if sig not in best or total<best[sig][0]:best[sig]=(total,chain)
new=[]
for total,chain in sorted(best.values())[:40]:
 fs=[eligible[k] for k in chain];ids=[]
 for k,x in zip(chain,fs):
  matches=[f for f in bykey[k] if all(f.get(q)==x.get(q) for q in ['price','departure_time','arrival_time','arrival_date'])]
  if matches:f=matches[-1]
  else:
   f={**x,'id':'f-cal-'+h(k+'|'+str(x['price'])+'|'+str(x['departure_time'])+'|'+str(x['arrival_date'])+'|'+str(x['arrival_time']))}
   if f['id'] not in fids:b['flights'].append(f);fids[f['id']]=f;bykey[k].append(f)
  ids.append(f['id'])
 rid='r-'+h('|'.join(ids))
 if chain in existing:continue
 existing.add(chain)
 nights=[(date(j['date'])-date(i['arrival_date'] or i['date'])).days for i,j in zip(fs,fs[1:])]
 r=dict(id=rid,catalog_id='C'+h(rid)[:7],name='',total=total,nights_by_city=nights,start=fs[0]['date'],end=fs[-1]['arrival_date'],cities=[x['to_city'] for x in fs[:-1]],city_names=[x['to_name'] for x in fs[:-1]],airport_changes=[i['destination']+'→'+j['origin'] for i,j in zip(fs,fs[1:]) if i['destination']!=j['origin']],station_transfers=[],overnight_flights=[i['origin']+'→'+i['destination'] for i in fs if i['arrival_date'] and i['arrival_date']!=i['date']],verification='indicative calendar fare; one or two arrivals unconfirmed; 3–4 calendar days reserved at each such stop; checkout and transfers separate',some_times_unconfirmed=True,legs=ids,final_airport=fs[-1]['destination'],start_airport=fs[0]['origin'],flight_count=len(fs),rail_count=0,checked=b['updated'])
 b['routes'].append(r);new.append(r)
write('data/'+name,b)
if new:
 ledger=load('data/coverage-audit.json');stats=ledger['batches'][-1];stats['indicative_calendar_routes']=len(new);write('data/coverage-audit.json',ledger)
 s=load('data/summary.json');s['latest_coverage_batch']['indicative_calendar_routes']=len(new);st=s['stats'];st['routes']+=len(new);orig_ids={x['id'] for x in flights};newfs=[x for x in b['flights'] if x['id'] not in orig_ids];st['flight_observations']+=len(newfs);st['flight_records_including_route_specific_observations']+=len(newfs);st['city_sequences']=len({tuple(r['cities']) for r in routes+new});st['bud_routes']+=sum(r['final_airport']=='BUD' for r in new);st['verification']=dict(collections.Counter(r['verification'] for r in routes+new));st['statuses']=dict(collections.Counter(f['status'] for f in flights+newfs));write('data/summary.json',s)
 print('indicative',len(new),[(r['catalog_id'],r['total'],r['cities'],r['start'],r['end']) for r in new[:5]])
else:print('no safe indicative route')
