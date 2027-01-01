import pandas as pd,zipfile,datetime as dt,json,pathlib,yaml,math,collections
import argparse
parser=argparse.ArgumentParser(description="Reproduce the dated Luxembourg 1–2 July 2027 railway GTFS research extraction and source evidence (requires pandas and PyYAML).")
parser.add_argument("archive",type=pathlib.Path,help="Official Luxembourg GTFS Dec23 2026–Jul2 2027 ZIP")
parser.add_argument("outdir",type=pathlib.Path)
parser.add_argument("--toptravel",type=pathlib.Path,help="Optional TopTravelList countries/LU folder")
args=parser.parse_args()
P=args.outdir; P.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(args.archive)
source='https://data.public.lu/en/datasets/horaires-et-arrets-des-transport-publics-gtfs/'
feed='https://download.data.public.lu/resources/horaires-et-arrets-des-transport-publics-gtfs/20261224-060736/gtfs-20261223-20270702.zip'
fare='https://www.mobiliteit.lu/en/fares-and-practical-information/free-public-transport-and-fares/'
sheet='https://www.cfl.lu/en-gb/timetable/sheets'
cross='https://www.mobiliteit.lu/en/fares-and-practical-information/cross-border-tickets/'
r=pd.read_csv(z.open('routes.txt')); t=pd.read_csv(z.open('trips.txt'))
c=pd.read_csv(z.open('calendar.txt')); ex=pd.read_csv(z.open('calendar_dates.txt'))
s=pd.read_csv(z.open('stops.txt'),dtype=str).fillna('')
times=pd.read_csv(z.open('stop_times.txt'),dtype={'stop_id':str})
rail=r[(r.route_type==2)&(r.route_short_name!='TGV')].set_index('route_id').route_short_name.to_dict()
service={}
for row in c.to_dict('records'):
 days=set()
 for d in [dt.date(2027,7,1),dt.date(2027,7,2)]:
  i=int(d.strftime('%Y%m%d'))
  if row['start_date']<=i<=row['end_date'] and row[d.strftime('%A').lower()]: days.add(i)
 service[row['service_id']]=days
for row in ex.to_dict('records'):
 if row['date'] not in (20270701,20270702):continue
 days=service.setdefault(row['service_id'],set())
 if row['exception_type']==1:days.add(row['date'])
 else:days.discard(row['date'])
trips=t[t.route_id.isin(rail)&t.service_id.isin([k for k,v in service.items() if v])].set_index('trip_id').to_dict('index')
names={}
for v in s.to_dict('records'):
 id=v['stop_id']; raw=v['stop_name'];cc={'3':'BE','4':'FR','5':'DE'}.get(id[5],'LU')
 # Country encoded in first 6 digits: verify exact ID prefix
 cc={'000300':'BE','000400':'FR','000500':'DE'}.get(id[:6],'LU')
 if 'Frontière' in raw or 'frontière' in raw or raw=='Rodange-Gr.':continue
 city=raw.removesuffix(', Gare').removesuffix(', Gare SNCF')
 if raw=='Luxembourg, Gare Centrale': city='Luxembourg'
 elif raw=='Trier, Hauptbahnhof':city='Trier'
 elif raw.startswith('Trier,'):city=raw.replace(', ','-')
 elif raw.startswith('Konz,'):city=raw.replace(', ','-')
 names[id]=dict(city=city,lat=float(v['stop_lat']),lon=float(v['stop_lon']),country=cc,source=source,coordinate_type='official GTFS railway station coordinate',station_id=id,station=raw)
def mins(a):h,m,ss=map(int,a.split(':'));return h*60+m+ss/60
edges={};adj=set()
for tripid,g in times[times.trip_id.isin(trips)].groupby('trip_id'):
 rr=trips[tripid]; days=service[rr['service_id']]
 gr=[x for x in g.sort_values('stop_sequence').to_dict('records') if x['stop_id'] in names]
 gr=[x for x in gr if not(x['pickup_type']==1 and x['drop_off_type']==1)]
 for i,a in enumerate(gr):
  if a['pickup_type']==1:continue
  for j,b in enumerate(gr[i+1:],i+1):
   if b['drop_off_type']==1:continue
   n,m=names[a['stop_id']],names[b['stop_id']]
   if n['city']==m['city'] or (n['country']!='LU' and m['country']!='LU'):continue
   d=round(mins(b['arrival_time'])-mins(a['departure_time']))
   if not 0<d<240:continue
   key=(a['stop_id'],b['stop_id'])
   if j==i+1:adj.add(key)
   q=edges.setdefault(key,dict(durs=[],days=set(),services=set()))
   q['durs'].append(d);q['days'].update(days);q['services'].add(rail[rr['route_id']])
