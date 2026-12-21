// Original illustrated system-design sketchbook. Every relationship is explicit,
// with short labels and a separate caption explaining the underlying mechanism.
const sketchInk=['#2a6f97','#28765e','#ac622c','#6d57a0','#a63f40'];
const sketchFill=['#dcecf4','#e0efe5','#f8e9d6','#eee7f7','#f9e0de'];
function sketchNode(label,detail='',kind='server',tone=0){return {label,detail,kind,tone}}
const sn=sketchNode;
function sketchScene(columns,edges,note){return {columns,edges,note}}
function sketchChain(nodes,labels,note){return sketchScene(nodes.map(n=>[n]),labels.map((l,i)=>[i+'0',(i+1)+'0',l]),note)}
function sketchFan(src,middle,targets,first,note){return sketchScene([[src],[middle],targets],[['00','10',first],...targets.map((_,i)=>['10','2'+i,''])],note)}
function sketchJoin(sources,mid,target,label,note){return sketchScene([sources,[mid],[target]],[...sources.map((_,i)=>['0'+i,'10','']),['10','20',label]],note)}
// A compact original line-art icon library; every symbol is drawn, no remote images.
function sketchIcon(kind,x,y,color){
 const paths={
 client:'<rect x="1" y="2" width="30" height="21" rx="2"/><path d="M2 8h28 M12 23v5m8-5v5m-12 0h16"/><circle cx="5" cy="5" r=".8"/>',
 server:'<rect x="2" y="2" width="28" height="8" rx="1.5"/><rect x="2" y="12" width="28" height="8" rx="1.5"/><rect x="2" y="22" width="28" height="8" rx="1.5"/><path d="M8 6h2m4 0h12M8 16h2m4 0h12M8 26h2m4 0h12"/>',
 db:'<ellipse cx="16" cy="6" rx="13" ry="5"/><path d="M3 6v20c0 7 26 7 26 0V6M3 16c0 7 26 7 26 0"/>',
 cache:'<rect x="6" y="6" width="20" height="20" rx="2"/><rect x="11" y="11" width="10" height="10"/><path d="M10 1v5m6-5v5m6-5v5M10 26v5m6-5v5m6-5v5M1 10h5m-5 6h5m-5 6h5m20-12h5m-5 6h5m-5 6h5"/>',
 queue:'<rect x="1" y="8" width="10" height="16" rx="1"/><rect x="12" y="8" width="10" height="16" rx="1"/><rect x="23" y="8" width="8" height="16" rx="1"/><path d="M3 12l3 3 3-3m5 0 3 3 3-3m5 0 2 3 2-3"/>',
 router:'<path d="M16 2l14 8v12l-14 8-14-8V10zM8 16h16m-4-4 4 4-4 4M12 7l4 4 4-4M16 11V4"/>',
 lock:'<rect x="5" y="13" width="22" height="16" rx="3"/><path d="M10 13V8a6 6 0 0 1 12 0v5m-6 7v4"/><circle cx="16" cy="19" r="1.5"/>',
 clock:'<circle cx="16" cy="16" r="13"/><path d="M16 6v10l7 4"/>',
 chart:'<path d="M3 3v25h26M8 23v-7m7 7V9m7 14V5"/><path d="M6 23h4m3-14h4m3-4h4"/>',
 event:'<rect x="4" y="5" width="24" height="22" rx="2"/><path d="M4 7l12 10L28 7M5 25l9-10m13 10-9-10"/>',
 fail:'<circle cx="16" cy="16" r="13"/><path d="M10 10l12 12m0-12L10 22"/>',
 person:'<circle cx="16" cy="9" r="6"/><path d="M3 29v-4a13 13 0 0 1 26 0v4z"/>',
 check:'<circle cx="16" cy="16" r="13"/><path d="M8 16l5 5L24 10"/>'
 };
 return '<g transform="translate('+x+' '+y+')" fill="none" stroke="'+color+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[kind]||paths.server)+'</g>';
}
function sketchText(x,y,text,size=14,anchor='middle',color='#263c3b',weight=500){
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+esc(text)+'</text>';
}
function sketchWrap(value,max=22){
 const words=String(value).split(/\s+/),lines=[];let line='';
 for(const word of words){if(line&&line.length+word.length+1>max){lines.push(line);line=word}else line+=(line?' ':'')+word}
 if(line)lines.push(line);return lines;
}
function sketchLines(x,y,value,max=22,size=13,anchor='middle',color='#435955',weight=500){
 return sketchWrap(value,max).map((t,i)=>sketchText(x,y+i*(size+3),t,size,anchor,color,weight)).join('');
}
function sketchSVG(label,title,body,h=360){
 const defs=sketchInk.map((c,i)=>'<pattern id="sketch-hatch-'+i+'" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="7" height="7" fill="'+sketchFill[i]+'"/><path d="M0 0v7" stroke="'+c+'" stroke-width=".7" opacity=".2"/></pattern><marker id="sketch-tip-'+i+'" viewBox="0 0 12 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1l9 4-9 4" stroke="'+c+'" fill="none" stroke-width="1.4" stroke-linejoin="round"/></marker>').join('');
 return '<svg class="foundation-board system-sketch" viewBox="0 0 760 '+h+'" role="img" aria-label="'+esc(label)+'" xmlns="http://www.w3.org/2000/svg"><defs>'+defs+'</defs><rect x="0" y="0" width="760" height="'+h+'" fill="#faf7ed"/><path d="M22 50 Q286 47 738 50" stroke="#94a5a2" stroke-width="1.4" fill="none"/>'+sketchText(23,34,title,22,'start','#263c3b',650)+body+'</svg>';
}
function renderSketchScene(lesson,index,scene){
 const cols=scene.columns,positions={},w=190,h=74;
 cols.forEach((col,i)=>col.forEach((node,j)=>{
  const x=cols.length===2?[63,507][i]:[20,285,550][i];
  const y=col.length===1?154:col.length===2?95+119*j:67+88*j;
  positions[i+''+j]={x,y,node};
 }));
 let b='';
 for(const [a,z,label='',dashed=false] of scene.edges){
  const p=positions[a],q=positions[z];if(!p||!q)throw new Error('Unknown sketch edge '+a+' → '+z);
  const c=q.node.tone%5,vertical=p.x===q.x,right=q.x>p.x,down=q.y>p.y;
  const mutual=scene.edges.some(([from,to])=>from===z&&to===a),lane=mutual?(right?-12:12):0;
  const x1=vertical?p.x+w/2:p.x+(right?w:0),x2=vertical?q.x+w/2:q.x+(right?0:w);
  const y1=vertical?p.y+(down?h:0):p.y+h/2+lane,y2=vertical?q.y+(down?0:h):q.y+h/2+lane;
  const mx=(x1+x2)/2,my=(y1+y2)/2;
  const path=vertical?'M '+x1+' '+y1+' L '+x2+' '+y2:'M '+x1+' '+y1+' C '+mx+' '+y1+', '+mx+' '+y2+', '+x2+' '+y2;
  b+='<path d="'+path+'" stroke="'+sketchInk[c]+'" stroke-width="2" fill="none" '+(dashed?'stroke-dasharray="5 5" ':'')+'marker-end="url(#sketch-tip-'+c+')" stroke-linecap="round"/>';
  if(label){const lines=sketchWrap(label,cols.length===2?24:10);b+=lines.map((t,i)=>sketchText(mx+(vertical?9:0),my+(vertical?4:lane>0?16:-9)+(i-(lines.length-1))*13,t,11,vertical?'start':'middle',sketchInk[c],600)).join('')}
 }
 for(const {x,y,node:n} of Object.values(positions)){
  const c=n.tone%5;
  b+='<path d="M '+(x+6)+' '+(y+1)+' Q '+(x+w/2)+' '+(y-1)+' '+(x+w-6)+' '+(y+2)+' Q '+(x+w)+' '+(y+2)+' '+(x+w-1)+' '+(y+8)+' L '+(x+w-2)+' '+(y+h-7)+' Q '+(x+w-1)+' '+(y+h)+' '+(x+w-8)+' '+(y+h-1)+' L '+(x+7)+' '+(y+h-1)+' Q '+x+' '+(y+h)+' '+(x+1)+' '+(y+h-6)+' L '+(x+1)+' '+(y+8)+' Q '+x+' '+y+' '+(x+6)+' '+(y+1)+' Z" stroke="'+sketchInk[c]+'" stroke-width="1.7" fill="url(#sketch-hatch-'+c+')"/>';
  b+=sketchIcon(n.kind,x+11,y+21,sketchInk[c]);
  const titleLines=sketchWrap(n.label,19),detailLines=sketchWrap(n.detail,23);
  const y0=y+(detailLines.length?22:33)-(titleLines.length-1)*7;
  b+=titleLines.map((t,i)=>sketchText(x+51,y0+i*16,t,14,'start','#263c3b',650)).join('');
  b+=detailLines.map((t,i)=>sketchText(x+51,y0+titleLines.length*16+1+i*14,t,12,'start',sketchInk[c],500)).join('');
 }
 b+='<path d="M25 335h18" stroke="#28765e" stroke-width="3" stroke-linecap="round"/>'+sketchLines(52,340,scene.note,86,13,'start','#435955',600);
 return sketchSVG(lesson.title+' — '+lesson.frames[index].title+'. '+scene.note,lesson.frames[index].title,b,375);
}
const systemSketchScenes={
 pubsub:[
 sketchFan(sn('Checkout','order #42','client'),sn('Direct calls','three contracts','router',2),[sn('Email','direct endpoint','event'),sn('Inventory','direct endpoint','db',1),sn('Analytics','direct endpoint','chart',3)],'calls','Direct dependencies know each consumer.'),
 sketchChain([sn('Checkout','order #42','client'),sn('Orders topic','event #42','queue',1)],['publish'],'Publish one event without choosing its consumers.'),
 sketchFan(sn('Checkout','event #42','client'),sn('Orders topic','event #42','queue',2),[sn('Email','subscription 1','event'),sn('Inventory','subscription 2','db',1),sn('Analytics','subscription 3','chart',3)],'publish','Each independent subscription receives its own logical delivery.'),
 sketchFan(sn('Order event','event #42','event'),sn('Orders topic','delivery state','queue',2),[sn('Email','retry pending','fail',4),sn('Inventory','completed','check',1),sn('Analytics','completed','check',3)],'publish','Retry only the failed subscription; make business effects idempotent.')
 ],
 scaling:[
 sketchChain([sn('Clients','all traffic','client'),sn('App 1','one instance','server',2),sn('Database','shared records','db',1)],['requests','SQL'],'One instance has finite resources.'),
 sketchChain([sn('Clients','all traffic','client'),sn('Larger app','more CPU & RAM','server',2),sn('Database','same data','db',1)],['requests','SQL'],'Vertical scaling increases resources on one instance.'),
 sketchFan(sn('Clients','incoming traffic','client'),sn('Load balancer','health checks','router',2),[sn('App 1','healthy','server'),sn('App 2','healthy','server',1),sn('App 3','healthy','server',3)],'requests','Scale horizontally by routing requests to healthy replicas.'),
 sketchJoin([sn('App 1','','server'),sn('App 2','','server',1),sn('App 3','','server',3)],sn('Connection pool','shared capacity','router',2),sn('Database','bottleneck','db',4),'queries','Adding application replicas may move the bottleneck to the database.')
 ],
 caching:[
 sketchChain([sn('API','read key 42','client'),sn('Cache','key absent','cache',4),sn('Database','authoritative value','db',1)],['lookup','miss'],'On a miss, read the source of truth.'),
 sketchChain([sn('Database','value for 42','db',1),sn('Application','return value','server'),sn('Cache','42 + TTL','cache',2)],['read','store'],'Populate the cache after reading the database.'),
 sketchChain([sn('API','read key 42','client'),sn('Cache','key 42 hit','cache',1),sn('Response','cached value','check',1)],['lookup','return'],'A hit avoids a database read; freshness depends on invalidation and TTL.'),
 sketchChain([sn('Writer','new value','client'),sn('Database','commit change','db',1),sn('Cache','evict key 42','cache',2)],['write','invalidate'],'Invalidate after a successful write; next request reloads on miss.')
 ],
 queues:[
 sketchChain([sn('API','create job 17','client'),sn('Durable queue','job 17','queue',2)],['publish'],'The producer can hand off work rather than waiting for execution.'),
 sketchChain([sn('Queue','job 17','queue',2),sn('Worker','process job','server'),sn('Database','result','db',1)],['deliver','write'],'The worker consumes a delivery and records its result.'),
 sketchChain([sn('Worker','commit done','server'),sn('Broker','acknowledge 17','queue',1)],['ACK'],'Acknowledge after durable processing; delivery can then be removed.'),
 sketchChain([sn('Broker','job 17 redelivered','queue',2),sn('Worker','check job ID','server'),sn('Database','already processed','db',1)],['retry','lookup'],'A crash between commit and ack may cause duplicate delivery.')
 ],
 replication:[
 sketchChain([sn('Client','write v2','client'),sn('Primary','committed v2','db',1)],['write'],'The primary accepts the write.'),
 sketchChain([sn('Primary','v2 committed','db',1),sn('Log stream','async transfer','queue',2),sn('Replica','still v1','db',4)],['send','lag'],'Asynchronous replicas can temporarily lag behind.'),
 sketchChain([sn('Client','read after write','client'),sn('Read route','replica selected','router',2),sn('Replica','old v1','db',4)],['read','fetch'],'A replica read can return a stale value immediately after a write.'),
 sketchChain([sn('Client','needs fresh v2','client'),sn('Read route','choose primary','router'),sn('Primary','v2','db',1)],['read','fetch'],'Route to a sufficiently up-to-date node or use a session guarantee.')
 ],
 sharding:[
 sketchChain([sn('Order','customer ID 7','event'),sn('Shard router','hash or range','router',2),sn('Partition','ownership map','db',1)],['key','map'],'Choose a stable partition key to locate the owning shard.'),
 sketchFan(sn('Order','customer 7','event'),sn('Router','route key 7','router',2),[sn('Shard A','not selected','db',3),sn('Shard B','owner of key 7','db',1),sn('Shard C','not selected','db',3)],'lookup','Only the owning shard handles the targeted record.'),
 sketchFan(sn('Report','all customers','client'),sn('Coordinator','fan out','router',2),[sn('Shard A','partial result','db'),sn('Shard B','partial result','db',1),sn('Shard C','partial result','db',3)],'query','A cross-shard report queries multiple shards and combines partial results.'),
 sketchJoin([sn('Tenant X','many requests','client',4),sn('Tenant X','many writes','client',4)],sn('Router','same key','router',2),sn('Shard B','hot partition','db',4),'all traffic','Uneven key distribution can create a hot shard.')
 ],
 consistency:[
 sketchChain([sn('Node A','value 10','db',1),sn('Node B','value 10','db',1)],['sync'],'Both nodes agree when communication and replication succeed.'),
 sketchScene([[sn('Node A','value 10','db')],[sn('Node B','value 10','db',3)]],[['00','10','link down',true]],'A partition prevents communication even if both nodes remain operational.'),
 sketchChain([sn('Client','write request','client'),sn('Node A','no required quorum','db',4),sn('Response','reject or wait','fail',4)],['write','refuse'],'Consistency-first behavior can make some operations unavailable.'),
 sketchScene([[sn('Client 1','write 11','client'),sn('Client 2','write 12','client',3)],[sn('Node A','value 11','db'),sn('Node B','value 12','db',3)]],[['00','10','accept'],['01','11','accept']],'Accepting independent conflicting writes requires reconciliation.')
 ],
 reliability:[
 sketchChain([sn('Service A','request deadline','server'),sn('Service B','responds in time','server',1)],['call'],'A deadline bounds how long the caller waits.'),
 sketchChain([sn('Service A','deadline reached','clock',2),sn('Service B','still slow','server',4),sn('Caller','bounded error','fail',4)],['timeout','caller sees'],'Timeouts prevent one slow dependency from consuming resources indefinitely.'),
 sketchChain([sn('Caller','retry budget','client'),sn('Backoff','delay + jitter','clock',2),sn('Operation','idempotent','check',1)],['retry','same key'],'Retry transient failures within a budget; avoid duplicate business effects.'),
 sketchJoin([sn('Logs','events','event'),sn('Metrics','time series','chart',1),sn('Traces','request spans','router',3)],sn('Telemetry','correlate signals','server',2),sn('Engineer','diagnose failure','person'),'inspect','Observe latency, errors and saturation rather than guessing.')
 ],
 stateless:[
 sketchChain([sn('Alice','session request','person'),sn('Replica A','session in RAM','server',2),sn('Replica B','no Alice session','server',4)],['request','different target'],'Local session state couples requests to a particular replica.'),
 sketchJoin([sn('Replica A','request','server'),sn('Replica B','request','server',3)],sn('Session access','shared lookup','router',2),sn('Session store','Alice session','db',1),'read/write','Servicing requests on any replica requires shared state or a suitable client-side token.'),
 sketchFan(sn('Demand','traffic rises','chart'),sn('Autoscaler','add capacity','router',2),[sn('Replica A','existing','server'),sn('Replica B','existing','server',1),sn('Replica C','new','server',3)],'scale out','Autoscaling starts additional instances when a measured signal requires it.'),
 sketchFan(sn('Demand','traffic falls','chart'),sn('Autoscaler','drain first','router',2),[sn('Replica A','healthy','server',1),sn('Replica B','healthy','server',1),sn('Replica C','removed','fail',4)],'scale in','Drain in-flight work before terminating a replica.')
 ],
 quorum:[
 sketchFan(sn('Client','write entry E','client'),sn('Leader A','replicated log','db',2),[sn('Follower B','entry E','db',1),sn('Follower C','entry E','db',3)],'write','The leader replicates an entry to followers.'),
 sketchJoin([sn('Leader A','entry E','db',1),sn('Follower B','entry E ack','db',1)],sn('Majority','2 of 3','check',1),sn('Commit','protocol rules','lock',1),'commit','A majority acknowledgment is part of the protocol’s commit rules.'),
 sketchScene([[sn('Leader A','unavailable','fail',4)],[sn('Follower B','eligible','db',1),sn('Follower C','eligible','db',1)]],[['00','10','failure',true],['00','11','failure',true]],'B and C can form a majority and elect an eligible leader.'),
 sketchScene([[sn('Node A','alone: 1 vote','db',4)],[sn('Node B','partitioned','db',1),sn('Node C','partitioned','db',1)]],[['00','10','no link',true],['00','11','no link',true]],'The isolated minority cannot commit new entries.')
 ],
 'distributed-tx':[
 sketchFan(sn('Order','place order','client'),sn('Order service','coordinate work','server',2),[sn('Inventory','reserve stock','db',1),sn('Payment','charge customer','db',3)],'request','One business operation spans separate services and local transactions.'),
 sketchFan(sn('Order','transaction','client'),sn('Coordinator','prepare','router',2),[sn('Inventory','vote yes / no','db',1),sn('Payment','vote yes / no','db',3)],'begin','Participants prepare and vote; prepared resources may remain locked.'),
 sketchFan(sn('Decision log','commit or abort','db',1),sn('Coordinator','durable decision','router',2),[sn('Inventory','finalize','db'),sn('Payment','finalize','db',3)],'read','The coordinator records the outcome and participants finalize it.'),
 sketchChain([sn('Inventory','reserve succeeds','check',1),sn('Payment','charge fails','fail',4),sn('Inventory','release stock','db',2)],['next step','compensate'],'A saga uses business compensation, not a global rollback.')
 ],
 'logical-clocks':[
 sketchScene([[sn('Node A','10:00:02','clock')],[sn('Node B','09:59:58','clock',3)]],[],'Same instant; physical clocks can disagree.'),
 sketchChain([sn('Node A','send event x','event'),sn('Network','message x','router',2),sn('Node B','receive then y','event',1)],['send','receive'],'Sending precedes receiving; the receive precedes the dependent event.'),
 sketchChain([sn('Node A','counter 2','clock'),sn('Message','timestamp 2','event',2),sn('Node B','max(local,2)+1','clock',1)],['send','receive'],'Lamport counters preserve happened-before ordering.'),
 sketchScene([[sn('Node A','local event x','clock')],[sn('Node B','local event y','clock',3)]],[],'Without a causal path the events may be concurrent; scalar clock order is not proof of causality.')
 ],
 capacity:[
 sketchFan(sn('Product goal','what users need','person'),sn('Requirements','define workload','chart',2),[sn('Reads','fetch records','db'),sn('Writes','update records','db',1),sn('Search','retrieve results','server',3)],'clarify','Start with functional needs and workload assumptions.'),
 sketchChain([sn('Incoming rate','1,000 req/s','chart'),sn('Each request','2 KB payload','event',2),sn('Payload rate','≈2 MB/s','router',1)],['×','estimate'],'Decimal units; headers, responses and retries may add traffic.'),
 sketchChain([sn('Write rate','100 writes/s','chart'),sn('Payload × time','1 KB × 86,400 s','clock',2),sn('Storage','≈8.64 GB/day','db',1)],['×','estimate'],'Raw data estimate excludes indexes, compression and replication.'),
 sketchChain([sn('SLO','latency + peaks','chart'),sn('Load test','vary concurrency','server',2),sn('Capacity plan','measure bottleneck','chart',1)],['test','measure'],'Estimate first, then validate bottlenecks and headroom with measurement.')
 ],
 performance:[
 sketchChain([sn('Client','request starts','client'),sn('Service','120 ms elapsed','clock',2),sn('Client','response arrives','check',1)],['send','respond'],'Latency measures time for an individual operation.'),
 sketchChain([sn('Workload','many requests','client'),sn('Service','1 second window','server',2),sn('Completions','200 requests','chart',1)],['process','count'],'Throughput is completed work per unit time.'),
 sketchChain([sn('Payload','10 MB','event'),sn('Link','100 MB/s','router',2),sn('Time floor','0.1 s','clock',1)],['send','serialize'],'Ideal serialization time does not include propagation, queueing or processing.'),
 sketchChain([sn('Samples','100 durations','chart'),sn('Sort','ascending','server',2),sn('p95','95th sample','chart',1)],['order','nearest rank'],'Tail latency exposes slow requests that averages can hide.')
 ],
 'rate-limit':[
 sketchChain([sn('Client','burst of 8','client'),sn('Limiter','capacity 5','router',2),sn('Service','bounded traffic','server',1)],['requests','admit'],'Limit admission before overloading the service.'),
 null,null,null
 ],
 'hash-ring':[
 sketchChain([sn('Key hash','same key','event'),sn('Modulo N','change 3 → 4','router',2),sn('Servers','many keys move','server',4)],['hash','remap'],'Modulo placement can change many assignments when membership changes.'),
 null,null,null
 ],
 'monolith-services':[],
 cdn:[],
 gateway:[]
};
systemSketchScenes['monolith-services']=[
 sketchChain([sn('Browser','request','client'),sn('Modular monolith','API · orders · billing','server',2),sn('Database','shared records','db',1)],['HTTP','SQL'],'Module boundaries can exist within one deployment.'),
 sketchChain([sn('Client','order','client'),sn('Orders service','own deployment','server'),sn('Billing service','own deployment','server',3)],['HTTP','API/event'],'Separately deployed services add a network boundary and failure modes.'),
 sketchScene([[sn('Orders service','owns data','server'),sn('Orders database','order records','db')],[sn('Billing service','owns data','server',3),sn('Billing database','billing records','db',3)]],[['00','10','API/event'],['00','01','owns'],['10','11','owns']],'Data ownership is separate; cross-service operations require explicit coordination.'),
 sketchChain([sn('Small team','simple workload','person'),sn('Modular app','start simple','server',1),sn('Split only','measured need','router',2)],['start','evaluate'],'Independent scaling and ownership may justify the extra distributed complexity.')
];
systemSketchScenes.cdn=[
 sketchChain([sn('Distant client','fetch asset','client'),sn('Origin','asset server','server',2)],['long trip'],'Every uncached origin fetch may cross a long network path.'),
 sketchChain([sn('Client','fetch asset','client'),sn('Edge cache','miss','cache',4),sn('Origin','return asset','server',1)],['request','fetch'],'A cold edge fetches the response and stores it if cache policy allows.'),
 sketchChain([sn('Nearby client','fetch asset','client'),sn('Edge cache','hit: stored asset','cache',1),sn('Origin','not contacted','server',3)],['request',''],'On a cache hit the edge returns the copy, avoiding an origin fetch.'),
 sketchFan(sn('Origin','new object','server'),sn('Refresh policy','TTL or invalidate','router',2),[sn('Edge A','refresh','cache',1),sn('Edge B','refresh','cache',3)],'update','Versioned URLs or cache invalidation control when copies become fresh.')
];
systemSketchScenes.gateway=[
 sketchChain([sn('Client','HTTPS request','client'),sn('API gateway','public entry','router',2),sn('Service','API handler','server',1)],['HTTPS','forward'],'The gateway is the external entry point, not every service’s security boundary.'),
 sketchFan(sn('Client','API paths','client'),sn('Gateway','path rules','router',2),[sn('Orders','/orders','server'),sn('Search','/search','server',1),sn('Inference','/infer','server',3)],'request','Routes select the service responsible for a path or API.'),
 sketchFan(sn('Gateway','inference route','router'),sn('Load balancer','health-aware','router',2),[sn('Replica A','healthy','server',1),sn('Replica B','healthy','server',3)],'forward','The load balancer distributes requests among healthy replicas.'),
 sketchChain([sn('Gateway','validate identity','lock'),sn('Owner service','enforce access','lock',2),sn('Resource','authorized record','db',1)],['forward','check'],'Authorization must be enforced at the owning service.')
];
// Correctly depict selected paths, absence of links, and actual direction of failure.
systemSketchScenes.sharding[1]=sketchScene([[sn('Order','customer 7','event')],[sn('Router','lookup key 7','router',2)],[sn('Shard A','not selected','db',3),sn('Shard B','owner of key 7','db',1),sn('Shard C','not selected','db',3)]],[['00','10','lookup'],['10','21','route']],'Only the owning shard handles the targeted record.');
systemSketchScenes.reliability[1]=sketchScene([[sn('Caller','bounded error','fail',4)],[sn('Service A','deadline reached','clock',2)],[sn('Service B','still slow','server',4)]],[['10','00','error'],['10','20','timeout',true]],'A returns a bounded error independently of a slow dependency.');
systemSketchScenes.stateless[0]=sketchScene([[sn('Alice','session request','person')],[sn('Replica A','session in RAM','server',2),sn('Replica B','no Alice session','server',4)]],[['00','10','first'],['00','11','later']],'Local session state couples requests to a particular replica.');
systemSketchScenes.cdn[2]=sketchScene([[sn('Nearby client','fetch asset','client')],[sn('Edge cache','hit: stored asset','cache',1)],[sn('Origin','not contacted','server',3)]],[['00','10','request'],['10','00','asset']],'On a hit the edge returns the copy without an origin fetch.');
systemSketchScenes.pubsub[3].edges[1]=['10','20','retry',true];
systemSketchScenes.quorum[2]=sketchScene([[sn('Leader A','unavailable','fail',4)],[sn('Follower B','eligible vote','db',1),sn('Follower C','eligible vote','db',1)],[sn('New leader B','2 of 3 votes','check',1)]],[['10','20','self vote'],['11','20','vote']],'B and C can form a majority; B wins if protocol election conditions hold.');


