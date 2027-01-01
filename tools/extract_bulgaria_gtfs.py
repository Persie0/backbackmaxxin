import csv,zipfile,io,collections,json,datetime,itertools,unicodedata
from pathlib import Path
import argparse
parser=argparse.ArgumentParser(description="Reproduce the dated Bulgarian July–August 2027 railway GTFS research extraction.")
parser.add_argument("archive",type=Path,help="Dated community BDZ GTFS ZIP")
parser.add_argument("outdir",type=Path)
args=parser.parse_args()
D=args.outdir; D.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(args.archive); source='https://jbb.ghsq.de/gtfs/bg-bdz.gtfs.zip'; official='https://sipbg.gov.bg/bgnap/portal/bg/catalog/710c84db-9f73-46b2-9731-d0df793a6133'; attribution='BDZ national railway schedule; community GTFS; OpenStreetMap contributors'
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
 if x['trip_id'] in trips:sched[x['trip_id']].append((int(x['stop_sequence']),x['stop_id'],x['arrival_time'],x['departure_time'],x.get('pickup_type','0'),x.get('drop_off_type','0')))
def minutes(t):
 a,b,c=map(int,t.split(':'));return 60*a+b+c/60
names=['Централна гара София', 'Централна гара Пловдив', 'Варна', 'Централна гара Бургас', 'Велико Търново', 'Централна гара Русе', 'Видин', 'Банско', 'Септември', 'Добринище', 'Велинград', 'Габрово', 'Карлово', 'Копривщица', 'Казанлък', 'Стара Загора', 'Дряново', 'Трявна', 'Шумен', 'Плевен', 'Лом', 'Орешец', 'Благоевград', 'Дупница', 'Сандански', 'Петрич', 'Кюстендил', 'Мездра', 'Враца', 'Лакатник', 'Своге', 'Ловеч', 'Троян', 'Сливен', 'Ямбол', 'Хасково', 'Кърджали', 'Момчилград', 'Димитровград', 'Харманли', 'Свиленград', 'Пазарджик', 'Хисар', 'Асеновград', 'Горна Оряховица', 'Силистра', 'Добрич', 'Каспичан', 'Разград', 'Търговище', 'Побит камък', 'Клисура', 'Сопот', 'Белово', 'Якоруда', 'Разлог', 'Аврамово', 'Баня', 'Белица', 'Цветино', 'Доспат', 'Симитли', 'Кресна', 'Струмяни', 'Макоцево', 'Ихтиман', 'Костенец', 'Kostenec', 'Пирдоп', 'Златица', 'Банкя', 'Перник', 'Бачо Киро', 'Трапезица', 'Бяла', 'Бяла Слатина', 'Левски', 'Павликени', 'Червен бряг', 'Роман', 'Ребърково', 'Елисейна', 'Кунино', 'Монтана', 'Брусарци', 'Берковица', 'Бойчиновци', 'Мездра юг', 'Синдел', 'Девня', 'Провадия', 'Белослав', 'Дъскотна', 'Трънак', 'Айтос', 'Карнобат', 'Братя Даскалови', 'Дългопол', 'Крумово', 'Маноле', 'Филипово', 'Долна Митрополия', 'Криводол', 'Лесичово', 'Калотина', 'Драгоман', 'Сливница', 'Божурище', 'București Nord', 'Giurgiu Nord', 'Golenți', 'Videle', 'Kapıkule']
normalize=lambda v:''.join(c for c in unicodedata.normalize('NFD',v.lower()) if not unicodedata.combining(c))
selected={k for k,x in stop.items() if normalize(x['stop_name']).rstrip(' .') in {normalize(n).rstrip(' .') for n in names}}
pairs={};major={}
def add(store,A,B,mask,r):
 _,a,arr,dep,pick,drop=A;_,b,barr,bdep,bpick,bdrop=B
 if a==b or pick=='1' or bdrop=='1':return
 try:dur=round(minutes(barr)-minutes(dep))
 except:return
 if dur<=0 or dur>1000:return
 key=(a,b);x=store.setdefault(key,{'mask':0,'dur':dur,'sample':[dep,barr],'types':set(),'agencies':set(),'ntrips':0,'sampleRoute':'https://razpisanie.bdz.bg/en'})
 if dur<x['dur']:x['dur']=dur;x['sample']=[dep,barr];x['sampleRoute']='https://razpisanie.bdz.bg/en'
 x['mask']|=mask;x['types'].add(r['route_type']);x['agencies'].add(agencies.get(r['agency_id'],r['agency_id']));x['ntrips']+=1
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
  out.append(dict(fromStationId=a,toStationId=b,**{'from':sa['stop_name'],'to':sb['stop_name']},fromLat=float(sa['stop_lat']),fromLon=float(sa['stop_lon']),toLat=float(sb['stop_lat']),toLon=float(sb['stop_lon']),operator=', '.join(sorted(x['agencies'])),mode='train',priceEuro=None,priceBasis='summer 2027 timetable only; adult fare unverified',direct=True,durationMinutes=x['dur'],departureExample=x['sample'][0],arrivalExample=x['sample'][1],serviceDates=ds,serviceDateStart=ds[0],serviceDateEnd=ds[-1],serviceDatesCount=len(ds),railCategories=sorted(x['types']),source=source,timetableSource=x['sampleRoute'],sourceAttribution=attribution,notes='Community GTFS; check official BDZ for any summer service changes. Actual shortest example service; departure not guaranteed for every listed date. Verify before booking; current works may affect summer timetable.'))
 return out
allp=convert(pairs);majorp=convert(major)
coords=[dict(name=stop[k]['stop_name'],stationId=k,lat=float(stop[k]['stop_lat']),lon=float(stop[k]['stop_lon']),source=source,sourceAttribution=attribution,kind='station',country='BG' if k.startswith('52') else 'crossborder') for k in sorted({k for p in pairs for k in p}) if stop[k]['stop_lat'] and stop[k]['stop_lon']]
for name,rows in [('network',allp),('direct-major',majorp)]: (D/(name+'.json')).write_text(json.dumps({'country':'BG','checked':'2027-01-01','links':rows,'notes':['Community GTFS, service range 2026-10-29 to 2027-12-11, actual rail route types 102/106. No exact adult fare. Bulgarian national access point source '+official]},ensure_ascii=False))
(D/'station-coordinates.json').write_text(json.dumps({'country':'BG','checked':'2027-01-01','cities':coords,'links':[]},ensure_ascii=False))
print('trips',len(trips),'network',len(allp),'major',len(majorp),'stations',len(coords),'selected',len(selected));print('missing selection',set(names)-{stop[k]['stop_name'] for k in selected})