used={k for a in edges for k in a}
nodes=[names[k] for k in sorted(used)]
links=[]
free={'Athus','Audun-le-Tiche','Volmerange-les-Mines'}
for key,q in edges.items():
 a,b=map(names.get,key)
 zero=all(x['country']=='LU' or x['city'] in free for x in (a,b))
 # Never assume crossborder travel between foreign destinations free.
 note=f"Official 23 Dec 2026 GTFS snapshot; actual dated service on {', '.join(str(x) for x in sorted(q['days']))}, timetable ends 2 July; later July/August schedules not yet in feed. {'Adjacent' if key in adj else 'Direct same train'}; {','.join(sorted(q['services']))}."
 if zero:note+=' Second-class domestic travel or explicitly exempt border station; no ticket required under current free-travel law.'
 else:note+=' Cross-border ticket required; price depends on origin/destination; no checkout fare verified.'
 links.append(dict(**{'from':a['city'],'to':b['city']},mode='rail',operator='CFL',fromStation=a['station'],toStation=b['station'],priceEuro=0 if zero else None,local_currency='EUR',local_fare=0 if zero else None,source=fare if zero else source,timetableSource=feed,booking_url=cross if not zero else 'https://www.mobiliteit.lu/en/',priceBasis='Published free second-class travel policy' if zero else None,durationMinutes=[min(q['durs']),max(q['durs'])],direct=True,notes=note,exclude_itinerary=not zero))
# Include official public town/route evidence, price floor not exact summer.
for city,lat,lon,src in [('Metz',49.10953,6.17695,'https://www.openstreetmap.org/way/34110522'),('Paris',48.8771,2.35949,'https://www.openstreetmap.org/node/2506241285')]:
 nodes.append(dict(city=city,lat=lat,lon=lon,country='FR',source=src,coordinate_type='OSM railway station coordinate; © OpenStreetMap contributors'))
for city,price,dur,url,notes in [('Metz',10,42,'https://www.sncf-connect.com/fr-lu/train/trajet/luxembourg/metz','Carrier published lowest one-way Fluo fare on current date sample, not dated July/Aug. Direct TER/TGV exists; fastest observed 42 min may not be the same train as lowest fare.'),('Paris',39,134,'https://groupe.cfl.lu/de-de/news/detail/paris-magique-en-tgv','CFL promotional TGV fare from €39 per one-way adult second class; quota controlled, not dated July/Aug; direct service confirmed SNCF current timetable.')]:
 links.append(dict(**{'from':'Luxembourg','to':city},mode='rail',operator='CFL/SNCF',fromStation='Luxembourg, Gare Centrale',toStation='Paris Est' if city=='Paris' else 'Metz-Ville',priceEuro=price,source=url,timetableSource='https://www.sncf-connect.com/fr-lu/train/trajet/luxembourg/'+city.lower(),durationMinutes=dur,direct=True,notes=notes,priceBasis='Published one-way indication, not dated summer checkout'))
# Cross border public ferry. Coordinates OSM exact terminal points, separate rail station.
furl='https://www.oberbillig.de/seite/253451/f%C3%A4hre.html'
for city,lat,lon,cc,id in [('Wasserbillig Ferry',49.7135157,6.5039785,'LU',345118028),('Oberbillig Ferry',49.7125277,6.5041510,'DE',345118025)]:
 nodes.append(dict(city=city,lat=lat,lon=lon,country=cc,source=f'https://www.openstreetmap.org/node/{id}',coordinate_type='OSM ferry terminal, © OpenStreetMap contributors'))
