import csv,zipfile,io,collections,json,datetime,itertools,statistics
from pathlib import Path
import argparse
parser=argparse.ArgumentParser(description="Reproduce the dated Belgian July–August 2027 GTFS research extraction.")
parser.add_argument("archive",type=Path,help="Official SNCB December 31, 2026 GTFS ZIP")
parser.add_argument("outdir",type=Path)
args=parser.parse_args()
D=args.outdir; D.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(args.archive)
source='https://opendata-discovery-gtfs-static.api.production.belgianmobility.io/api/gtfs/feed/nmbssncb/static'
rd=lambda f:csv.DictReader(io.TextIOWrapper(z.open(f),encoding='utf-8-sig'))
all_days=[int((datetime.date(2027,7,1)+datetime.timedelta(days=i)).strftime('%Y%m%d')) for i in range(62)]
mask_all=(1<<62)-1;dayidx={v:i for i,v in enumerate(all_days)}
services={}
for x in rd('calendar.txt'):
    mask=0
    for i,d in enumerate(all_days):
        if int(x['start_date'])<=d<=int(x['end_date']) and x[(datetime.date(2027,7,1)+datetime.timedelta(days=i)).strftime('%A').lower()]=='1': mask|=1<<i
    services[x['service_id']]=mask
for x in rd('calendar_dates.txt'):
    i=dayidx.get(int(x['date']))
    if i is not None:
        k=x['service_id'];bit=1<<i
        services[k]=services.get(k,0)|bit if x['exception_type']=='1' else services.get(k,0)&~bit
route={x['route_id']:x for x in rd('routes.txt') if x['route_type']=='2'}
trips={x['trip_id']:(x['route_id'],services.get(x['service_id'],0)) for x in rd('trips.txt') if x['route_id'] in route and services.get(x['service_id'],0)}
stop={x['stop_id']:x for x in rd('stops.txt')};parents={k:x['parent_station'] or k for k,x in stop.items()};sched=collections.defaultdict(list)
for x in rd('stop_times.txt'):
    if x['trip_id'] in trips:sched[x['trip_id']].append((int(x['stop_sequence']),parents[x['stop_id']],x['arrival_time'],x['departure_time'],x['pickup_type'],x['drop_off_type']))
def minutes(t):
    a,b,c=map(int,t.split(':'));return 60*a+b+c/60
pairs={};major={}
# Exact French display names of important cities, also use lower-case substring matching for station variants.
# Map after output candidate name inventory inspection.
select_names=['Bruges','Gand-Saint-Pierre','Gand-Dampoort','Anvers-Central','Malines','Louvain','Liège-Guillemins','Namur','Dinant','Mons','Tournai','Courtrai','Ypres','Ostende','Hasselt','Genk','Tongres','Lierre','Audenarde','Geraardsbergen','Dendermonde','Saint-Nicolas','Furnes','Dixmude','Poperinge','Blankenberge','Knokke','Charleroi-Central','Spa','Verviers-Central','Eupen','Huy','Arlon','Marloie','Rochefort-Jemelle','La Louvière-Centre','Binche','Nivelles','Waterloo','Braine-l’Alleud','Braine-l\'Alleud','Landen','Aarschot','Diest','Turnhout','Herentals','Mol','Lommel','Bruxelles-Midi','Bruxelles-Central','Bruxelles-Nord','Brussels Airport-Zaventem','Luxembourg','Lille-Flandres','Aachen Hbf','Maastricht','Roosendaal','Noorderkempen','De Panne','Bastogne','Fleurus','Ottignies']
selected={id for id,x in stop.items() if x['location_type']=='1' and x['stop_name'].lower() in {s.lower() for s in select_names}}
def domestic(id):return id.split(':')[-1].startswith('S88')
def add(store,A,B,mask,typ,routeid):
    _,a,arr,dep,pick,drop=A;_,b,barr,bdep,bpick,bdrop=B
    if a==b or pick=='1' or bdrop=='1' or not (domestic(a) or domestic(b)):return
    try:duration=round(minutes(barr)-minutes(dep))
    except: return
    if not(0<duration<=480):return
    k=(a,b);v=store.get(k)
    if v is None:
        v={'mask':0,'dur':duration,'sample':[dep,barr],'types':set(),'ntrips':0};store[k]=v
    if duration<v['dur']:v['dur']=duration;v['sample']=[dep,barr]
    v['mask'] |= mask;v['ntrips']+=1;v['types'].add(typ)
for tid,rows in sched.items():
    rows.sort();r,mask=trips[tid];typ=route[r]['route_short_name']
    for a,b in zip(rows,rows[1:]):add(pairs,a,b,mask,typ,r)
    subset=[p for p in rows if p[1] in selected]
    for a,b in itertools.combinations(subset,2):add(major,a,b,mask,typ,r)

def convert(store):
    out=[]
    for (a,b),x in sorted(store.items()):
        ds=[str(d) for i,d in enumerate(all_days) if x['mask']&(1<<i)]
        sa,sb=stop[a],stop[b]
        if not ds:continue
        out.append({'from':sa['stop_name'],'to':sb['stop_name'],'fromStationId':a,'toStationId':b,'fromLat':float(sa['stop_lat']),'fromLon':float(sa['stop_lon']),'toLat':float(sb['stop_lat']),'toLon':float(sb['stop_lon']),'mode':'train','operator':'SNCB/NMBS','source':source,'timetableSource':'https://data.belgianmobility.io/en/knowledge-base.html','sourceAttribution':'Source: NMBS/SNCB - Open Data - 2026-12-31','priceEuro':None,'priceBasis':'summer 2027 timetable only; adult fare unverified','direct':True,'durationMinutes':x['dur'],'departureExample':x['sample'][0],'arrivalExample':x['sample'][1],'serviceDateStart':ds[0],'serviceDateEnd':ds[-1],'serviceDatesCount':len(ds),'serviceDates':ds,'railCategories':sorted(x['types']),'notes':'Scheduled in operator GTFS feed dated 2026-12-31; departure example is shortest observed timetable journey, actual date/realtime and fare must be rechecked. Brussels transit only.'})
    return out
allp=convert(pairs);majorp=convert(major)
coords=[]
for id in sorted({k for p in pairs for k in p}):
    s=stop[id];coords.append({'name':s['stop_name'],'stationId':id,'lat':float(s['stop_lat']),'lon':float(s['stop_lon']),'source':source,'kind':'station','country':'BE' if domestic(id) else 'crossborder'})
for name,rows in [('network',allp),('direct-major',majorp)]:
    (D/(name+'.json')).write_text(json.dumps({'country':'BE','checked':'2027-01-01','links':rows,'notes':['GTFS source is dated 2026-12-31, valid through Sep 30 2027. Filtered rail route_type=2 and actual July/August service_ids + calendar exceptions; excluded bus replacements and trips with boarding/alighting forbidden. Adult prices unknown; SNCB Train+ adult monthly €6 cap €15 from Feb1; youth €4 cap €6.50; check separate cross-border and airport supplements.']},ensure_ascii=False))
(D/'station-coordinates.json').write_text(json.dumps({'country':'BE','checked':'2027-01-01','cities':coords,'links':[]},ensure_ascii=False))
print('rail service trips',len(trips),'network directional pairs',len(allp),'major directional pairs',len(majorp),'stations',len(coords),'selected main stations',len(selected))
print(', '.join(sorted(stop[s]['stop_name'] for s in selected)))