function sketchRingArc(cx,cy,r,tokens,showLabels=true){
 const sorted=[...tokens].sort((a,b)=>a[1]-b[1]),shares={};
 const at=(v,radius=r)=>[cx+Math.cos(v/100*Math.PI*2-Math.PI/2)*radius,cy+Math.sin(v/100*Math.PI*2-Math.PI/2)*radius];
 let b='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#d8d5c9" stroke-width="13"/>';
 sorted.forEach(([id,end],i)=>{
  const start=sorted[(i+sorted.length-1)%sorted.length][1],span=(end-start+100)%100,color=sketchInk[id.charCodeAt(0)-65];shares[id]=(shares[id]||0)+span;
  const a=at(start),z=at(end),l=at(end,r+20);
  b+='<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 '+(span>50?1:0)+' 1 '+z.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="8" stroke-linecap="round"/><rect x="'+(z[0]-4.5)+'" y="'+(z[1]-4.5)+'" width="9" height="9" rx="2" fill="'+sketchFill[id.charCodeAt(0)-65]+'" stroke="'+color+'" stroke-width="1.5"/>';
  if(showLabels)b+=sketchText(l[0],l[1]+4,id+end,12,'middle',color,650);
 });
 return {b,shares,at};
}
function systemRingSketch(lesson,index){
 const original=[['A',10],['B',40],['C',75]],added=[...original,['D',60]],virtual=[['A',10],['A',43],['A',82],['B',20],['B',51],['B',92],['C',30],['C',62],['C',96],['D',4],['D',38],['D',73]];
 if(index===3){
  const left=sketchRingArc(185,166,81,added),right=sketchRingArc(575,166,81,virtual,false);
  let b=sketchText(185,75,'One token / physical node',16,'middle',sketchInk[2],650)+sketchText(575,75,'Several tokens / physical node',16,'middle',sketchInk[1],650)+left.b+right.b;
  b+=sketchText(185,172,'4 tokens',14)+sketchText(575,172,'12 tokens',14);
  for(const [cx,shares] of [[185,left.shares],[575,right.shares]])Object.entries(shares).sort().forEach(([id,p],i)=>{
   const c=sketchInk[id.charCodeAt(0)-65],y=273+i*22;
   b+=sketchText(cx-99,y+10,id,12,'end',c,650)+'<rect x="'+(cx-88)+'" y="'+y+'" width="176" height="12" rx="2" fill="#e7e3d9"/><rect x="'+(cx-88)+'" y="'+y+'" width="'+(p*1.76)+'" height="12" rx="2" fill="'+c+'" opacity=".82"/>'+sketchText(cx+96,y+10,p+'%',12,'start',c);
  });
  b+=sketchText(380,378,'Illustrative share of hash space, not measured request load',13,'middle','#435955',600);
  return sketchSVG('Virtual nodes comparison — four physical nodes, 4 versus 12 tokens, hash-space ownership bars',lesson.frames[index].title,b,397);
 }
 const tokens=index===1?original:added,ring=sketchRingArc(225,193,103,tokens),k=ring.at(52,103),inset=ring.at(52,80);
 let b=ring.b+'<path d="M '+inset.join(' ')+' L '+k.join(' ')+'" stroke="#263c3b" stroke-width="2" marker-end="url(#sketch-tip-0)"/>'+sketchText(225,180,'key 52',16)+sketchText(225,202,'owner: '+ringOwner(tokens,52),16,'middle',sketchInk[1],650);
 const notes=index===1?['Hash space: 0–99','Walk clockwise to first token.','52 → C75','90 wraps to A10.']:['Insert node D at 60','Only (40,60] moves to D.','52 → D60; 65 remains C75.','90 still wraps to A10.'];
 notes.forEach((v,i)=>b+=sketchText(420,116+i*39,v,i===0?17:15,'start',i===0?sketchInk[0]:'#435955',i===0?650:500));
 b+=sketchText(225,337,'Color = owner of preceding arc',13);
 return sketchSVG(lesson.title+' — '+lesson.frames[index].title+'. '+notes.join(' '),lesson.frames[index].title,b,360);
}
function systemBucketSketch(lesson,index){
 const available=index===1?5:index===2?0:2;
 let b=sketchIcon('client',86,105,sketchInk[0])+sketchText(102,159,index===1?'Requests arrive':index===2?'New request':'1 second passes',14);
 b+='<path d="M 155 120 H 246" stroke="'+sketchInk[0]+'" stroke-width="2" marker-end="url(#sketch-tip-0)"/><path d="M265 98 L290 260 Q380 283 470 260 L495 98" fill="#f8e9d6" stroke="'+sketchInk[2]+'" stroke-width="2.5" stroke-linecap="round"/>'+sketchText(380,83,'Bucket capacity: 5',17,'middle',sketchInk[2],650);
 for(let i=0;i<5;i++){const x=310+(i%3)*70,y=224-Math.floor(i/3)*64;b+='<circle cx="'+x+'" cy="'+y+'" r="19" fill="'+(i<available?sketchFill[1]:'#faf7ed')+'" stroke="'+(i<available?sketchInk[1]:'#c9bfae')+'" stroke-width="2" '+(i<available?'':'stroke-dasharray="3 3"')+'/>'+ (i<available?sketchText(x,y+4,'1',13,'middle',sketchInk[1],650):'')}
 b+='<path d="M500 120 H611" stroke="'+sketchInk[index===2?4:1]+'" stroke-width="2" marker-end="url(#sketch-tip-'+(index===2?4:1)+')"/>'+sketchIcon(index===2?'fail':'server',635,105,sketchInk[index===2?4:1])+sketchText(650,159,index===2?'Reject / wait':'Admit if token',14);
 b+=sketchText(380,315,available+' / 5 tokens available',17,'middle',sketchInk[1],650)+sketchText(380,342,index===1?'Consume one token per admitted request.':index===2?'No token remains; do not admit another request.':'After one second, two tokens return, capped at five.',13);
 return sketchSVG(lesson.title+' — '+lesson.frames[index].title+'. '+available+' tokens available',lesson.frames[index].title,b,365);
}
function systemPercentileSketch(lesson,index){
 let b=sketchText(380,86,'100 durations, sorted from fastest to slowest',16);
 for(let i=0;i<100;i++){const x=120+(i%20)*26,y=110+Math.floor(i/20)*30,c=i===94?sketchInk[2]:i>94?sketchInk[4]:sketchInk[0];b+='<rect x="'+x+'" y="'+y+'" width="20" height="20" rx="3" fill="'+(i===94?sketchFill[2]:i>94?sketchFill[4]:sketchFill[0])+'" stroke="'+c+'" stroke-width="'+(i===94?3:1)+'"/>'}
 const x=120+14*26+10,y=110+4*30+20;
 b+='<path d="M '+x+' '+(y+34)+' L '+x+' '+(y+3)+'" stroke="'+sketchInk[2]+'" stroke-width="2" marker-end="url(#sketch-tip-2)"/>'+sketchText(x,y+53,'95th sample = p95',15,'middle',sketchInk[2],650)+sketchText(380,342,'The last five samples are in the slowest 5% (nearest-rank example).',13);
 return sketchSVG(lesson.title+' — p95 is the 95th ordered sample of 100',lesson.frames[index].title,b,365);
}
function systemSketch(lesson,index){
 if(lesson.id==='bloom-filter')return systemBloomSketch(lesson,index);
 if(lesson.id==='kafka'&&index===0)return systemKafkaLogSketch(lesson,index);
 if(lesson.id==='hash-ring'&&index>0)return systemRingSketch(lesson,index);
 if(lesson.id==='rate-limit'&&index>0&&index<=3)return systemBucketSketch(lesson,index);
 if(lesson.id==='performance'&&index===3)return systemPercentileSketch(lesson,index);
 const scene=systemSketchScenes[lesson.id]?.[index];
 return scene?renderSketchScene(lesson,index,scene):'';
}