links.append(dict(**{'from':'Wasserbillig Ferry','to':'Oberbillig Ferry'},mode='ferry',operator='Gemeinde Oberbillig / Mertert',priceEuro=1,source=furl,timetableSource='https://www.oberbillig.de/verzeichnis/visitenkarte/160557/elektro-solarfaehre-sankta-maria-ii',reciprocalPrice=True,reciprocalSchedule=True,direct=True,notes='€1 adult foot passenger for a single crossing, municipal tariff. Weather/maintenance may suspend service; current operator publishes day of week hours; summer 2027 dates not verified. Wasserbillig rail station is approximately 340m straight-line, not a measured walking route.',priceBasis='Official municipal single fare'))
# Sights and last mile
root=args.toptravel or P/'countries/LU'
def dist(lat,lon,n):return 111.2*math.hypot(lat-n['lat'],(lon-n['lon'])*math.cos(math.radians(lat)))
sights=[]
for f in sorted(list((root/'cities').glob('*.yaml'))+list((root/'sights').glob('*.yaml'))):
 q=yaml.safe_load(f.read_text());l=q.get('location') or {}
 if not all(k in l for k in ('latitude','longitude')):continue
 lat,lon=l['latitude'],l['longitude'];n=min([n for n in nodes if n['country']=='LU'],key=lambda n:dist(lat,lon,n))
 d=round(dist(lat,lon,n),2)
 sights.append(dict(name=q['name'],lat=lat,lon=lon,country='LU',source='https://github.com/Persie0/TopTravelList/blob/main/countries/LU/'+f.parent.name+'/'+f.name,nearest_station=n['city'],distance_km_straight_line=d,access='Separate walking/bus last mile; distance straight-line only, not a measured walking route.' if d>0.5 else 'Station nearby in straight line; local approach should still be checked.'))
e=dict(catalogSource=source,sightsSource='https://github.com/Persie0/TopTravelList/tree/main/countries/LU',nodes=nodes,links=links,scheduleCandidates=[],gaps=['Official GTFS file has service only to July 2 2027; July 1 and 2 actual train departures observed, later July/August timetable must be refreshed. Later 2027 CFL printed timetable index exists but exact service dates and engineering works require checking.', 'No intercity train terminal at Luxembourg airport; free tram/bus 16/29, never present as heavy rail.', 'Echternach, Vianden, Beaufort, Larochette, Esch-sur-Sûre, Remich, Schengen, Mondorf-les-Bains use local bus/tram links, not active railway stations.', 'Belgian international fares may change 1 February 2027; use actual itinerary quote, no general minimum presented as route price.','No ferry service on Upper Sûre marketed as scheduled point-to-point; guided solar boat excursion only.'],dayProducts=[dict(name='Luxembourg-Lorraine 1 jour',priceEuro=17.8,scope='Return to Metz from any Luxembourg rail station, second class regional trains; same-day return not per-leg fare',source='https://www.cfl.lu/en-gb/ticket/international/france/lorraine-1-jour-%282%29'),dict(name='CFL Trier Day Return Ticket',priceEuro=6.8,scope='advertised from €6.80, return to Trier; not a single fare',source='https://www.cfl.lu/de-de/ticket/international/allemagne/un-jour-a-treves-1')],excursions=[dict(name='LUX airport free tram and bus',priceEuro=0,mode='tram/bus',source='https://www.lux-airport.lu/parking-transport/bus/',notes='Direct terminal tram and free buses 16/29 to central station; no national-rail airport link.'),dict(name='Ettelbruck to Vianden, Esch-sur-Sûre and other northern towns',priceEuro=0,mode='bus',source='https://www.visitluxembourg.com/place/ettelbruck',notes='Free domestic public transport, actual route planner needed.'),dict(name='Echternach/Mullerthal Trail',priceEuro=0,mode='bus/walk',source='https://www.visitluxembourg.com/tour/stage-trail-mullerthal-trail-route-1',notes='Bus 110 to Echternach bus station, trails accessible locally. No active railway.'),dict(name='Upper Sûre solar boat tour',mode='tour',source='https://www.visitluxembourg.com/place/das-solarboot-in-lultzhausen',notes='Guided tour from Insenborn; not scheduled transport across lake.')],independent_sight_stops=sights,additionalSources=[feed,fare,cross,sheet,'https://www.mobiliteit.lu/en/fares-and-practical-information/visitors/','https://www.belgiantrain.be/en/products/crossborder/luxembourg',furl,'https://www.openstreetmap.org/copyright'],codes={'Luxembourg':'LUX'},network_stats=dict(actual_trips=len(trips),adjacent_pairs=len(adj),direct_pairs=len(edges),domestic_free=sum(x['priceEuro']==0 for x in links),source_date='2026-12-23',verified_dates=['2027-07-01','2027-07-02']))
(P/'evidence.json').write_text(json.dumps(e,ensure_ascii=False,separators=(',',':'))+'\n')
print(e['network_stats'],len(nodes),len(links),len(sights))
