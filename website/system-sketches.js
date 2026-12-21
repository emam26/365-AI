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
 if(lesson.id==='hash-ring'&&index>0)return systemRingSketch(lesson,index);
 if(lesson.id==='rate-limit'&&index>0)return systemBucketSketch(lesson,index);
 if(lesson.id==='performance'&&index===3)return systemPercentileSketch(lesson,index);
 const scene=systemSketchScenes[lesson.id]?.[index];
 return scene?renderSketchScene(lesson,index,scene):'';
}