// Deeper steps stay inside the existing concept lesson rather than duplicating topics.
function extendSystemLesson(id,steps){
 const lesson=foundations.find(x=>x.id===id);
 for(const [title,flow,note,scene] of steps){lesson.frames.push({title,flow,note});systemSketchScenes[id].push(scene)}
}
extendSystemLesson('scaling',[
 ['Round-robin routing',['6 requests','cycle among healthy targets →','A, B, C, A, B, C'],'Round robin rotates through eligible targets; equal request counts do not imply equal work.',
 sketchFan(sn('Clients','requests 1–6','client'),sn('Round robin','A → B → C → A','router',2),[sn('App A','requests 1, 4','server'),sn('App B','requests 2, 5','server',1),sn('App C','requests 3, 6','server',3)],'route','For equal-weight healthy targets, six requests distribute two to each.')],
 ['Least-outstanding routing',['A has 8 active; B has 2; C has 5','route new request →','B'],'Least outstanding requests considers the number of in-progress requests; least connections counts open connections instead.',
 sketchScene([[sn('New request','variable work','client')],[sn('Load balancer','compare in-flight','router',2)],[sn('App A','8 active','server'),sn('App B','2 → 3 active','server',1),sn('App C','5 active','server',3)]],[['00','10','request'],['10','21','choose']],'Example: B has the fewest active requests, so the next request goes there.')],
 ['Transport vs application routing',['TCP flow','L4 or L7 decision →','connection or URL route'],'Layer 4 routing uses transport/network information; layer 7 proxies can inspect application protocol data, such as HTTP paths, when available.',
 sketchScene([[sn('TCP connection','IP + port','client'),sn('HTTP request','GET /search','client',3)],[sn('Layer 4','transport info','router'),sn('Layer 7','HTTP path rules','router',3)],[sn('TCP target','connection routed','server'),sn('Search service','path matched','server',3)]],[['00','10','flow'],['10','20','route'],['01','11','HTTP'],['11','21','route']],'L7 is useful for path routing; L4 may pass a connection through without HTTP parsing.')],
 ['Unhealthy target',['Load balancer','health check fails →','route to healthy servers'],'Health checks remove unhealthy targets from normal routing according to implementation policy, while recovery and draining need separate handling.',
 sketchScene([[sn('Clients','new requests','client')],[sn('Load balancer','health status','router',2)],[sn('App A','healthy','server',1),sn('App B','unhealthy','fail',4),sn('App C','healthy','server',1)]],[['00','10','request'],['10','20',''],['10','22','']],'B is not selected for new traffic; avoid assuming health checks prevent every failure.')]
]);
extendSystemLesson('caching',[
 ['Cache stampede',['Popular key expires','many readers miss →','database overload'],'Concurrent misses can overload the origin. Request coalescing, randomized expiry and controlled stale serving can reduce the spike.',
 sketchJoin([sn('Reader 1','cache miss','client'),sn('Reader 2','cache miss','client',3),sn('Reader 3','cache miss','client',2)],sn('Expired key','all miss together','cache',4),sn('Database','burst of queries','db',4),'fetch','Many readers may recompute the same value; coordinate a refresh when appropriate.')],
 ['Coalesce refresh',['Popular key expires','one owner refreshes →','waiting readers reuse result'],'Single-flight or request coalescing lets one loader fetch a key while concurrent callers wait for its result, subject to deadline and failure handling.',
 sketchJoin([sn('Reader 1','refresh owner','client',1),sn('Reader 2','wait for result','client'),sn('Reader 3','wait for result','client',3)],sn('Single-flight','one active fetch','lock',2),sn('Database','one query','db',1),'fetch','One loader fetches data for a key; other requests reuse its result when available.')]
]);
extendSystemLesson('queues',[
 ['Backpressure',['Arrival 120 jobs/s','worker capacity 100 jobs/s →','backlog grows 20/s'],'When sustained arrivals exceed processing capacity, backlog rises. Bound admission or scale processing; track queue age as well as depth.',
 sketchChain([sn('Producers','120 jobs / s','client'),sn('Queue','+20 jobs / s','queue',4),sn('Workers','100 jobs / s','server',1)],['enqueue','consume'],'At these steady rates, backlog grows by about 1,200 jobs in one minute.')],
 ['Dead-letter handling',['Job fails repeatedly','retry budget exhausted →','dead-letter queue'],'A dead-letter queue isolates permanently failing or exhausted jobs for investigation. Fix the underlying error and replay safely rather than blindly retrying.',
 sketchChain([sn('Worker','job 17 fails','fail',4),sn('Retry policy','3 attempts max','clock',2),sn('Dead-letter queue','inspect & replay','queue',3)],['fail','exhausted'],'Preserve job identity and failure context; idempotency still matters during replay.')]
]);
extendSystemLesson('replication',[
 ['Synchronous acknowledgment',['Client writes v3','wait for required acknowledgment →','commit response'],'Sync policies wait for specified replica acknowledgments before reporting success; durability depends on the precise acknowledgment (received, persisted or applied).',
 sketchScene([[sn('Client','write v3','client')],[sn('Primary','wait for ACK','db',2)],[sn('Replica','required ACK','db',1)]],[['00','10','write'],['10','20','send'],['20','10','ACK'],['10','00','success']],'Waiting for the selected replica acknowledgment increases write latency but can reduce loss risk.')],
 ['Multi-leader conflicts',['Leader A writes 11; Leader B writes 12','replicate later →','conflict policy'],'Multiple writable leaders may accept conflicting concurrent changes. Resolving them requires a deliberate rule or application-level merge; not every update is mergeable.',
 sketchJoin([sn('Leader A','write 11','db'),sn('Leader B','write 12','db',3)],sn('Replication','concurrent writes','queue',2),sn('Resolution','merge or reject','router',4),'conflict','Two regions may accept different values before hearing from each other.')]
]);
extendSystemLesson('consistency',[
 ['Eventual convergence',['Node A writes 11','replicate when link returns →','Both converge to 11'],'Eventual consistency means replicas converge if updates cease and delivery/reconciliation proceeds; it does not promise immediate visibility or a fixed deadline.',
 sketchChain([sn('Node A','value 11','db'),sn('Repaired link','replicate update','router',2),sn('Node B','value 11','db',1)],['send','apply'],'With no conflicting new writes, both replicas converge after propagation.')],
 ['PACELC: healthy network',['No partition','coordination vs local response →','consistency/latency trade-off'],'PACELC adds the normal-operation latency versus consistency trade-off to the partition-time availability versus consistency trade-off.',
 sketchScene([[sn('Read request','network healthy','client')],[sn('Local replica','respond locally','db',1),sn('Coordinated read','wait for guarantee','db',3)],[sn('Lower latency','may be stale','clock',1),sn('Stronger guarantee','extra coordination','lock',3)]],[['00','10','local'],['00','11','coordinate'],['10','20','reply'],['11','21','reply']],'Even without a partition, stronger guarantees may require extra coordination.')]
]);
extendSystemLesson('reliability',[
 ['Circuit breaker opens',['Repeated dependency failures','threshold reached →','fail fast'],'After a configured failure threshold a circuit breaker opens and temporarily rejects calls to a failing dependency rather than repeatedly exhausting resources.',
 sketchScene([[sn('Caller','new request','client')],[sn('Circuit breaker','OPEN: fail fast','lock',4)],[sn('Dependency','unavailable','fail',4)]],[['00','10','request']],'The dependency is not called while open; return a bounded error or permitted fallback.')],
 ['Half-open recovery',['Cooldown expires','allow limited probe →','close if healthy'],'A half-open circuit permits limited probes. Success can close the circuit; failure reopens it according to policy.',
 sketchChain([sn('Cooldown','elapsed','clock',2),sn('Circuit breaker','HALF-OPEN probe','lock',2),sn('Dependency','test recovery','server',1)],['probe','limited'],'Do not release all buffered traffic at once; test recovery with limited probes.')],
 ['Bulkhead isolation',['Slow inference service','separate resource pools →','search service still works'],'Bulkheads isolate resources such as worker pools so one overloaded dependency does not exhaust every path.',
 sketchScene([[sn('Requests','inference','client',4),sn('Requests','search','client',1)],[sn('Pool A','saturated','server',4),sn('Pool B','capacity remains','server',1)],[sn('Inference','slow','fail',4),sn('Search','serving traffic','check',1)]],[['00','10','queue'],['10','20','slow'],['01','11','queue'],['11','21','healthy']],'Separate bounded pools limit the blast radius of one slow dependency.')]
]);
// Explain added design decisions alongside their original concept descriptions.
const systemMoreReading={
 scaling:['Load-balancing routing algorithms','https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html'],
 reliability:['Circuit breaker and isolation patterns','https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker'],
 consistency:['Distributed consistency trade-offs','https://designingsystems.dev/'],
 replication:['Synchronous replication in PostgreSQL','https://www.postgresql.org/docs/current/warm-standby.html']
};
extendSystemLesson('scaling',[
 ['Weighted distribution',['A weight 2, B weight 1','weighted round robin →','A,A,B repeat'],'Weighting allocates more requests to a target with greater planned capacity. Actual load still depends on request costs and target health.',
 sketchScene([[sn('Client','6 requests','client')],[sn('Load balancer','weights A:2 B:1','router',2)],[sn('App A','4 requests','server',1),sn('App B','2 requests','server',3)]],[['00','10','requests'],['10','20','weight 2'],['10','21','weight 1']],'Two cycles of A, A, B yield 4 requests to A and 2 to B; not a guarantee of CPU balance.')]
]);
extendSystemLesson('rate-limit',[
 ['Sliding-window limit',['Limit 3 per 10 seconds','drop old timestamps →','decide admission'],'A sliding-window log counts timestamps within a rolling interval. Expire timestamps outside the window before deciding whether to accept a request.',
 sketchChain([sn('Request at t=12','limit 3 / 10s','client'),sn('Rolling log','t=3, 6, 10','clock',2),sn('Decision','reject: 3 active','fail',4)],['check','count'],'At t=12 the interval (2,12] contains 3 admissions; a fourth is rejected.')],
 ['Window advances',['Request at t=14','expire timestamp 3 →','accept; 6,10,14'],'The interval (4,14] excludes the event at t=3. Appending the new admission preserves the limit.',
 sketchChain([sn('Request at t=14','limit 3 / 10s','client'),sn('Rolling log','6, 10 remain','clock',2),sn('Decision','accept at 14','check',1)],['expire','append'],'Sliding logs use more memory than fixed counters; enforce atomic updates across concurrent callers.')]
]);
extendSystemLesson('caching',[
 ['LRU eviction',['Capacity 3: A,B,C','read A; insert D →','C,A,D; evict B'],'Least recently used eviction prioritizes recency of access. Eviction is a capacity policy, distinct from expiration for freshness.',
 sketchChain([sn('Cache','LRU A; B; MRU C','cache'),sn('Read A','LRU B; C; MRU A','cache',2),sn('Cache','LRU C; A; MRU D','cache',1)],['read A','insert D'],'A was refreshed by access; B is now the oldest and is removed.')],
 ['Write-through',['Application writes','write cache and backing store →','confirm after policy'],'Write-through coordinates the cache write with the backing store. It reduces stale-cache risk but adds write work and still needs failure handling.',
 sketchFan(sn('Writer','update key 42','client'),sn('Write-through','coordinate update','router',2),[sn('Cache','new value','cache',1),sn('Database','new value','db',1)],'write','Do not claim atomicity across two stores unless the implementation supplies it.')],
 ['Write-back',['Application writes','cache updated first →','flush later'],'Write-back delays writing dirty data to the backing store; it may improve latency but data loss is possible without sufficient durability and recovery.',
 sketchChain([sn('Writer','new value','client'),sn('Cache','dirty value','cache',2),sn('Database','flush later','db',3)],['write','async'],'The write may be acknowledged before the backing store has the latest value.')]
]);
extendSystemLesson('capacity',[
 ['Define interfaces and data',['Product requirements','choose API and data model →','endpoints and records'],'Design an API and storage model based on access patterns before selecting infrastructure. Example: read product by ID, write order by idempotency key.',
 sketchChain([sn('User actions','read product, order','person'),sn('API contract','GET /products/:id','router',2),sn('Data model','product + order','db',1)],['define','model'],'Start from what must be supported, then select data and interfaces.')],
 ['Walk through failure and trade-offs',['High-level design','trace failure and traffic →','measure trade-offs'],'Discuss bottlenecks, failure behavior and consistency requirements. Start simple and add components only when the measured workload or guarantees justify them.',
 sketchChain([sn('Client','peak demand','client'),sn('App + cache','cache miss path','server',2),sn('Database','source of truth','db',1)],['request','miss'],'Explain the normal path, overloaded path, recovery and why each component is necessary.')]
]);

