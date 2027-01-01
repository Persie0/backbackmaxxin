import csv,zipfile,io,collections,json,datetime,itertools,unicodedata
from pathlib import Path
import argparse
parser=argparse.ArgumentParser(description="Reproduce the dated Romanian July–August 2027 railway GTFS research extraction.")
parser.add_argument("archive",type=Path,help="December 25, 2026 community GTFS ZIP from Romanian government data")
parser.add_argument("outdir",type=Path)
parser.add_argument("--extended",action="store_true",help="Include additional curated sightseeing and regional stations")
args=parser.parse_args()
D=args.outdir; D.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(args.archive); source='https://jbb.ghsq.de/gtfs/ro-railway.gtfs.zip'; official='https://data.gov.ro/organization/sc-informatica-feroviara-sa'; attribution='Informatică Feroviară open data, converted by Jonah Brüchert; OpenStreetMap contributors'
rd=lambda f:csv.DictReader(io.TextIOWrapper(z.open(f),encoding='utf-8-sig'))
all_days=[int((datetime.date(2027,7,1)+datetime.timedelta(days=i)).strftime('%Y%m%d')) for i in range(62)]; dayidx={v:i for i,v in enumerate(all_days)};services={}
for x in rd('calendar_dates.txt'):
 i=dayidx.get(int(x['date']))
 if i is not None:
  k=x['service_id'];bit=1<<i;services[k]=services.get(k,0)|bit if x['exception_type']=='1' else services.get(k,0)&~bit
route={x['route_id']:x for x in rd('routes.txt') if x['route_type'] in {'102','103','105','106','2'} and 'Auto' not in x['route_short_name']}; agencies={x['agency_id']:x['agency_name'] for x in rd('agency.txt')}
trips={x['trip_id']:(x['route_id'],services.get(x['service_id'],0)) for x in rd('trips.txt') if x['route_id'] in route and services.get(x['service_id'],0)}
stop={x['stop_id']:x for x in rd('stops.txt')};sched=collections.defaultdict(list)
for x in rd('stop_times.txt'):
 if x['trip_id'] in trips:sched[x['trip_id']].append((int(x['stop_sequence']),x['stop_id'],x['arrival_time'],x['departure_time'],x['pickup_type'],x['drop_off_type']))
def minutes(t):
 a,b,c=map(int,t.split(':'));return 60*a+b+c/60
names=['București Nord Gr.A','București Nord Gr.B','Aeroport Henri Coandă','Ploiești Vest','Ploiești Sud','Câmpina','Sinaia','Bușteni Hm.','Azuga','Predeal','Brașov','Sighișoara','Mediaș','Sibiu','Făgăraș','Alba Iulia','Teiuș','Aiud','Războieni','Cluj Napoca','Huedin','Oradea','Alesd','Deva','Simeria','Arad','Timișoara Nord','Lugoj','Caransebeș','Băile Herculane','Drobeta Turnu Severin','Craiova','Slatina','Pitești','Curtea de Argeș','Râmnicu Vâlcea','Călimănești','Târgu Jiu','Petroșani','Reșița Nord','Oravița','Anina','Jimbolia','Sânnicolau Mare','Buzău','Focșani','Bacău','Roman','Pașcani','Suceava','Suceava Nord Hm.','Iași','Vaslui','Bârlad','Tecuci','Galați','Brăila','Constanța','Mangalia','Eforie Nord','Medgidia','Cernavodă Pod','Tulcea Oraș Hm.','Piatra Neamț','Buhuși','Bicaz','Vatra Dornei','Vatra Dornei Băi hc.','Câmpulung Moldovenesc','Gura Humorului','Gura Humorului Oraș','Bistrița Nord','Dej Călători','Gherla','Năsăud','Sângeorz Băi','Vișeu de Jos','Sighetu Marmației','Baia Mare','Satu Mare','Carei','Jibou','Zalău Nord','Târgu Mureș','Reghin','Deda','Toplița','Gheorgheni','Miercurea Ciuc','Băile Tușnad','Sfântu Gheorghe','Zărnești','Râșnov','Băile Ocna Sibiului h.','Băile Felix','Băile Govora','Băile Olănești','Fetești','Călărași Sud','Oltenița','Giurgiu','Urziceni','Slobozia Veche','Alexandria','Roșiori Nord','Turnu Măgurele','Zimnicea','Motru','Bumbești Jiu','Lainici','Orșova','Vama','Putna','Dorohoi','Botoșani','Hârlău','Târgu Neamț','Comănești','Târgu Ocna','Onești','Adjud','Salonta','Chișineu Criș','Sântana','Curtici','Lőkösháza','Lokoshaza','Biharkeresztes','Nyirabrany','Ruse','Chișinău','Ungheni']
if args.extended: names.extend(['Rupea', 'Aiud Hm.', 'Câmpia Turzii', 'Azuga Hm.', 'Râșnov Hm.', 'Eforie Nord Hm.', 'Eforie Sud Hm.', 'Vama Hm.', 'Putna Hm.', 'Dorohoi Hm.', 'Bicaz Hm.', 'Buhuși Hm.', 'Drobeta Tr. Severin', 'Târgoviște', 'Curtea de Argeș Hm.', 'Câmpulung Moldov.', 'Băile Tușnad Hm.', 'Bumbești Hm.', 'Lainici Hm.', 'Sânnicolau Mare Hm.', 'Buziaș Hm.', 'Ocna Sibiului Hm.', 'Calafat', 'Cozia Hm.', 'Aeroport H. Coanda T1', 'Băile Sarata Monteoru hcv.', 'Gura Humorului Oraș', 'Valea Vișeului Hm.', 'Suceava Nord Hm.', 'Câmpulung', 'Bârlad', 'Nehoiașu Hm.', 'Târgu Neamț Hm.', 'Târgu Ocna Hm.'])
normalize=lambda v:''.join(c for c in unicodedata.normalize('NFD',v.lower()) if not unicodedata.combining(c))
selected={k for k,x in stop.items() if normalize(x['stop_name']).rstrip(' .') in {normalize(n).rstrip(' .') for n in names}}
pairs={};major={}
def add(store,A,B,mask,r):
 _,a,arr,dep,pick,drop=A;_,b,barr,bdep,bpick,bdrop=B
 if a==b or pick=='1' or bdrop=='1':return
 try:dur=round(minutes(barr)-minutes(dep))
 except:return
 if dur<=0 or dur>1000:return
 key=(a,b);x=store.setdefault(key,{'mask':0,'dur':dur,'sample':[dep,barr],'types':set(),'agencies':set(),'ntrips':0,'sampleRoute':r['route_url']})
 if dur<x['dur']:x['dur']=dur;x['sample']=[dep,barr];x['sampleRoute']=r['route_url']
 x['mask']|=mask;x['types'].add(r['route_short_name'].split(' ')[0]);x['agencies'].add(agencies.get(r['agency_id'],r['agency_id']));x['ntrips']+=1
