import csv,zipfile,io,collections,json,datetime,itertools,time,re
from pathlib import Path
import argparse
import pandas as pd
parser=argparse.ArgumentParser(description="Reproduce the dated Swiss July–August 2027 GTFS research extraction (requires pandas and the source archive).")
parser.add_argument("archive",type=Path,help="Official December 19, 2026 GTFS ZIP; obtain from the linked source")
parser.add_argument("outdir",type=Path)
args=parser.parse_args()
D=args.outdir; D.mkdir(parents=True,exist_ok=True)
z=zipfile.ZipFile(args.archive); source='https://data.opentransportdata.swiss/en/dataset/timetable-2027-gtfs2020/resource/2804b0d3-76d4-4533-bee9-5d8259c5cafd'; attribution='Open Data Mobilität Schweiz (SKI/SBB), timetable 2027, 2026-12-19 release'; terms='https://opentransportdata.swiss/en/terms-of-use/'
rd=lambda f:csv.DictReader(io.TextIOWrapper(z.open(f),encoding='utf-8-sig'))
all_days=[int((datetime.date(2027,7,1)+datetime.timedelta(days=i)).strftime('%Y%m%d')) for i in range(62)]; dayidx={v:i for i,v in enumerate(all_days)};services={}
weekkeys=[(datetime.date(2027,7,1)+datetime.timedelta(days=i)).strftime('%A').lower() for i in range(62)]
for x in rd('calendar.txt'):
 st,en=int(x['start_date']),int(x['end_date']);mask=sum(1<<i for i,d in enumerate(all_days) if st<=d<=en and x[weekkeys[i]]=='1');services[x['service_id']]=mask
for chunk in pd.read_csv(z.open('calendar_dates.txt'),encoding='utf-8-sig',dtype={'service_id':str,'date':int,'exception_type':int},chunksize=1000000):
 c=chunk[chunk.date.between(all_days[0],all_days[-1])]
 for sid,d,exc in c.itertuples(index=False,name=None):
  i=dayidx.get(d)
  if i is not None:
   bit=1<<i;services[sid]=services.get(sid,0)|bit if exc==1 else services.get(sid,0)&~bit
route={x['route_id']:x for x in rd('routes.txt') if x['route_type'] in {'100','101','102','103','105','106','107','109','116','1000'}}; agencies={x['agency_id']:x['agency_name'] for x in rd('agency.txt')}
trips={}
for chunk in pd.read_csv(z.open('trips.txt'),encoding='utf-8-sig',usecols=['route_id','service_id','trip_id'],dtype=str,chunksize=500000):
 c=chunk[chunk.route_id.isin(route)]
 for rid,sid,tid in c[['route_id','service_id','trip_id']].itertuples(index=False,name=None):
  if services.get(sid,0):trips[tid]=(rid,services[sid])