function addSystemTopic(id,title,topic,summary,concept,example,pitfall,prompt,answer,question,choices,correct,why,source,steps){
 const x=extraFoundation(id,'system','System design',title,topic,summary,steps.map(([t,f,n])=>[t,f,n]),concept,example,pitfall,prompt,answer,question,choices,correct,why,source);
 foundations.push(x);systemSketchScenes[id]=steps.map(v=>v[3]);
}
addSystemTopic('kafka','Kafka event streaming',33,'Understand durable partition logs, consumer groups, offsets, replication and lag.',
 'Kafka stores records in ordered partitions within topics. Producers choose a partition (often by key), and consumers track offsets. A consumer group assigns partitions to members, while a separate group can independently read the same records. Replication and acknowledgments govern durability; ordering is per partition, not globally.',
 'Order events for one customer can share a key and partition. A billing group processes them independently from an analytics group. If a consumer falls behind, the difference between the end offset and its committed offset indicates lag.',
 'Kafka is not a conventional delete-on-ack queue. Retention is separate from consumption, offset commits can be replayed, and exactly-once business effects require compatible sinks or idempotent processing. More consumers than partitions leave some group members idle.',
 'Why does partitioning enable parallel consumption while preserving some ordering?', 'Each partition is an ordered log; different partitions can be processed in parallel. A key can guide related records to the same partition.',
 'Two consumers in one group share one partition at a time. What happens if a third consumer joins but there are only two partitions?',['All three read every record','One consumer may have no assigned partition','The topic automatically gains a partition'],1,'Partition assignment within a consumer group bounds useful parallelism.','https://kafka.apache.org/documentation/',[
 ['Partition log',['Producer','key-based partition →','append ordered records'],'Each partition has its own ordered sequence of offsets.',
 sketchFan(sn('Producer','order events','client'),sn('Topic: orders','key partitioner','router',2),[sn('Partition 0','offsets 0,1,2','queue'),sn('Partition 1','offsets 0,1','queue',1),sn('Partition 2','offsets 0,1,2,3','queue',3)],'send','Records are ordered within each partition; there is no single topic-wide order.')],
 ['Consumer group',['Three partitions','assign to group members →','each partition one member'],'Consumers in a group divide work. A consumer can own multiple partitions; separate groups maintain independent progress.',
 sketchScene([[sn('Partition 0','offset 0–2','queue'),sn('Partition 1','offset 0–1','queue',1),sn('Partition 2','offset 0–3','queue',3)],[sn('Consumer A','owns P0 + P1','server'),sn('Consumer B','owns P2','server',3)]],[['00','10',''],['01','10',''],['02','11','']],'When a group membership changes, partition assignment may be rebalanced.')],
 ['Offsets and lag',['P0 end offset 120','committed next offset 100 →','lag 20 records'],'Committed offsets record progress for a group, not deletion. Lag is a useful backlog indicator, but also track time and processing errors.',
 sketchChain([sn('Partition 0','end offset 120','queue'),sn('Consumer A','next committed 100','server',2),sn('Lag','120 − 100 = 20','chart',4)],['read','measure'],'With offsets as next-to-read positions, the example has 20 records of lag.')],
 ['Replicated partition',['Partition leader','replicate log →','in-sync replicas'],'With acks=all, the leader waits for the current in-sync replicas subject to configured minimum ISR; election depends on Kafka configuration and eligibility.',
 sketchFan(sn('Producer','acks=all','client'),sn('Partition leader','broker A','db',2),[sn('Follower B','in-sync replica','db',1),sn('Follower C','in-sync replica','db',3)],'append','If the leader fails, an eligible replica may become leader; preserve durability with suitable ISR policy.')],
 ['Rebalance',['Consumer A leaves','group reassigns P0 + P1 →','consumer B resumes committed offsets'],'A rebalance may pause or revoke work. Processing may repeat after interruption, so offset management and idempotency matter.',
 sketchChain([sn('Consumer A','leaves group','fail',4),sn('Group assignor','reassign partitions','router',2),sn('Consumer B','resume offsets','server',1)],['notify','assign'],'Resume at committed offsets; uncommitted records can be replayed.')]
 ]);