for tid,rows in sched.items():
 rows.sort();r,mask=trips[tid];rr=route[r]
 for a,b in zip(rows,rows[1:]):add(pairs,a,b,mask,rr)
 sub=[p for p in rows if p[1] in selected]
 for a,b in itertools.combinations(sub,2):add(major,a,b,mask,rr)
def convert(data):
 out=[]
 for (a,b),x in sorted(data.items()):
  ds=[str(d) for i,d in enumerate(all_days) if x['mask']&(1<<i)];sa,sb=stop[a],stop[b]
  if not ds or not all([sa['stop_lat'],sa['stop_lon'],sb['stop_lat'],sb['stop_lon']]):continue
  out.append(dict(fromStationId=a,toStationId=b,**{'from':sa['stop_name'],'to':sb['stop_name']},fromLat=float(sa['stop_lat']),fromLon=float(sa['stop_lon']),toLat=float(sb['stop_lat']),toLon=float(sb['stop_lon']),operator=', '.join(sorted(x['agencies'])),mode='train',priceEuro=None,priceBasis='summer 2027 timetable only; adult fare unverified',direct=True,durationMinutes=x['dur'],departureExample=x['sample'][0],arrivalExample=x['sample'][1],serviceDates=ds,serviceDateStart=ds[0],serviceDateEnd=ds[-1],serviceDatesCount=len(ds),railCategories=sorted(x['types']),source=source,timetableSource=x['sampleRoute'],sourceAttribution=attribution,notes='Public government data converted to community GTFS. Actual shortest example service; departure not guaranteed for every listed date. Verify before booking; current works may affect summer timetable.'))
 return out
allp=convert(pairs);majorp=convert(major)
coords=[dict(name=stop[k]['stop_name'],stationId=k,lat=float(stop[k]['stop_lat']),lon=float(stop[k]['stop_lon']),source=source,sourceAttribution=attribution,kind='station',country='RO' if not k.startswith('09') else 'crossborder') for k in sorted({k for p in pairs for k in p}) if stop[k]['stop_lat'] and stop[k]['stop_lon']]
for name,rows in [('network',allp),('direct-major',majorp)]: (D/(name+'.json')).write_text(json.dumps({'country':'RO','checked':'2027-01-01','links':rows,'notes':['Community GTFS from official Romanian rail operator data + OSM; 2026-12-25 build; service range 2025-12-14 to 2027-12-11. Actual rail route types 102/103/105/106; excludes bus route_type 3. No exact adult fare. Government data '+official]},ensure_ascii=False))
(D/'station-coordinates.json').write_text(json.dumps({'country':'RO','checked':'2027-01-01','cities':coords,'links':[]},ensure_ascii=False))
print('trips',len(trips),'network',len(allp),'major',len(majorp),'stations',len(coords),'selected',len(selected));print('missing selection',set(names)-{stop[k]['stop_name'] for k in selected})