print('active rail/ferry trips',len(trips),flush=True)
stop={x['stop_id']:x for x in rd('stops.txt')};parents={k:x['parent_station'] or k for k,x in stop.items()};
# Some parent ids are nominal; preserve known original station object if parent missing.
parents={k:p if p in stop else k for k,p in parents.items()}
names=['Zürich HB','Zürich Flughafen','Zürich Oerlikon','Winterthur','Schaffhausen','Stein am Rhein','Kreuzlingen','Konstanz','Romanshorn','Rorschach','St. Gallen','Wil SG','Herisau','Appenzell','Wasserauen','Gais','Altstätten SG','Heiden','Arbon','Frauenfeld','Weinfelden','Bischofszell Stadt','Rapperswil SG','Pfäffikon SZ','Uznach','Ziegelbrücke','Glarus','Linthal','Sargans','Buchs SG','Bad Ragaz','Chur','Landquart','Maienfeld','Klosters Platz','Davos Platz','Davos Dorf','Filisur','Thusis','Tiefencastel','Bergün/Bravuogn','Preda','Samedan','St. Moritz','Pontresina','Poschiavo','Tirano','Alp Grüm','Ospizio Bernina','Scuol-Tarasp','Zernez','Sus-ch','Sagliains','Ilanz','Trun','Disentis/Mustér','Andermatt','Sedrun','Oberalppass','Realp','Furka','Brig','Visp','Zermatt','Täsch','Stalden-Saas','Gornergrat','Fiesch','Betten Talstation','Mörel','Naters','Oberwald','Ulrichen','Münster VS','Sion','Sierre/Siders','Leuk','Martigny','Sembrancher','Le Châble VS','Orsières','Vernayaz','Salvan','Les Marécottes','Finhaut','Le Châtelard VS','Chamonix-Mont-Blanc','Montreux','Vevey','Villeneuve VD','Aigle','Bex','St-Maurice','Leysin-Feydey','Les Diablerets','Les Planches (Aigle)','Gryon','Villars-sur-Ollon','Champéry','Monthey','Lausanne','Morges','Nyon','Genève','Genève-Aéroport','Genève-Eaux-Vives','Coppet','Allaman','Rolle','Yverdon-les-Bains','Payerne','Estavayer-le-Lac','Murten/Morat','Fribourg/Freiburg','Romont FR','Bulle','Gruyères','Broc-Chocolaterie','Châtel-St-Denis','Palézieux','Oron','Neuchâtel','La Chaux-de-Fonds','Le Locle','Les Brenets','Travers','Couvet','Fleurier','Buttes','Sainte-Croix','Vallorbe','Le Pont','Le Brassus','Biel/Bienne','Solothurn','Grenchen Süd','Grenchen Nord','Moutier','Delémont','Porrentruy','St-Ursanne','Saignelégier','Tavannes','Tramelan','St-Imier','La Neuveville','Ligerz','Twann','Bern','Thun','Spiez','Interlaken Ost','Interlaken West','Brienz','Meiringen','Grindelwald','Grindelwald Terminal','Lauterbrunnen','Wengen','Kleine Scheidegg','Eigergletscher','Jungfraujoch','Mürren BLM','Wilderswil','Schynige Platte','Kandersteg','Frutigen','Adelboden','Reichenbach im Kandertal','Gstaad','Saanen','Zweisimmen','Lenk im Simmental','Boltigen','Erlenbach im Simmental','Oberwil im Simmental','Wimmis','Därstetten','Heimberg','Steffisburg','Burgdorf','Langnau i.E.','Konolfingen','Münsingen','Münchenbuchsee','Aarberg','Lyss','Kerzers','Laupen BE','Schwarzenburg','Schüpfen','Langenthal','Herzogenbuchsee','Huttwil','Willisau','Wolhusen','Entlebuch','Schüpfheim','Luzern','Luzern Verkehrshaus','Küssnacht am Rigi','Arth-Goldau','Rigi Kulm','Rigi Kaltbad-First','Vitznau','Weggis','Brunnen','Schwyz','Seewen SZ','Flüelen','Altdorf UR','Erstfeld','Göschenen','Wassen','Airolo','Faido','Biasca','Bellinzona','Giubiasco','Cadenazzo','Tenero','Locarno','Ponte Brolla','Intragna','Camedo','Domodossola','Magadino-Vira','Lugano','Lugano-Paradiso','Melide','Morcote','Maroggia-Melano','Capolago-Riva S. Vitale','Mendrisio','Chiasso','Stabio','Ponte Tresa','Agno','Caslano','Monte Generoso Vetta','Rotkreuz','Zug','Cham','Baar','Sihlbrugg','Einsiedeln','Wädenswil','Horgen','Thalwil','Richterswil','Biberbrugg','Bennau','Sattel','Rothenthurm','Alpnachstad','Pilatus Kulm','Sarnen','Sachseln','Giswil','Lungern','Brünig-Hasliberg','Stans','Stansstad','Dallenwil','Wolfenschiessen','Engelberg','Sursee','Sempach-Neuenkirch','Aarau','Olten','Zofingen','Lenzburg','Brugg AG','Baden','Wettingen','Dietikon','Schlieren','Bremgarten AG','Wohlen AG','Muri AG','Reinach AG','Beinwil am See','Menziken','Suhr','Laufenburg','Frick','Rheinfelden','Stein-Säckingen','Koblenz','Bad Zurzach','Kaiserstuhl AG','Bülach','Eglisau','Neuhausen','Dachsen','Andelfingen','Henggart','Bassersdorf','Kloten','Effretikon','Uster','Wetzikon ZH','Pfäffikon ZH','Bauma','Hinwil','Turbenthal','Tösstal','Wald ZH','Fischenthal','Bäretswil','Basel SBB','Basel Bad Bf','Basel St. Johann','Liestal','Sissach','Gelterkinden','Laufen','Dornach-Arlesheim','Aesch BL','Pratteln','Muttenz','Laufenburg (Baden)','Waldshut','Singen (Hohentwiel)','Freiburg (Breisgau) Hbf','Friedrichshafen Hafen','Bregenz','Feldkirch','Annemasse','Évian-les-Bains','Evian-les-Bains','Thonon-les-Bains','Como S. Giovanni','Milano Centrale']
selected={parents[k] for k,x in stop.items() if x['stop_name'] in set(names)}
print('selected stations',len(selected),flush=True)
pairs={};major={};ferry={};ferry_direct={}
def minutes(t):
 a,b,c=map(int,t.split(':'));return 60*a+b+c/60