addSystemTopic('cdc','Change data capture and event sourcing',82,'Keep derived data in sync and distinguish a change log from domain events.',
 'CDC captures committed changes from a database log or another supported change source. A transactional outbox stores a business event in the same database transaction as the business update and publishes it asynchronously. Event sourcing differs: the event log is the authoritative record of domain state, reconstructed by replay.',
 'An order is saved but updating the search index fails. Instead, capture the database changes or an outbox event and let a consumer update the index. The index can be eventually consistent and rebuilt when the log or snapshot history permits.',
 'CDC records technical changes; event sourcing records domain facts. CDC does not eliminate consumer duplicates, ordering constraints, schema changes, or handling of deletes. A separate search write is not made atomic merely by adding retries.',
 'What makes a transactional outbox safer than independently writing a database and sending a message?', 'The change and its event record commit together in one local transaction. A relay can publish later; consumers handle repeats safely.',
 'Which is the source of truth in an event-sourced system?',['The domain event log','The search index','Every derived snapshot equally'],0,'State is derived by replaying the authoritative domain events.','https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html',[
 ['Dual-write failure',['App writes order','search update fails →','inconsistent index'],'Two independent writes are not atomic. The database may commit even if the derived-system write fails.',
 sketchFan(sn('Order API','order 42','client'),sn('Application','two writes','server',2),[sn('Database','order saved','db',1),sn('Search index','update failed','fail',4)],'submit','The database has order 42 but search cannot show it yet.')],
 ['Log-based CDC',['Database commits','change log →','consumer updates derived index'],'Capture committed database changes and replay from stored offsets; respect key, schema and delete semantics.',
 sketchChain([sn('Database','order 42 committed','db',1),sn('CDC connector','read change log','queue',2),sn('Search index','upsert order 42','db',3)],['log','apply'],'The index follows the committed source instead of an independent application write.')],
 ['Transactional outbox',['One database transaction','order row + outbox event commit →','relay publishes'],'The business row and event row are written atomically in the same database. A relay later sends the event.',
 sketchChain([sn('Order transaction','row + event','lock',1),sn('Outbox table','event ID 42','db',2),sn('Broker','relay publishes','queue',3)],['commit','publish'],'The relay can redeliver; the event ID supports safe consumer deduplication.')],
 ['Event sourcing',['OrderPlaced; OrderPaid','replay events →','current order status paid'],'Event sourcing stores domain facts as the primary record; projections and snapshots are derived.',
 sketchChain([sn('Event stream','Placed → Paid','queue',2),sn('Projection','replay by order','server'),sn('Read model','status: paid','db',1)],['replay','derive'],'A snapshot accelerates replay but does not replace the authoritative event history.')]
 ]);
