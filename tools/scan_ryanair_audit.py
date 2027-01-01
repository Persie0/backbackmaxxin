#!/usr/bin/env python3
"""Read pending tasks from coverage-audit.json; save raw official calendar responses.
No credentials, purchases, or repo writes. Run from repo root; use limited batches and
stop on 403/429. Absence of a fare is not proof every airline lacks the connection.
The audit importer must independently validate and persist results before marking done.
"""
import argparse, concurrent.futures, json, pathlib, threading, time, urllib.error, urllib.request
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--kind',choices=['inventory','pairs'],required=True)
p.add_argument('--limit',type=int,default=32)
p.add_argument('--origin',action='append',default=[],help='Prioritize particular airport codes')
p.add_argument('--output',type=pathlib.Path,required=True)
args=p.parse_args()
if not 1<=args.limit<=80:p.error('limit must be 1..80')
ledger=json.loads(pathlib.Path('data/coverage-audit.json').read_text())
q=ledger['queue'];tasks=[]
if args.kind=='inventory':
    for x in q['ryanair_origin_inventory']:
        o=x['origin']
        for s in x['missing_window_starts']:
            e=s[:8]+f'{min(int(s[-2:])+2,31):02}'
            url=f'https://www.ryanair.com/api/farfnd/v4/oneWayFares?departureAirportIataCode={o}&outboundDepartureDateFrom={s}&outboundDepartureDateTo={e}&currency=EUR&language=en&limit=200'
            tasks.append(dict(origin=o,start=s,end=e,source=url))
else:
    for x in q['ryanair_pair_month']:
        o,d,m=x['origin'],x['destination'],x['month']
        url=f'https://www.ryanair.com/api/farfnd/v4/oneWayFares/{o}/{d}/cheapestPerDay?outboundMonthOfDate={m}-01&currency=EUR'
        tasks.append(dict(origin=o,destination=d,month=m,source=url))
tasks.sort(key=lambda t:(t['origin'] not in args.origin,t['origin'],t.get('destination',''),t.get('start',t.get('month',''))))
args.output.parent.mkdir(parents=True,exist_ok=True)
seen={json.loads(s)['source'] for s in args.output.read_text().splitlines() if s.strip()} if args.output.exists() else set()
tasks=[t for t in tasks if t['source'] not in seen][:args.limit]
stop=threading.Event();lock=threading.Lock()
def query(t):
    rec=dict(t)
    try:
        req=urllib.request.Request(t['source'],headers={'Accept':'application/json'})
        with urllib.request.urlopen(req,timeout=20) as res:rec['response']=json.load(res)
    except Exception as e:
        rec['error']=str(e)
        if isinstance(e,urllib.error.HTTPError) and e.code in (403,429):stop.set()
    with lock, args.output.open('a') as f:
        f.write(json.dumps(rec,ensure_ascii=False)+'\n')
        print(t['origin'],t.get('destination',t.get('start')),t.get('month',''),rec.get('error','OK'),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
    pending=set()
    for t in tasks:
        if stop.is_set():break
        while len(pending)>=2:_,pending=concurrent.futures.wait(pending,return_when=concurrent.futures.FIRST_COMPLETED)
        if stop.is_set():break
        pending.add(pool.submit(query,t));time.sleep(1.0)
    concurrent.futures.wait(pending)