def add(store,A,B,mask,r,tid):
 _,a,arr,dep,pick,drop=A;_,b,barr,bdep,bpick,bdrop=B
 if a==b or pick==1 or bdrop==1:return
 try:dur=round(minutes(barr)-minutes(dep))
 except:return
 if dur<=0 or dur>1000:return
 key=(a,b);x=store.setdefault(key,{'mask':0,'dur':dur,'sample':[dep,barr],'types':set(),'agencies':set(),'ntrips':0,'sampleTrip':tid})
 if dur<x['dur']:x['dur']=dur;x['sample']=[dep,barr];x['sampleTrip']=tid
 x['mask']|=mask;x['types'].add(r['route_desc']);x['agencies'].add(agencies.get(r['agency_id'],r['agency_id']));x['ntrips']+=1

def done(tid,rows):
 if not rows:return
 rows.sort();rr,mask=trips[tid];r=route[rr];isboat=r['route_type']=='1000';store=ferry if isboat else pairs; direct=ferry_direct if isboat else major
 # Collapse duplicated consecutive platform entries to station parent only if necessary.
 for a,b in zip(rows,rows[1:]):add(store,a,b,mask,r,tid)
 subset=rows if isboat else [p for p in rows if p[1] in selected]
 for a,b in itertools.combinations(subset,2):add(direct,a,b,mask,r,tid)

current=None;rows=[];n=0;processed=0
for chunk in pd.read_csv(z.open('stop_times.txt'),encoding='utf-8-sig',dtype={'trip_id':str,'arrival_time':str,'departure_time':str,'stop_id':str,'stop_sequence':int,'pickup_type':int,'drop_off_type':int},chunksize=750000):
 c=chunk[chunk.trip_id.isin(trips)]
 for tid,arr,dep,sid,seq,pick,drop in c.itertuples(index=False,name=None):
  if tid!=current:
   if rows:done(current,rows);processed+=1
   current=tid;rows=[]
  if sid in parents:rows.append((seq,parents[sid],arr,dep,pick,drop))
 n+=len(chunk)
 if n%3000000==0:print('parsed',n,'rows',processed,'trips',len(pairs),len(ferry),flush=True)
if rows:done(current,rows)
print('processed trips',processed,flush=True)

def convert(data,mode):
 out=[]
 for (a,b),x in sorted(data.items()):
  ds=[str(d) for i,d in enumerate(all_days) if x['mask']&(1<<i)];sa,sb=stop[a],stop[b]
  if not ds or not all([sa['stop_lat'],sa['stop_lon'],sb['stop_lat'],sb['stop_lon']]):continue
  out.append(dict(fromStationId=a,toStationId=b,**{'from':sa['stop_name'],'to':sb['stop_name']},fromLat=float(sa['stop_lat']),fromLon=float(sa['stop_lon']),toLat=float(sb['stop_lat']),toLon=float(sb['stop_lon']),operator=', '.join(sorted(x['agencies'])),mode=mode,priceEuro=None,priceBasis='summer 2027 timetable only; adult fare unverified',direct=True,durationMinutes=x['dur'],departureExample=x['sample'][0],arrivalExample=x['sample'][1],serviceDates=ds,serviceDateStart=ds[0],serviceDateEnd=ds[-1],serviceDatesCount=len(ds),railCategories=sorted(x['types']),source=source,timetableSource='https://opentransportdata.swiss/en/cookbook/timetable-cookbook/gtfs/',sourceAttribution=attribution,notes='Official SKI/SBB GTFS static feed release dated 2026-12-19, published/modified 2026-12-21. Sample shortest journey, not guaranteed every date. Recheck operational changes and actual fare.'))
 return out
allp=convert(pairs,'train');majorp=convert(major,'train');boats=convert(ferry,'ferry');boats_direct=convert(ferry_direct,'ferry')
coords=[dict(name=stop[k]['stop_name'],stationId=k,lat=float(stop[k]['stop_lat']),lon=float(stop[k]['stop_lon']),source=source,sourceAttribution=attribution,kind='station_or_pier',country='CH' if stop[k].get('didok','').startswith('85') else 'crossborder') for k in sorted({k for p in list(pairs)+list(ferry) for k in p}) if stop[k]['stop_lat'] and stop[k]['stop_lon']]
for name,rows in [('network',allp),('direct-major',majorp),('ferry-adjacent',boats),('ferry-direct',boats_direct)]: (D/(name+'.json')).write_text(json.dumps({'country':'CH','checked':'2027-01-01','links':rows,'notes':['Official National GTFS full 2027 year Dec13 2026–Dec11 2027. Filtered exact service days and exceptions, rail 100/101/102/103/105/106/107/109/116 and water 1000 only; omitted rail extra type117 including car shuttles, buses, cableways, funicular, metro. Platform parent aggregated where available. No booking/fare evidence. Terms '+terms]},ensure_ascii=False))
(D/'station-coordinates.json').write_text(json.dumps({'country':'CH','checked':'2027-01-01','cities':coords,'links':[]},ensure_ascii=False))
print('rail adjacent',len(allp),'rail direct major',len(majorp),'ferry adjacent',len(boats),'ferry direct',len(boats_direct),'stations',len(coords),flush=True)