addSystemTopic('stream-processing','Stream processing: time, windows and state',82,'Process out-of-order events and recover without double-counting.',
 'A stream processor consumes an ongoing sequence of events. Event time is when the event occurred; processing time is when an operator receives it. Windows group events by time, while watermarks estimate progress and define how late events are handled. Checkpoints persist consistent state and input positions.',
 'Count purchases per minute. A purchase created at 12:00:58 might reach the processor at 12:01:04. It belongs to the earlier event-time window; a watermark and late-data policy determine whether it is incorporated or produces a correction.',
 'Exactly-once managed state is not the same as every event being physically processed once. Recovery can replay events; end-to-end guarantees require replayable sources and transactional or idempotent sinks. Watermarks trade latency against completeness.',
 'Why should a sales report usually aggregate by event time rather than arrival time?', 'Because it should reflect when the sale occurred, not network delays or recovery replay.',
 'A late event belongs to which interval when grouping by event time?',['Its event timestamp window','Its arrival timestamp window always','A random open window'],0,'Event time defines window membership. Late policy controls what happens after a watermark.','https://nightlies.apache.org/flink/flink-docs-master/docs/learn-flink/streaming_analytics/',[
 ['Two clocks',['Event at 12:00:58','arrives at 12:01:04 →','event-time window 12:00'],'Event time and processing time may differ due to delayed delivery.',
 sketchChain([sn('Purchase','event 12:00:58','event'),sn('Network','6 sec delay','router',2),sn('Processor','arrives 12:01:04','clock',1)],['send','receive'],'The purchase belongs to [12:00,12:01), even though processing occurs after 12:01.')],
 ['Window and watermark',['Events in 12:00 minute','watermark advances past 12:01 →','emit window total'],'A watermark signals expected event-time progress. It can trigger a result, while allowed lateness determines handling of late events.',
 sketchChain([sn('Input stream','event timestamps','queue'),sn('1 min window','12:00–12:01','clock',2),sn('Aggregate','count 3','chart',1)],['group','watermark'],'Window results may be updated if the configured policy accepts later arrivals.')],
 ['Late data',['Event 12:00:58 arrives','window already emitted →','update or side output'],'A late record should follow an explicit policy: update the result, route it for correction, or discard it if appropriate.',
 sketchFan(sn('Late purchase','event 12:00:58','event'),sn('Window operator','late-data policy','router',2),[sn('Correction','update aggregate','chart',1),sn('Side output','inspect late data','queue',3)],'arrives','Choose one policy based on correctness requirements; the diagram shows possible alternatives.')],
 ['Checkpoint and replay',['State count 3; offset 8','checkpoint →','recover and replay later offsets'],'Consistent recovery restores operator state and source positions together. Uncommitted work can replay.',
 sketchChain([sn('Processor','count 3; next 8','server'),sn('Checkpoint','state + position','db',2),sn('Recovery','restore then replay','check',1)],['snapshot','restore'],'A transactional or idempotent sink is necessary for end-to-end exactly-once effects.')]
 ]);
addSystemTopic('batch','MapReduce and batch processing',82,'Understand partitioned batch jobs, shuffle and safe recomputation.',
 'Batch processing works on bounded input. Map tasks transform partitions independently; a shuffle routes emitted key-value pairs to reducers by key. Reduction combines values sharing a key. The shuffle can be network- and disk-intensive, and deterministic or idempotent task outputs enable retry.',
 'Count words in two file chunks: mapper A emits (cat,1),(dog,1); mapper B emits (cat,1). Shuffle groups cat values [1,1] and dog [1]; reducers emit cat:2 and dog:1.',
 'Do not assume all jobs can be reduced efficiently. Skewed keys produce hot reducers. Retrying side-effecting operations can corrupt results unless task commit semantics or idempotency are used.',
 'Why is shuffle needed in a distributed word count?', 'Values for the same key may originate on different workers; shuffle groups them at the appropriate reducer.',
 'Which stage moves related keys together?',['Input split','Shuffle','Final display'],1,'The shuffle partitions intermediate records by key for aggregation.','https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',[
 ['Split and map',['Two file chunks','map each →','key-value pairs'],'Parallel map tasks emit intermediate records from each chunk.',
 sketchFan(sn('Input files','cat dog | cat','event'),sn('Input splitter','2 partitions','router',2),[sn('Mapper A','cat:1, dog:1','server'),sn('Mapper B','cat:1','server',3)],'split','Each mapper processes its own input independently.')],
 ['Shuffle',['Map output','route by key →','cat [1,1], dog [1]'],'Shuffle groups the same key from different workers onto a reducer.',
 sketchScene([[sn('Mapper A','cat:1, dog:1','server'),sn('Mapper B','cat:1','server',3)],[sn('Reducer cat','values [1,1]','server',1),sn('Reducer dog','values [1]','server',2)]],[['00','10','cat'],['00','11','dog'],['01','10','cat']],'Keyed redistribution may involve expensive network transfer.')],
 ['Reduce',['Cat values 1,1; dog 1','sum per key →','cat 2; dog 1'],'Reducers compute per-key results and write outputs.',
 sketchJoin([sn('Reducer cat','1 + 1 = 2','server',1),sn('Reducer dog','sum = 1','server',2)],sn('Output writer','commit results','router'),sn('Output dataset','cat:2; dog:1','db',1),'write','Aggregate only values for the assigned key.')],
 ['Retry a failed task',['Mapper B fails','recompute same partition →','same output'],'A fault-tolerant batch engine can retry deterministic tasks and commit successful output once.',
 sketchChain([sn('Mapper B','failed','fail',4),sn('Scheduler','retry partition','router',2),sn('New mapper','cat:1','server',1)],['retry','run'],'External side effects must be idempotent or coordinated to avoid duplication.')]
 ]);
addSystemTopic('bloom-filter','Bloom filters for storage lookups',27,'Skip unnecessary lookups with probabilistic membership.',
 'A standard Bloom filter uses a bit array and several hash functions. Inserting a value sets its hashed positions. If any queried position is zero, the value is definitely absent from the represented set; all ones mean possibly present. False positives are possible, but a correctly maintained standard filter has no false negatives.',
 'Assume cat hashes to positions 1 and 4, dog to 2 and 6. Set those bits. A query hashing to 0 and 4 is definitely absent because bit 0 is zero. A new word hashing to 1 and 6 is possibly present and needs an actual lookup.',
 'A standard filter cannot safely delete arbitrary entries by clearing bits. False positives rise as more items are inserted; choose size and number of hash functions for expected cardinality. Never use the filter alone for exact authorization or existence checks.',
 'Why is a positive Bloom filter result not sufficient proof of membership?', 'Different inserted values may have set all the queried bits even if this value was not inserted.',
 'A query finds one required bit is zero. What does that mean?',['Definitely absent from the represented set','Definitely present','Possibly present'],0,'An inserted value would have set every required bit in a correctly maintained standard filter.','https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/',[
 ['Insert cat',['Hash cat','set bits 1 and 4 →','0 1 0 0 1 0 0 0'],'The same hash functions are used for insert and query.',
 sketchChain([sn('cat','new key','event'),sn('Hash functions','positions 1, 4','router',2),sn('Bit array','set 1 and 4','cache',1)],['hash','set'],'Two hash positions are set without storing the whole key.')],
 ['Insert dog',['Hash dog','set bits 2 and 6 →','0 1 1 0 1 0 1 0'],'Setting a bit that is already one leaves it one.',
 sketchChain([sn('dog','new key','event'),sn('Hash functions','positions 2, 6','router',2),sn('Bit array','1,2,4,6 set','cache',1)],['hash','set'],'Multiple keys share one bit array, which saves space.')],
 ['Definitely absent',['Query fox','hash positions 0 and 4 →','bit 0 is zero'],'A single zero proves absence under the filter’s assumptions.',
 sketchChain([sn('fox','query key','event'),sn('Bit tests','0 → 0; 4 → 1','cache',2),sn('Skip disk','definitely absent','check',1)],['hash','test'],'The negative result can avoid an unnecessary storage read.')],
 ['Possibly present',['Query owl','hash positions 1 and 6 →','both bits are one'],'Both bits can be set by different inserted keys; verify actual membership in storage.',
 sketchChain([sn('owl','query key','event'),sn('Bit tests','1 → 1; 6 → 1','cache',2),sn('Storage lookup','verify key','db',3)],['hash','check'],'A positive is only a candidate match; the backing lookup resolves false positives.')]
 ]);

// A study sequence, not the order of implementation. Durations are estimates
// for reading the annotated examples and answering the recall question.
const systemStudyOrder=[
 ['capacity','Beginner',20],['monolith-services','Beginner',14],['performance','Beginner',15],
 ['scaling','Intermediate',25],['stateless','Intermediate',15],['gateway','Intermediate',15],['cdn','Intermediate',12],
 ['caching','Intermediate',25],['rate-limit','Intermediate',20],['queues','Intermediate',20],['pubsub','Intermediate',15],
 ['reliability','Intermediate',25],['replication','Intermediate',20],['sharding','Intermediate',15],
 ['kafka','Intermediate',25],['cdc','Intermediate',20],['batch','Intermediate',15],
 ['hash-ring','Advanced',20],['bloom-filter','Advanced',15],['consistency','Advanced',20],['quorum','Advanced',20],
 ['logical-clocks','Advanced',15],['distributed-tx','Advanced',20],['stream-processing','Advanced',20]
];
function systemStudyMeta(id){const i=systemStudyOrder.findIndex(row=>row[0]===id);return i<0?null:{number:i+1,difficulty:systemStudyOrder[i][1],minutes:systemStudyOrder[i][2]}}
function systemOrderedLessons(items){return [...items].sort((a,b)=>(systemStudyMeta(a.id)?.number||999)-(systemStudyMeta(b.id)?.number||999))}

// Two short, specific reading cues for each of the original system diagrams.
// These expand on the drawing, not a parallel copy of its flow diagram.
const systemFrameNotes={
 capacity:[
 ['Ask which actions matter before drawing servers: browse, search, create an order.','A functional requirement describes behavior; a nonfunctional one constrains latency, availability or cost.'],
 ['Multiply 1,000 requests each second by 2 KB each: about 2,000 KB/s.','This is request payload only. Add response sizes, protocol overhead and peak rather than average rate.'],
 ['100 × 86,400 = 8.64 million writes per day. At 1 KB each that is 8.64 GB/day raw.','Thirty days is about 259.2 GB before compression, indexes, replicas and retention.'],
 ['Choose an objective such as p95 below 200 ms at 1,000 req/s. Ramp up controlled traffic.','Use measurements to justify capacity; a claimed target is not evidence that the system meets it.']
 ],
 'monolith-services':[
 ['API, orders and billing can be modules in one codebase and deploy together.','Keep clear module interfaces even when deployment is shared.'],
 ['An orders service calling billing now crosses a network; it may time out independently.','Version contracts, bound retries and monitor calls; separate deployment is not automatically better.'],
 ['Orders and billing own their own records; services request changes through contracts.','Avoid direct cross-service database writes that bypass ownership and invariants.'],
 ['Consider team size, change frequency, operational skill and measured bottlenecks.','A modular monolith is often a good starting point; decompose only with a clear benefit.']
 ],
 performance:[
 ['Latency is measured from the caller’s start to response: network, queue, compute and dependencies add to it.','Improving only CPU will not help a slow network or database path.'],
 ['200 completions in one second means 200 requests/s over that interval.','High throughput can coexist with high latency, especially with many concurrent requests.'],
 ['Divide decimal units: 10 MB / 100 MB/s = 0.1 s ideal transmission time.','That is only a serialization lower bound, not an end-to-end request time.'],
 ['Sort 100 durations. The 95th sample is p95 under nearest-rank convention.','Even rare slow calls matter for a page that waits for many downstream calls.']
 ],
 scaling:[
 ['All requests hit one app, which must also share the database’s CPU and I/O capacity.','A bottleneck is the first saturated resource, not necessarily the web process.'],
 ['Replacing a small app host with a larger one increases per-host resources.','It has a hardware ceiling and the single instance still has a failure risk.'],
 ['The balancer distributes incoming requests among healthy application replicas.','Keep per-user state outside a specific replica if any one should serve the next request.'],
 ['Three apps may issue three times the database queries if demand increases.','Inspect connection pool saturation, query plans, locks and disk I/O before scaling more.']
 ],
 stateless:[
 ['Alice’s next request might land on B, which never saw the session stored in A’s RAM.','Sticky routing can mitigate this, but it complicates balancing and recovery.'],
 ['A and B retrieve a session from shared durable state; the application can remain stateless.','The shared store becomes another dependency; plan sessions, expiry, revocation and capacity.'],
 ['An autoscaler adds replicas after a sustained demand signal such as queue length or CPU.','New replicas take time to start and warm up; scale before overload and avoid rapid oscillation.'],
 ['Stop sending new traffic to C, then allow in-flight requests to finish within a deadline.','Scaling in without draining can interrupt active requests and background jobs.']
 ],
 gateway:[
 ['The public entry point receives HTTPS and forwards according to an API contract.','A gateway may terminate TLS, but internal links must be secured as appropriate too.'],
 ['Requests to /orders, /search and /infer reach different responsible services.','Path matching selects a service; it differs from choosing a healthy replica of that service.'],
 ['The inference route goes to a balancer that picks an eligible replica.','The gateway and load-balancing roles can be combined in one product or deployed separately.'],
 ['The gateway validates credentials; the owner service enforces object-level access.','Authentication identifies a caller. Authorization decides access to a specific action and resource.']
 ],
 cdn:[
 ['A faraway client traverses the network to the origin for each requested asset.','Physics, network hops and origin congestion impose latency and bandwidth costs.'],
 ['The nearest edge lacks the asset and retrieves it from the origin.','Cache policy decides what can be stored, for how long, and which variants share a cache key.'],
 ['On a hit, the edge serves a stored copy without contacting origin.','Do not cache user-specific or private responses under a public shared key.'],
 ['After an origin update, use versioned URLs, expiration or controlled invalidation.','Invalidation can take time; choose a freshness objective and verify behavior.']
 ],
 caching:[
 ['The app looks up key 42, receives a miss, then fetches the authoritative value.','Not-found and transient database failure are different outcomes; do not cache them identically.'],
 ['The returned value is stored under key 42 with a time-to-live.','A TTL limits cache residency from insertion, but a refreshed old value can still be stale.'],
 ['A cache hit avoids the database request and often reduces response time.','Measure hit ratio and freshness; cache is an optimization rather than the source of truth.'],
 ['Commit the new database value, then invalidate or update the cached entry.','A concurrent reader can reinsert an older value; stronger freshness needs coordination.']
 ],
 'rate-limit':[
 ['The offered burst is 8; a limiter with five initially available tokens can admit at most five before refill.','A rate limiter protects shared capacity and may reject, delay or throttle excess work.'],
 ['The bucket has five token slots and every accepted request consumes one.','Bucket capacity controls burst size; refill rate controls sustained admitted rate.'],
 ['No tokens remain, so the next request cannot be immediately admitted.','Return a rate-limit response or queue only with a bounded wait; retries should back off.'],
 ['At two tokens per second, one second adds two tokens when the bucket was empty.','Refill cannot exceed capacity 5. A distributed implementation must coordinate updates atomically.']
 ],
 queues:[
 ['The API puts job 17 into a broker and can return acceptance before the worker completes.','Acceptance is not completion. An API can expose a job-status endpoint.'],
 ['A worker receives job 17 and persists the output; delivery can be repeated by the broker.','Workers should validate messages, bound concurrency and use stable job identities.'],
 ['After durable work, the worker acknowledges the delivery; the broker can remove it.','Acknowledging before commit risks losing the job if the worker crashes.'],
 ['A crash after writing the result but before ack causes a possible redelivery of job 17.','Use a unique operation key and atomic processed-marker/result update to prevent duplicate side effects.']
 ],
 pubsub:[
 ['Checkout calls email, inventory and analytics directly; each is a separate integration.','A slow or failed consumer can block checkout unless the caller handles it explicitly.'],
 ['Checkout publishes one OrderPlaced #42 event to an orders topic.','The publisher knows the event contract, not the subscribers or their processing code.'],
 ['Each independent subscription receives its own logical delivery; workers within one subscription may compete.','This is fan-out, not a queue in which one worker gets the only copy.'],
 ['Email delivery failed; inventory and analytics have already processed their copies.','Retry only the affected subscription and use operation IDs so repeated delivery is safe.']
 ],
 reliability:[
 ['The caller sets a deadline before contacting a dependency.','A timeout bounds waiting, not whether the remote operation actually completed.'],
 ['Service B responds too late, so A returns a bounded error to its caller.','When B may have applied a write, blindly retrying can repeat the business action.'],
 ['Use exponential backoff with jitter and a limited number of attempts or total time.','Retry transient errors, not every failure; make retryable writes idempotent.'],
 ['Logs provide events, metrics quantify behavior, and traces follow an individual request across services.','Use correlation identifiers and measure saturation, error rate and latency distribution.']
 ],
 replication:[
 ['The primary accepts v2 under the database’s configured commit policy.','Durability depends on local persistence and whether replica acknowledgment is required.'],
 ['The primary has v2 while an asynchronous replica has applied only v1.','Replication lag is a delay between source progress and replica receipt or application.'],
 ['A read immediately after your write can be routed to the lagging replica and return v1.','Read-your-writes is a session guarantee; choose a read policy that delivers it when needed.'],
 ['Route freshness-sensitive reads to a primary or an adequately caught-up replica.','Replicas improve read capacity or availability but are not a replacement for backups.']
 ],
 sharding:[
 ['Use customer ID as the partition key so the router can identify record ownership.','Choose a key that balances load and suits your common queries; repartitioning is costly.'],
 ['Only shard B owns key 7 in this example; A and C are not selected.','A targeted query can avoid scatter-gather across every shard.'],
 ['A report over all customers asks every shard for a partial answer and merges it.','Fan-out increases network work and tail latency; limit query concurrency and avoid unnecessary scans.'],
 ['The same huge tenant maps many requests to shard B, causing local overload.','A hash can spread distinct keys, but it cannot split a single hot key without another partition strategy.']
 ],
 'hash-ring':[
 ['Changing modulo 3 to modulo 4 changes the numeric result for many key hashes.','This can require broad cache or data remapping during server changes.'],
 ['Tokens at 10, 40 and 75 own the arcs ending at them. Key 52 walks clockwise to token 75.','If the search passes the final token, it wraps to the first. Colors show ownership, not traffic.'],
 ['Insert D at 60; key 52 is now in (40,60], so it moves from C to D.','Only the newly owned arc changes assignment; key 65 and wrapped key 90 stay where they were.'],
 ['Four physical nodes have 4 tokens on the left and 12 on the right; each colored arc ends at its owner.','The bars calculate theoretical hash-space share. More tokens can improve balance, not guarantee equal traffic.']
 ],
 consistency:[
 ['Both replicas currently contain value 10 and can communicate.','Strong consistency guarantees depend on protocol, not merely equal values at one instant.'],
 ['Communication between nodes fails, so each cannot immediately learn the other’s writes.','A partition differs from both nodes crashing; requests may still arrive at either side.'],
 ['If a write needs a quorum and the node cannot reach it, the operation cannot satisfy that guarantee.','CAP availability is a theorem property, not simply a percentage uptime service target.'],
 ['Both sides accept incompatible updates and may later disagree.','An availability-first design must define deterministic conflict resolution or an application merge.']
 ],
 quorum:[
 ['Leader A appends a log entry and replicates it to B and C.','An append on one machine alone is not necessarily committed or safe across leader changes.'],
 ['A and B provide two votes of three; a majority intersects other majorities.','Protocol term and log rules are also required for safe commitment; a bare quorum is insufficient.'],
 ['A is unavailable; B and C can elect an eligible leader with their two votes.','Election eligibility depends on term and log freshness. Do not promote an arbitrary stale follower.'],
 ['A is alone with one vote, so cannot form a majority.','Refusing new committed writes on the minority protects against split-brain decisions.']
 ],
 'logical-clocks':[
 ['Clocks disagree by four seconds even though the readings occur at the same physical instant.','Wall-clock ordering alone is not reliable evidence of causal ordering.'],
 ['A sends x; B receives it and then generates y, so x causally precedes y.','Message edges define happens-before relationships.'],
 ['If B has counter 5 and receives 2, it sets receive counter max(5,2)+1 = 6.','Lamport clocks preserve causal order, but increasing timestamps do not prove causality.'],
 ['Independent local events have no message chain connecting them.','Vector clocks can represent this concurrency more precisely, with metadata cost.']
 ],
 'distributed-tx':[
 ['An order may require a reservation and a charge, each owned by a distinct service.','A local transaction cannot atomically commit two independent databases by itself.'],
 ['In 2PC the coordinator asks each participant to prepare and vote yes or no.','After voting yes, a participant may hold prepared resources while awaiting the decision.'],
 ['The coordinator records the commit or abort decision durably before participants finalize.','Recovery must preserve the decision; some failures can leave prepared participants waiting.'],
 ['A saga reserves inventory, then charging fails; releasing stock is a compensating operation.','Compensation is business logic, not a rollback of already visible effects.']
 ]
};
function systemFrameGuide(lesson,index){
 const meta=systemStudyMeta(lesson.id);if(!meta)return '';
 const scene=systemSketchScenes[lesson.id]?.[index],f=lesson.frames[index],notes=systemFrameNotes[lesson.id]?.[index]||[scene?.note||f.note,f.note];
 return '<div class="sketch-guide"><section><h3>Follow the illustration</h3><p>'+esc(notes[0])+'</p></section><section><h3>Why it matters</h3><p>'+esc(notes[1])+'</p></section></div>';
}
function systemBloomSketch(lesson,index){
 const bits=index===0?[0,1,0,0,1,0,0,0]:[0,1,1,0,1,0,1,0],pos=[[1,4],[2,6],[0,4],[1,6]][index],key=['cat','dog','fox','owl'][index],x0=105,w=68;
 let b=sketchText(380,80,index<2?'Insert key: '+key:'Check key: '+key,17,'middle',sketchInk[0],650);
 pos.forEach((p,i)=>{const x=x0+p*w+30;b+=sketchText(x,117,'hash '+(i+1),13,'middle',sketchInk[i],650)+'<path d="M '+x+' 126 V165" stroke="'+sketchInk[i]+'" stroke-width="2" marker-end="url(#sketch-tip-'+i+')"/>'});
 for(let i=0;i<bits.length;i++){const x=x0+i*w,c=pos.includes(i)?(bits[i]?sketchInk[1]:sketchInk[4]):'#a7a69a';b+=sketchText(x+30,160,String(i),12)+'<rect x="'+x+'" y="170" width="60" height="62" rx="5" fill="'+(bits[i]?sketchFill[1]:'#f1eee4')+'" stroke="'+c+'" stroke-width="'+(pos.includes(i)?3:1.2)+'"/>'+sketchText(x+30,208,String(bits[i]),23,'middle',c,650)}
 b+=sketchText(380,265,index===0?'Bits 1 and 4 are set.':index===1?'Bits 2 and 6 are also set.':index===2?'One required bit is zero → definitely absent.':'Both required bits are one → possibly present.',17,'middle',index===2?sketchInk[4]:sketchInk[1],650);
 b+=sketchText(380,306,index<2?'Other bits remain unchanged.':index===2?'Skip the backing-store lookup.':'Check the actual store before declaring existence.',14);
 return sketchSVG(lesson.title+' — '+lesson.frames[index].title+'. '+bits.join(' '),lesson.frames[index].title,b,335);
}
function systemKafkaLogSketch(lesson,index){
 let b=sketchText(380,78,'Orders topic: three independent ordered logs',16,'middle','#435955',650);
 const rows=[['order 7','order 9','order 7'],['order 2','order 5'],['order 4','order 8','order 4','order 6']];
 rows.forEach((row,i)=>{const y=116+i*63,c=sketchInk[i];b+=sketchText(35,y+28,'P'+i,17,'start',c,650);
 row.forEach((v,j)=>{const x=110+j*135;b+='<rect x="'+x+'" y="'+y+'" width="125" height="48" rx="4" fill="url(#sketch-hatch-'+i+')" stroke="'+c+'" stroke-width="1.4"/>'+sketchText(x+62.5,y+19,'offset '+j,13,'middle',c,650)+sketchText(x+62.5,y+35,v,12)})});
 b+=sketchText(380,335,'Offsets increase within each partition; same-key ordering depends on partition assignment.',13,'middle','#435955',600);
 return sketchSVG(lesson.title+' — partition logs and local offsets',lesson.frames[index].title,b,360);
}
