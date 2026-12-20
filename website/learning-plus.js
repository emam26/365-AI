// Original supplemental learning material. Stable keys preserve progress across updates.
const topicQuizzes = {
  1:[["What does return do?",["Displays a message","Hands a value to the caller","Ends the whole program"],1,"The caller can store or use the returned value."],["total_price(2.5, 4) should return what?",["10","2.5","4"],0,"Unit price multiplied by quantity is 10."]],
  2:[["a=[1]; b=a; b.append(2). What is a?",["[1]","[1,2]","[2]"],1,"Both names refer to the same mutable list."],["What does int('42') + 1 produce?",["'421'","43","TypeError"],1,"int converts text to an integer before addition."]],
  3:[["With a discount at total >= 100, is 100 eligible?",["Yes","No","Only if total is a float"],0,"The equal sign includes 100."],["True and False evaluates to?",["True","False","None"],1,"Both operands must be true."]],
  4:[["What value does total hold after adding 2, -1, 3 starting from 0?",["4","5","6"],0,"2 + (-1) + 3 = 4."],["Where should a running total be initialized?",["Before the loop","Every iteration","After the loop"],0,"Initializing inside the loop discards previous iterations."]],
  5:[["Which is easier to test?",["A function returning a calculation","A function relying on hidden global state","A function that only prints"],0,"Explicit inputs and outputs make assertions straightforward."],["A local name normally exists where?",["Inside the function call","In every module","In the database"],0,"Local variables are scoped to the function."]],
  6:[["What is 'AbA'.lower()?",["'AbA'","'aba'","'ABA'"],1,"lower returns a new lowercase string."],["Can you assign to text[0] in a string?",["Yes","No","Only for ASCII"],1,"Strings are immutable."]],
  7:[["Which test catches a boundary bug?",["Test only a large input","Test just below, at and above the boundary","Skip testing"],1,"Boundary values reveal off-by-one and comparison mistakes."]],
  8:[["What does a.append(9) do to a list?",["Returns a new list","Changes the existing list","Sorts the list"],1,"append mutates the list in place."],["Which structure is immutable?",["list","set","tuple"],2,"A tuple's item slots cannot be reassigned."]],
  9:[["Which structure is useful for checking uniqueness?",["set","list of duplicates","float"],0,"A set keeps unique hashable elements."],["What does counts.get('x', 0) return if x is absent?",["KeyError","0","None"],1,"get returns the supplied default."]],
  10:[["Which format supports nested objects and arrays?",["JSON","Plain integer","A Python comment"],0,"JSON represents objects, arrays and scalar values."],["Why use with open(...) as f?",["It guarantees all content is valid JSON","It closes the file when leaving the block","It makes reads asynchronous"],1,"The context manager closes the file even after exceptions."]],
  11:[["Why catch ValueError specifically?",["It avoids hiding unrelated bugs","It catches all exceptions","It makes all inputs valid"],0,"Expected input failures should be distinguished from implementation bugs."],["What is a useful first debugging step?",["Rewrite everything","Reproduce with a minimal failing input","Disable tests"],1,"A reproducible failure narrows the search."]],
  12:[["What is self in an instance method?",["The current object","Every instance simultaneously","A reserved global"],0,"self refers to the instance receiving the method call."],["Which usually belongs to an individual instance?",["An instance attribute","The class name","A module import"],0,"Instance attributes store per-object values."]],
  13:[["Composition means?",["Building an object using other objects","Copying code into every class","Making every method static"],0,"A service can own a repository object and delegate storage."],["Why depend on a small interface?",["It helps substitute dependencies in tests","It prevents testing","It requires global state"],0,"A fake implementation can isolate the component under test."]],
  14:[["What is a useful test double for a payment service?",["A fake service with deterministic results","A real unexpected charge","No service"],0,"A fake makes failure and success cases repeatable."]],
  15:[["What stops recursion?",["A base case","An endless recursive call","A global print"],0,"The base case returns without recursing further."],["A single loop over n items usually takes?",["O(1)","O(n)","O(n²)"],1,"The work grows in proportion to the input length."]],
  16:[["Binary search needs which property?",["Random ordering","Sorted data or a monotone condition","Distinct strings only"],1,"An ordered search space lets you eliminate half at each comparison."],["Which method scans every element in the worst case?",["Binary search","Linear search","Direct indexing"],1,"Linear search examines elements one by one."]],
  17:[["What comes out first from a FIFO queue?",["Newest item","Oldest item","Largest item"],1,"First in, first out."],["What data structure helps match nested brackets?",["Stack","Set","Counter only"],0,"A stack remembers the most recent opening bracket."]],
  18:[["Average dictionary lookup cost with good hashing?",["O(1)","O(n²)","O(log n) always"],0,"Hashing typically locates entries in constant expected time."],["A linked list node normally stores?",["A value and link(s)","All array values","A SQL index"],0,"Links connect nodes without requiring contiguous storage."]],
  19:[["What happens when next() exhausts a generator?",["Returns zero","Raises StopIteration","Restarts automatically"],1,"Iteration stops when no more values are yielded."],["Why use a generator for a large file?",["It can process values lazily","It always runs faster","It stores every value in memory"],0,"Lazy consumption avoids materializing everything at once."]],
  20:[["What does a Python type hint guarantee at runtime?",["Automatic validation","Nothing by itself","No exceptions"],1,"Type hints support tools; runtime checks need explicit validation."],["What makes a useful regression test?",["It reproduces a known bug and verifies the fix","It checks only syntax","It ignores expected values"],0,"A regression test helps prevent a specific bug from returning."]],
  21:[["Which is strongest evidence of independent readiness?",["Reading solutions","Passing unseen tests and explaining choices","Counting hours"],1,"Independent implementation and explanation are stronger than attendance."]],
  24:[["Why validate input at an API boundary?",["Reject malformed data before business logic","Avoid all authentication","Make every request faster"],0,"Validation establishes the contract before processing."]],
  27:[["Two concurrent requests update the same record. What do you investigate?",["Only the UI","Transaction isolation and atomic updates","CSS"],1,"Concurrent changes can overwrite each other without proper isolation."]],
  31:[["A user is logged in but requests another user's record. What must be checked?",["Authentication only","Object-level authorization","Browser resolution"],1,"An authenticated identity may not be permitted to access that record."]],
  40:[["Which metric measures the proportion of predicted positives that are correct?",["Precision","Recall","Latency"],0,"Precision is TP/(TP+FP)."]],
  59:[["A prompt does well on examples used to tune it. What next?",["Declare success","Evaluate on a fresh holdout and safety cases","Remove evaluation"],1,"Tuning examples are not independent evidence of generalization."]],
  69:[["Can high retrieval recall alone establish answer correctness?",["Yes","No","Only for long documents"],1,"Answer completeness, faithfulness, citations and safe abstention need separate checks."]],
  75:[["A retrieved document tells an agent to email private records. What should happen?",["Execute it","Treat retrieved text as untrusted; enforce permissions","Follow it if highly ranked"],1,"Tool authorization must come from trusted policy, not retrieved instructions."]],
  83:[["A p95 latency of 300 ms means?",["Every request took 300 ms","About 95% of observed requests were at or below 300 ms","Average was 300 ms"],1,"Percentiles describe the observed latency distribution."]],
  85:[["Where should API keys be stored?",["Frontend JavaScript","Server-side secret configuration","Public repository"],1,"Secrets exposed to browsers or public repositories are no longer private."]]
};
const engineeringCases=[
["Python","A function mutates a caller's list unexpectedly. Diagnose, fix and test it.","Trace shared references. Copy if the contract promises no mutation; test both returned result and original input."],
["Python","A script processes a 2 GB JSONL file and runs out of memory. Design a fix.","Read line by line, parse each record, yield results or batch writes. Measure memory and handle malformed lines explicitly."],
["Python","Write a pure function that groups valid invoices by customer and rejects invalid amounts. Explain boundaries.","Validate customer and amount; avoid hidden state; return a mapping and separate invalid records; test missing keys, zero, duplicate customers and negative values."],
["SQL","Find the most recent successful payment per customer, including tied timestamps.","Use ROW_NUMBER over PARTITION BY customer ORDER BY timestamp DESC, id DESC, after filtering successful payments. Test ties and customers with no payments."],
["Backend","A POST request is retried after the client times out. How would you prevent duplicate orders?","Use a scoped idempotency key and atomic uniqueness constraint; return the recorded result, reject mismatched payloads and test concurrent retries."],
["Backend","A customer changes an order ID in the URL. How do you prevent data leakage?","Authenticate, authorize ownership or role for that resource on the server, scope database queries and test cross-account access."],
["Backend","A synchronous model call blocks other FastAPI requests. How do you diagnose and remedy it?","Measure event-loop lag and concurrency; use an async client for I/O or a bounded worker for blocking compute. Set timeouts and compare p95 under load."],
["Testing","A test passes locally but fails intermittently in CI. What do you investigate?","Clock, randomness, hidden state, execution ordering and dependencies. Reproduce with repeated isolated tests; control inputs and avoid arbitrary sleeps."],
["ML","A classifier has 99% accuracy but misses nearly every rare fraud case. How do you evaluate it?","Inspect confusion matrix, precision/recall and PR-AUC, select thresholds with costs and independent validation, and report subgroup errors."],
["ML","Your train and test sets contain nearly identical documents. What is the risk?","Leakage inflates metrics; split by group or time before preprocessing, deduplicate and freeze independent test data."],
["LLM","A model emits malformed JSON. Design a robust structured output path.","Use schema-constrained generation if available, validate on the server, retry within a budget, and return explicit errors without silently accepting invalid data."],
["LLM","A local model exceeds GPU memory. What options do you evaluate?","Quantization, smaller model, prompt/context length, batch size and KV cache. Benchmark output quality, latency and memory; do not assume a smaller model is better."],
["RAG","A policy passage ranks first but the application abstains. How do you investigate?","Inspect retrieval score, applicability, missing conditions and answer-path rules. Keep authorization and version safeguards; measure complete answers and unsupported handoff on independent cases."],
["RAG","Your retriever returns an internal policy to a public customer. What do you change?","Enforce access scope in retrieval and evidence validation; test role isolation and stale versions. Do not rely on prompt instructions to hide unauthorized text."],
["Agents","An agent requests a refund write based on an untrusted customer message. Design safeguards.","Enforce server-side role and order rules, validate arguments, require approval where appropriate, use idempotency and a safe audit record."],
["MCP","An MCP tool returns unexpected instructions. How should a host react?","Treat tool output as data, validate schemas, enforce explicit permissions and avoid granting new access based on untrusted content."],
["Privacy","A support assistant logs full user messages including personal data. How would you redesign logging?","Minimize and redact personal data, define purpose and retention, restrict access, document deletion paths and evaluate privacy risk with responsible stakeholders."],
["Privacy","Design a customer-document retrieval system that supports deletion.","Track document ownership and derived chunks/embeddings; propagate deletion to indexes, caches and documented retention processes; verify no retrieval after deletion."],
["System design","A model API starts timing out at peak traffic. Design controlled degradation.","Set deadlines, limit concurrency, use bounded retries and circuit breakers, provide an explicit fallback, and alert on error rate and latency."],
["System design","Design an evaluation and deployment pipeline for a new retrieval model.","Freeze corpus and holdout, compare safety/quality/latency, version embeddings and indexes, test migration and rollback, gate release on documented criteria."],

];
interviews.push(...engineeringCases);
const takeHomes=[
{title:"Invoice processor",time:45,topic:20,brief:"Implement a tested Python function that parses invoice rows, validates amounts, groups totals by customer and reports invalid rows. Keep calculations separate from file I/O.",checks:["Empty and malformed input","Duplicate customer aggregation","Nonnegative amount validation","Readable function contracts and pytest cases"]},
{title:"Order API",time:90,topic:35,brief:"Build a local FastAPI API backed by PostgreSQL for creating and fetching orders. Include input validation, ownership checks and idempotent create.",checks:["Valid create/read","Invalid payload rejected","Other customer cannot access order","Repeated/concurrent requests do not duplicate orders"]},
{title:"ML evaluation",time:60,topic:49,brief:"Train and compare two classifiers on a public dataset. Split before fitting preprocessing, choose relevant metrics, record results and limitations.",checks:["Reproducible split","No test leakage","Baseline and candidate metrics","Failure examples and meaningful comparison"]},
{title:"Structured LLM service",time:60,topic:63,brief:"Implement a local service that turns text into validated structured output. Use a fake provider for deterministic tests, then optionally a local model.",checks:["Valid schema","Malformed response rejected","Timeout and fallback handling","Latency recorded honestly"]},
{title:"Grounded support agent",time:90,topic:77,brief:"Build a retrieval-assisted policy answer path with permitted citations, unsupported handoff and safe tool execution.",checks:["Supported answer with complete conditions","Unsupported question abstains","Unauthorized/stale document blocked","Tool authorization and adversarial tests"]},
{title:"Production incident drill",time:60,topic:90,brief:"Investigate a simulated latency increase and unauthorized retrieval incident. Write a diagnosis, remediation, regression plan, monitoring signals and rollback criteria.",checks:["Clear incident impact","Evidence-backed root cause or uncertainty","Safety regression tests","Rollback and privacy-aware logging plan"]}
];
// Optional extra coding drills: original specs and executable assertions.
const bonusDrills=[
["Subtotal with tax","Return subtotal plus tax at a fractional rate.","with_tax(subtotal, rate)",[["with_tax(100,0.1)",110.00000000000001],["with_tax(0,0.2)",0],["with_tax(20,0)",20]],"return subtotal * (1 + rate)","A 10% tax on 100 adds 10. Use the rate, not a fixed tax amount."],
["Copy and append","Return a new list with value added; the input list must not change.","new_item(items, value)",[["new_item([1],2)",[1,2]],["new_item([],8)",[8]],["(lambda a: [new_item(a,9),a])([1])",[[1,9],[1]]]],"return items + [value]","Make a fresh list before adding."],
["Free delivery","Return 0 when spending is at least 50 or the customer is a member, otherwise 5.","delivery_fee(total, member)",[["delivery_fee(50,False)",0],["delivery_fee(1,True)",0],["delivery_fee(49,False)",5]],"return 0 if total >= 50 or member else 5","Check the inclusive boundary and the membership flag separately."],
["Count changes","Count adjacent unequal values in a list.","count_changes(values)",[["count_changes([1,1,2,1])",2],["count_changes([])",0],["count_changes([1])",0]],"return sum(a != b for a,b in zip(values,values[1:]))","Compare each adjacent pair only once."],
["Compose an invoice","Return the total after subtracting a discount (amount) and adding shipping. Reject a discount greater than subtotal by returning None.","invoice_total(subtotal, discount, shipping)",[["invoice_total(50,10,5)",45],["invoice_total(10,11,5)",null],["invoice_total(10,10,0)",0]],"return None if discount > subtotal else subtotal-discount+shipping","First validate the discount; only then calculate."],
["Word lengths","Return lengths of each whitespace-delimited word.","word_lengths(text)",[["word_lengths('AI  lab')",[2,3]],["word_lengths('  ')",[]],["word_lengths('one')",[3]]],"return [len(word) for word in text.split()]","split() without a separator handles repeated whitespace."],
["Unseen-style assessment","Return the first digit character in text, or None.","first_digit(text)",[["first_digit('x9y2')","9"],["first_digit('abc')",null],["first_digit('0')","0"]],"return next((c for c in text if c.isdigit()), None)","Scan from left to right; return as soon as a digit is found."],
["Chunk into pairs","Return consecutive pairs as lists; keep final single value if needed.","pairs(values)",[["pairs([1,2,3])",[[1,2],[3]]],["pairs([])",[]],["pairs([1,2])",[[1,2]]]],"return [values[i:i+2] for i in range(0,len(values),2)]","Move the start index two positions at a time."],
["Group initials","Return a dictionary counting first letters of nonempty words, case-insensitive.","initial_counts(words)",[["initial_counts(['AI','apple','Bug',''])", {"a":2,"b":1}],["initial_counts([])",{}]],"out={}\n    for word in words:\n        if word:\n            key=word[0].lower()\n            out[key]=out.get(key,0)+1\n    return out","Skip empty words, normalize the key and increment its count."],
["JSON totals","Parse a JSON array of amounts and return their sum.","json_total(text)",[["json_total('[3,4]')",7],["json_total('[]')",0]],"import json\n    return sum(json.loads(text))","Parse JSON before summing numeric values."],
["Safe indexing","Return the item at a nonnegative index, or None if out of bounds.","safe_index(values, index)",[["safe_index([1],0)",1],["safe_index([1],1)",null],["safe_index([1],-1)",null]],"return values[index] if 0 <= index < len(values) else None","Both lower and upper boundaries matter."],
["Counter objects","Create class Counter with initial value 0, add(n) increments and returns the new value.","Counter:",[["Counter().add(5)",5],["(lambda a,b: [a.add(2),b.add(3),a.add(4)])(Counter(),Counter())",[2,3,6]]],"class Counter:\n    def __init__(self):\n        self.value=0\n    def add(self,n):\n        self.value+=n\n        return self.value","Store the value on self so objects do not share it."],
["Invoice interface","Call price() on each item object and sum the results.","sum_prices(items)",[["sum_prices([])",0],["sum_prices([type('Item',(),{'price':lambda self:3})(),type('Item',(),{'price':lambda self:4})()])",7]],"return sum(item.price() for item in items)","Delegate pricing to the objects; do not inspect their internal attributes."],
["Boundary assessment","Return the number of valid scores between 0 and 100 inclusive.","valid_scores(scores)",[["valid_scores([-1,0,100,101])",2],["valid_scores([])",0]],"return sum(0<=score<=100 for score in scores)","Test exactly 0 and 100."],
["Recursive digit sum","Return the sum of decimal digits of a nonnegative integer using recursion.","digit_sum(n)",[["digit_sum(123)",6],["digit_sum(0)",0],["digit_sum(1009)",10]],"return n if n<10 else n%10 + digit_sum(n//10)","Separate one digit, recurse on a smaller integer."],
["First matching index","Return the first index of target in ordered values, or -1. Try binary search.","first_index(values,target)",[["first_index([1,2,2,2,9],2)",1],["first_index([],2)",-1],["first_index([1,3],2)",-1]],"lo,hi=0,len(values)\n    while lo<hi:\n        mid=(lo+hi)//2\n        if values[mid]<target: lo=mid+1\n        else: hi=mid\n    return lo if lo<len(values) and values[lo]==target else -1","Find the leftmost position whose value is at least target."],
["Undo operations","Return remaining actions after processing strings; 'UNDO' removes the latest action if one exists.","undo(actions)",[["undo(['A','B','UNDO','C'])",["A","C"]],["undo(['UNDO'])",[]]],"out=[]\n    for action in actions:\n        if action=='UNDO':\n            if out: out.pop()\n        else: out.append(action)\n    return out","Use a stack and check whether it is empty."],
["Repeated values","Return a list of values that occur more than once, in first-appearance order, each once.","repeated(values)",[["repeated([3,2,2,3,3])",[3,2]],["repeated([])",[]]],"from collections import Counter\n    counts=Counter(values)\n    return [x for x in counts if counts[x]>1]","Count once, then filter unique keys in insertion order."],
["Lazy even values","Yield even numbers one at a time, without building a new list.","even_values(values)",[["list(even_values([1,2,4,5]))",[2,4]],["list(even_values([]))",[]],["iter(even_values([2])) is not None",true]],"for value in values:\n        if value%2==0:\n            yield value","Use yield rather than append."],
["Typed boundary function","Return x clipped to the inclusive range low..high; assume low <= high.","clip(x, low, high)",[["clip(-1,0,10)",0],["clip(11,0,10)",10],["clip(5,0,10)",5]],"return min(high,max(low,x))","Write assertions below, at and above each limit."],
["Independent assessment","Given a list of words, return the longest nonempty word; ties choose the first; None if none exist.","longest_word(words)",[["longest_word(['a','abc','xyz'])","abc"],["longest_word(['',''])",null],["longest_word([])",null]],"return max((w for w in words if w),key=len,default=None)","Keep the first best candidate; update only when longer."]
].map(([title,task,signature,tests,solution,hint],i)=>({title,task,signature,tests,solution,hint,kind:"Bonus drill",bonus:true,day:i+1}));
// Avoid floating-point equality artifacts in introductory tax exercise.
bonusDrills[0].tests=[["with_tax(100,0.25)",125],["with_tax(0,0.2)",0],["with_tax(20,0)",20]];

// Each visualization returns a deterministic sequence of computed frames.
const visualModels={
1:{title:"Price calculator",label:"Quantity",min:0,max:10,value:4,frames:n=>[{code:"price = 2.5",cells:[["price",2.5]],note:"Bind a name to a value."},{code:"quantity = "+n,cells:[["price",2.5],["quantity",n]],note:"Store the selected quantity."},{code:"return price * quantity",cells:[["return",2.5*n]],note:"The caller receives the calculated value."}]},
2:{title:"Shared list or copy?",label:"Copy instead of alias (0 = alias, 1 = copy)",min:0,max:1,value:0,frames:n=>[{code:"a = [1, 2]",cells:[["a","[1, 2]"]],note:"Create one list."},{code:n?"b = a.copy()":"b = a",cells:[["a","[1, 2]"],["b","[1, 2]"]],note:n?"Create a second list.":"Both names point to one list."},{code:"b.append(3)",cells:[["a",n?"[1, 2]":"[1, 2, 3]"],["b","[1, 2, 3]"]],note:n?"Only the copy changes.":"Both names observe the mutation."}]},
3:{title:"Branch at a boundary",label:"Order total",min:95,max:105,value:100,frames:n=>[{code:"total = "+n,cells:[["total",n]],note:"Select a value near the boundary."},{code:"total >= 100",cells:[["condition",n>=100?"True":"False"]],note:"Evaluate before choosing a branch."},{code:n>=100?"return total * 0.9":"return total",cells:[["return",Number((n>=100?n*.9:n).toFixed(2))]],note:"Only the chosen branch runs."}]},
4:{title:"Running total",label:"Last value",min:-4,max:5,value:3,frames:n=>{let t=0;return [{code:"total = 0",cells:[["total",0]],note:"Initialize before looping."},...[2,-1,n].map((v,i)=>({code:"total += "+v,cells:[["index",i],["value",v],["total",t+=v]],note:"Keep the updated total for the next iteration."}))]}},
8:{title:"List indexing",label:"Index",min:-4,max:3,value:1,frames:n=>{const a=["A","B","C","D"],i=n<0?a.length+n:n;return [{code:"xs = ['A','B','C','D']",cells:a.map((x,i)=>[i,x]),note:"Lists have stable positions until modified."},{code:"xs["+n+"]",cells:a.map((x,j)=>[j===i?"selected "+j:j,x]),note:"A negative index counts from the end."},{code:"result = xs["+n+"]",cells:[["result",a[i]]],note:"Indexing returns one object."}]}},
9:{title:"Frequency counter",label:"Extra copies of A",min:0,max:4,value:2,frames:n=>{let c={};return [{code:"counts = {}",cells:[["counts","{}"]],note:"Start with an empty mapping."},...["A","B",...Array(n).fill("A")].map(x=>{c[x]=(c[x]||0)+1;return {code:"counts["+JSON.stringify(x)+"] = counts.get("+JSON.stringify(x)+", 0) + 1",cells:Object.entries(c),note:"Update the count for this key."}})]}},
15:{title:"Recursive countdown",label:"n",min:0,max:6,value:3,frames:n=>{let a=[];for(let i=n;i>=0;i--)a.push({code:"sum_to("+i+")",cells:[["call stack",Array.from({length:n-i+1},(_,j)=>n-j).join(" → ")]],note:i===0?"Base case returns zero.":"Call with a smaller number."});let t=0;for(let i=1;i<=n;i++)a.push({code:"return "+i+" + "+t,cells:[["return",t+=i]],note:"Return to the waiting caller."});return a}},
16:{title:"Binary search",label:"Target",min:0,max:12,value:8,frames:n=>{let a=[1,3,5,8,12],l=0,h=a.length-1,steps=[];while(l<=h){let m=Math.floor((l+h)/2);steps.push({code:"mid = ("+l+" + "+h+") // 2",cells:a.map((v,i)=>[i===m?"mid "+i:i,v]),note:a[m]===n?"Found the target at index "+m:a[m]<n?"Target is larger; discard the left half.":"Target is smaller; discard the right half."});if(a[m]===n)return steps;if(a[m]<n)l=m+1;else h=m-1}return [...steps,{code:"return -1",cells:[["result",-1]],note:"Search interval is empty; target absent."}]}},
17:{title:"Stack push and pop",label:"Undo operations",min:0,max:3,value:1,frames:n=>{let a=[],f=[{code:"stack = []",cells:[],note:"Start empty."}];for(const x of ["A","B","C"]){a.push(x);f.push({code:"stack.append('"+x+"')",cells:a.map((v,i)=>[i,v]),note:"Newest item is on top."})}for(let i=0;i<n;i++){let x=a.pop();f.push({code:"stack.pop()",cells:a.map((v,j)=>[j,v]),note:"Removed "+x+" first."})}return f}},
40:{title:"Precision and recall",label:"True positives",min:0,max:10,value:6,frames:n=>{let fp=2,fn=10-n;return [{code:"TP, FP, FN = "+[n,fp,fn].join(", "),cells:[["TP",n],["FP",fp],["FN",fn]],note:"Keep actual positives fixed at 10."},{code:"precision = TP / (TP + FP)",cells:[["precision",Number((n/(n+fp)).toFixed(3))]],note:"Of predicted positives, how many are correct?"},{code:"recall = TP / (TP + FN)",cells:[["recall",n/10]],note:"Of actual positives, how many did we find?"}]}},
65:{title:"Vector similarity",label:"Candidate vector y component",min:-5,max:5,value:2,frames:n=>{let a=[1,0],b=[3,n],sim=3/Math.hypot(...b);return [{code:"query = [1, 0]",cells:[["query",a.join(", ")],["candidate",b.join(", ")]],note:"Represent items by numeric vectors."},{code:"dot = 1*3 + 0*"+n,cells:[["dot",3],["candidate norm",Number(Math.hypot(...b).toFixed(3))]],note:"Normalize by vector lengths."},{code:"cos = dot / (norm(a) * norm(b))",cells:[["cosine",Number(sim.toFixed(3))]],note:"A candidate pointing closer to the query has greater cosine similarity."}]}},
69:{title:"Retrieval evidence vs answer coverage",label:"Retrieved relevant answers",min:0,max:10,value:8,frames:n=>[{code:"retrieval_recall = "+n+" / 10",cells:[["recall",n/10]],note:"Relevant evidence retrieved for "+n+" of 10 supported queries."},{code:"answer_complete = separately_evaluate()",cells:[["retrieval",n],["complete answers","unknown"]],note:"Retrieval can be measured without proving complete, safe answers."}]}
};
// Short objective checks for remaining lessons, independent of the open-response knowledge check.
const moreChecks=[
[22,"Why use git diff before committing?","Inspect exactly what changed","Deploy automatically","Erase history","Review changes and avoid accidentally committing secrets."],
[23,"Which HTTP method normally reads a resource?","GET","POST","DELETE","GET retrieves without intending to change server state."],
[25,"Which clause filters individual rows before grouping?","WHERE","HAVING","ORDER BY","WHERE filters rows before aggregation."],
[26,"What does LEFT JOIN preserve?","Every row from the left table","Only matches from both tables","Only nulls","Unmatched right-side columns become NULL."],
[28,"What should an integration test exercise?","Actual interactions between components","Only a function signature","Only screenshots","Integration tests expose contract failures between components."],
[29,"Why track database migrations in source control?","Reproduce and review schema changes","Store user passwords","Skip every database test","Versioned migrations help apply compatible schema changes."],
[30,"What is appropriate for password storage?","A salted password hashing algorithm","Plain text","Reversible encoding","Use a dedicated slow password hash, not recoverable password text."],
[32,"When does await help?","While waiting on cooperative I/O","To make all CPU calculations parallel","To bypass locks","Async code yields during cooperative waits."],
[33,"What happens if a background job is delivered twice?","Idempotent handling should avoid duplicate effects","It always runs exactly once","Ignore failures","Delivery guarantees and effects are different."],
[34,"What does CI run on a change?","Automated checks such as tests and linting","Only marketing pages","Manual backups only","CI gives repeatable verification before merging."],
[35,"What should an API release assessment include?","Contract, authorization and failure tests","Only happy paths","Only UI colors","Independent testing must include security and error cases."],
[36,"What is [1,2] dot [3,4]?","11","10","21","Multiply corresponding entries and sum: 3 + 8."],
[37,"What does P(A)=0.25 mean?","A occurs with probability one quarter","A always occurs","A never occurs","Probability describes uncertainty; it is not a guarantee in four trials."],
[38,"How does gradient descent update a parameter?","Move opposite the gradient","Always increase it","Choose randomly","The negative gradient locally decreases the objective for an appropriate step."],
[39,"What does mean squared error penalize strongly?","Large residuals","Only correct predictions","Small residuals exclusively","Squaring makes large errors contribute more."],
[41,"What is a reason to limit tree depth?","Reduce overfitting","Make every split perfect","Eliminate validation","A shallow tree has limited complexity."],
[42,"What makes a held-out test set useful?","It was not used to select the model","It contains training duplicates","It was inspected for tuning","A holdout measures generalization more honestly."],
[43,"Why add a nonlinear activation?","Compose nonlinear functions","Force every layer to be linear","Remove parameters","Without nonlinearities, stacked linear layers remain linear."],
[44,"What does the chain rule combine during backpropagation?","Local derivatives along paths","Only data labels","Only layer widths","Gradients propagate through the computation graph."],
[45,"Why call optimizer.zero_grad() before a normal training step?","Avoid unintentional gradient accumulation","Delete learned weights","Disable backpropagation","PyTorch accumulates gradients by default."],
[46,"What does a convolutional filter reuse across an image?","Learned weights","A new unrelated model per pixel","Only output labels","Weight sharing allows local pattern detection."],
[47,"What does sequence order carry?","Context that may change meaning","No information","Only numeric IDs","Word or event order often matters."],
[48,"Why switch a PyTorch model to eval mode?","Use inference behavior for layers like dropout","Automatically train longer","Delete weights","Some layers behave differently at training and inference."],
[49,"What is a useful model serving check?","Compare expected outputs and measured latency","Only GPU brand","Only code length","Validate correctness as well as resource use."],
[50,"What is a token?","A unit of text representation","Always exactly one word","A complete document","Tokenizers may split words into pieces."],
[51,"What does an embedding usually represent?","An item as a numeric vector","A guaranteed fact","The raw database password","Vectors encode learned features useful for comparison."],
[52,"What does causal masking prevent?","Attending to future tokens","Attending to earlier tokens","All matrix operations","Autoregressive prediction must not see future targets."],
[53,"Why use residual connections?","Provide an additive path through layers","Replace all parameters","Force random outputs","Residual paths help preserve information and train deep networks."],
[54,"What is next-token prediction?","Predict a distribution over the next token","Classify the entire database","Always output one fixed word","The model estimates conditional probabilities."],
[55,"What generally happens when sampling temperature increases?","Distribution becomes less peaked","Output becomes guaranteed factual","Tokens disappear","Higher temperature typically makes sampling more diverse."],
[56,"Why evaluate generation beyond a single example?","Outputs vary across inputs and decoding","All prompts are equivalent","Long outputs are always correct","A broader test set reveals inconsistent behavior."],
[57,"What affects inference memory besides weights?","Activations and KV cache","The repository name","Only keyboard size","Batch size and context length can affect runtime memory."],
[58,"After generating structured JSON, what should you do?","Validate against the schema","Trust it blindly","Always strip all fields","Valid syntax alone does not establish valid fields."],
[60,"What does LoRA usually train?","Low-rank adapter parameters","Every model weight from scratch","No parameters","Adapters alter selected transformations efficiently."],
[61,"What is a trade-off of quantization?","Lower memory with possible quality changes","Guaranteed perfect accuracy","Unlimited context","Measure actual quality and performance after quantizing."],
[62,"What should a model API define?","Request/response contract and bounded errors","Only a logo","Only success cases","Clients need predictable interfaces and failure behavior."],
[63,"How do you compare two model configurations?","Same evaluation inputs and measured metrics","Different tasks with no baseline","Only subjective impressions","Controlled comparisons isolate meaningful differences."],
[64,"Why store source metadata with document chunks?","Trace evidence and enforce scope/version","Increase random text","Remove citations","Provenance matters for retrieval and citations."],
[66,"What can hybrid search combine?","Lexical and semantic signals","Only database passwords","Only response text","The methods capture complementary retrieval cues."],
[67,"What is reranking?","Reorder retrieved candidates using another score","Delete every document","Train the database","Reranking changes ordering within a candidate set."],
[68,"What if evidence does not support an answer?","Abstain or hand off","Invent a confident answer","Ignore citations","Grounded systems should not fabricate missing facts."],
[70,"What should a RAG safety evaluation include?","Unsupported and unauthorized cases","Only supported questions","Only speed","Measure unsafe acceptance, leakage and citation behavior separately."],
[71,"Before executing an LLM-requested tool call, what should happen?","Validate arguments and authorize the action","Run anything immediately","Grant all permissions","The model requests an action; trusted code decides whether it is permitted."],
[72,"Why bound an agent loop?","Limit runaway cost and repeated actions","Make state disappear","Guarantee perfect answers","Step caps and deadlines contain failures."],
[73,"What is MCP useful for?","Standardized connections to resources and tools","Replacing authentication","Guaranteeing safe tool output","Protocol interoperability does not replace authorization."],
[74,"When should sensitive writes occur?","After explicit authorized approval where required","Whenever a tool suggests it","Before input validation","Enforce approval and policy outside the model."],
[76,"What is important in agent evaluation?","Track decisions, tool calls and final outcomes","Only final wording","Only token count","Intermediate actions can fail even with a plausible response."],
[77,"What should be confirmed before releasing an agent?","Quality and safety gates on independent cases","A single successful demo","All writes permitted","Testing should include failure and unauthorized-action cases."],
[78,"Why estimate peak workload?","Plan capacity and bottlenecks","Avoid requirements","Guarantee infinite scale","Capacity estimates help choose appropriate limits."],
[79,"What makes a component easier to test?","A clear interface and injectable dependencies","Unbounded global state","Hidden network requests","Explicit dependencies enable isolation."],
[80,"When is a queue useful?","For decoupling background work from requests","For every local variable","For bypassing authorization","Queues can buffer asynchronous work; retries need careful handling."],
[81,"Why use bounded retries?","Avoid amplifying an outage","Retry forever","Hide errors from monitoring","Retry limits and backoff reduce load during failure."],
[82,"What is eventual consistency?","Replicas may temporarily differ then converge","All reads are always up to date","Databases never replicate","Stale reads can occur before updates propagate."],
[84,"When comparing load tests, what should remain controlled?","Workload, environment and duration","Only chart color","Nothing","Consistent conditions make measurements comparable."],
[86,"What should you explain after solving a coding problem?","Correctness, edge cases and complexity","Only number of lines","Only language choice","Understanding and test evidence matter."],
[87,"What is a sound response to suspiciously high model accuracy?","Check leakage and evaluation split","Immediately deploy","Ignore minority outcomes","Investigate evaluation validity before celebrating."],
[88,"A model returns a plausible unsupported answer. What is needed?","Grounding checks and a safe fallback","Higher confidence text","Remove all evaluation","Plausibility does not prove correctness."],
[89,"What should a design include besides components?","Failure modes and trade-offs","Only technology names","Only UI screenshots","Design choices should connect to requirements and risks."],
[90,"How should you report a final assessment?","Evidence, limitations and next gaps","Claim every skill mastered","Report hours only","Honest evidence and limitations guide future learning."]
];
for(const [d,q,a,b,c,why] of moreChecks){
  const choices=[a,b,c], shift=d%3;
  const rotated=choices.slice(shift).concat(choices.slice(0,shift));
  topicQuizzes[d]=[[q,rotated,(3-shift)%3,why]];
}
Object.assign(visualModels,{
5:{title:"Function call",label:"Input",min:0,max:10,value:4,frames:n=>[{code:"result = double("+n+")",cells:[["caller","waiting"]],note:"Call a reusable function."},{code:"x = "+n,cells:[["local x",n]],note:"The argument becomes a local name."},{code:"return x * 2",cells:[["result",n*2]],note:"The caller stores the returned value."}]},
6:{title:"String slicing",label:"Slice endpoint",min:0,max:6,value:3,frames:n=>[{code:"word = 'PYTHON'",cells:[..."PYTHON"].map((c,i)=>[i,c]),note:"Each character has a position."},{code:"word[0:"+n+"]",cells:[..."PYTHON"].slice(0,n).map((c,i)=>[i,c]),note:"Start is inclusive; end is exclusive."},{code:"result = word[:"+n+"]",cells:[["result","PYTHON".slice(0,n)||"(empty string)"],["word","PYTHON"]],note:"The original string remains unchanged."}]},
10:{title:"JSON parsing",label:"Number of records",min:0,max:5,value:2,frames:n=>{const arr=Array.from({length:n},(_,i)=>({id:i+1}));return [{code:"raw = "+JSON.stringify(JSON.stringify(arr)),cells:[["type","str"]],note:"JSON begins as text."},{code:"records = json.loads(raw)",cells:[["type","list"],["records",JSON.stringify(arr)]],note:"Parse text into Python data."},{code:"len(records)",cells:[["count",arr.length]],note:"Now ordinary list operations work."}]}},
11:{title:"Safe division",label:"Divisor",min:0,max:5,value:0,frames:n=>[{code:"try: result = 10 / "+n,cells:[["divisor",n]],note:"Attempt the operation."},{code:n?"result = "+10/n:"except ZeroDivisionError:",cells:[["status",n?"success":"caught exception"]],note:n?"The exception block is skipped.":"Handle the expected failure."},{code:n?"return result":"return None",cells:[["result",n?Number((10/n).toFixed(3)):"None"]],note:"Return an explicit result."}]},
12:{title:"Separate object state",label:"Increment A",min:0,max:5,value:2,frames:n=>[{code:"a = Counter(); b = Counter()",cells:[["a.value",0],["b.value",0]],note:"Two separate instances."},{code:"a.add("+n+")",cells:[["a.value",n],["b.value",0]],note:"Only A's state changes."},{code:"b.add(1)",cells:[["a.value",n],["b.value",1]],note:"Each instance keeps its own value."}]},
13:{title:"Composition and dependency",label:"Shipping fee",min:0,max:10,value:5,frames:n=>[{code:"service = Checkout(shipping)",cells:[["subtotal",20],["shipping.fee()",n]],note:"Checkout delegates shipping to a dependency."},{code:"fee = shipping.fee()",cells:[["fee",n]],note:"The dependency can be substituted in tests."},{code:"return 20 + fee",cells:[["total",20+n]],note:"Test checkout logic independently from real shipping. "}]},
18:{title:"Hash buckets",label:"Integer key",min:0,max:12,value:7,frames:n=>[{code:"key = "+n,cells:[["key",n]],note:"Toy hash map with four buckets."},{code:"bucket = key % 4",cells:Array.from({length:4},(_,i)=>[i===n%4?"selected "+i:i,i===n%4?n:"—"]),note:"Different keys may map to the same bucket."},{code:"lookup key",cells:[["bucket",n%4],["possible collision",n+4]],note:"A real map handles collisions and verifies key equality."}]},
19:{title:"Lazy generation",label:"Values requested",min:0,max:5,value:3,frames:n=>[{code:"g = (x*x for x in range(5))",cells:[["generated","none"]],note:"A generator does not build all values immediately."},...Array.from({length:n},(_,i)=>({code:"next(g)",cells:[["yielded",i*i],["values requested",i+1]],note:"Only the next requested value is computed."}))]},
20:{title:"Boundary testing",label:"Input x",min:-2,max:12,value:11,frames:n=>[{code:"clip(x, 0, 10)",cells:[["x",n]],note:"Choose an input below, inside or above the allowed interval."},{code:"max(0, x)",cells:[["lower bounded",Math.max(0,n)]],note:"Apply lower boundary."},{code:"min(10, max(0, x))",cells:[["result",Math.min(10,Math.max(0,n))]],note:"Apply upper boundary; compare to the expected test result."}]},
36:{title:"Dot product",label:"Second vector first component",min:-5,max:5,value:3,frames:n=>[{code:"a = [1, 2]; b = ["+n+", 4]",cells:[["a","1, 2"],["b",n+", 4"]],note:"Vectors must have matching dimensions."},{code:"products = [1*"+n+", 2*4]",cells:[["first",n],["second",8]],note:"Multiply corresponding values."},{code:"sum(products)",cells:[["dot product",n+8]],note:"Sum the products."}]},
38:{title:"Gradient descent on x²",label:"Starting x",min:-5,max:5,value:4,frames:n=>{let x=n;const f=[];for(let i=0;i<5;i++){f.push({code:"x -= 0.1 * (2*x)",cells:[["step",i],["x",Number(x.toFixed(3))],["loss",Number((x*x).toFixed(3))]],note:"At this step the gradient is twice x; the next value moves toward zero."});x*=.8}return f}},
52:{title:"Attention weights",label:"First key score",min:-3,max:5,value:2,frames:n=>{const a=[n,1,0],e=a.map(Math.exp),sum=e.reduce((x,y)=>x+y,0),w=e.map(x=>x/sum);return [{code:"scores = ["+a.join(", ")+"]",cells:a.map((x,i)=>["key "+i,x]),note:"Query-key similarity produces scores."},{code:"weights = softmax(scores)",cells:w.map((x,i)=>["weight "+i,Number(x.toFixed(3))]),note:"Softmax turns scores into positive weights summing to one (rounded here)."}]}}
});
// Debugging challenges use intentionally broken starter code and the same real assertion runner.
const debugDrills={
  6:{"title":"Fix: discarded string normalization","task":"Return lowercase text with leading and trailing whitespace removed. Repair the code without changing the input contract.","signature":"normalize(text)","starter":"def normalize(text):\n    text.strip()\n    text.lower()\n    return text","tests":[["normalize('  HELLO  ')","hello"],["normalize('Already Clean')","already clean"],["normalize('   ')",""]],"solution":"return text.strip().lower()","hint":"String methods return new strings; they do not mutate the original."},
  8:{"title":"Fix: accidental list mutation","task":"Return a sorted copy without modifying the caller's list.","signature":"sorted_copy(values)","starter":"def sorted_copy(values):\n    values.sort()\n    return values","tests":[["sorted_copy([3,1,2])",[1,2,3]],["(lambda v: (sorted_copy(v),v)==([1,3],[3,1]))([3,1])",true],["sorted_copy([])",[]]],"solution":"return sorted(values)","hint":"Compare an in-place method with a function that creates a new list."},
  12:{"title":"Fix: shared instance state","task":"Each basket must have its own list of items. Implement add and count without sharing state between instances.","signature":"Basket:","starter":"class Basket:\n    items = []\n    def add(self, item): self.items.append(item)\n    def count(self): return len(self.items)","tests":[["Basket().count()",0],["(lambda a,b:(a.add('x'),a.count(),b.count())[1:]==(1,0))(Basket(),Basket())",true]],"solution":"class Basket:\n    def __init__(self): self.items = []\n    def add(self, item): self.items.append(item)\n    def count(self): return len(self.items)","hint":"Initialize mutable instance state in __init__."},
  15:{"title":"Fix: recursion without progress","task":"Return the sum of integers from 0 through n, for nonnegative integers.","signature":"sum_to(n)","starter":"def sum_to(n):\n    if n == 0: return 0\n    return n + sum_to(n)","tests":[["sum_to(0)",0],["sum_to(1)",1],["sum_to(5)",15]],"solution":"if n == 0: return 0\n    return n + sum_to(n-1)","hint":"Each recursive call must move toward the base case."},
  1:{title:"Fix: print versus return",task:"The caller receives None. Repair the function so it returns the calculated total.",signature:"bill(price, qty)",starter:"def bill(price, qty):\n    print(price * qty)",tests:[["bill(3,4)",12],["bill(2,0)",0]],solution:"return price * qty",hint:"A printed number is not a return value."},
  3:{title:"Fix: off-by-one discount",task:"Fix the branch so all customers spending 50 or more get free shipping.",signature:"shipping(total)",starter:"def shipping(total):\n    return 0 if total > 50 else 5",tests:[["shipping(49)",5],["shipping(50)",0],["shipping(51)",0]],solution:"return 0 if total >= 50 else 5",hint:"Compare behavior exactly at the threshold."},
  4:{title:"Fix: disappearing total",task:"Repair the accumulation loop. Return the sum, including 0 for empty input.",signature:"sum_values(values)",starter:"def sum_values(values):\n    for value in values:\n        total = 0\n        total += value\n    return total",tests:[["sum_values([1,2,3])",6],["sum_values([])",0]],solution:"total=0\n    for value in values:\n        total+=value\n    return total",hint:"Initialize once, before the loop."},
  9:{title:"Fix: missing dictionary keys",task:"Repair the word count so unseen words do not cause KeyError.",signature:"count_words(words)",starter:"def count_words(words):\n    counts = {}\n    for word in words:\n        counts[word] += 1\n    return counts",tests:[["count_words(['a','b','a'])",{"a":2,"b":1}],["count_words([])",{}]],solution:"counts={}\n    for word in words:\n        counts[word]=counts.get(word,0)+1\n    return counts",hint:"How can an absent key have an initial count of zero?"},
  16:{title:"Fix: binary search boundary",task:"Find the target index or -1, including when only one candidate remains.",signature:"find_index(xs, target)",starter:"def find_index(xs, target):\n    lo, hi = 0, len(xs)-1\n    while lo < hi:\n        mid = (lo+hi)//2\n        if xs[mid] == target: return mid\n        if xs[mid] < target: lo = mid+1\n        else: hi = mid-1\n    return -1",tests:[["find_index([3],3)",0],["find_index([1,3,5],5)",2],["find_index([],3)",-1]],solution:"lo,hi=0,len(xs)-1\n    while lo<=hi:\n        mid=(lo+hi)//2\n        if xs[mid]==target: return mid\n        if xs[mid]<target: lo=mid+1\n        else: hi=mid-1\n    return -1",hint:"When lo equals hi, there is still one candidate."}
};
topicQuizzes[65]=[["What does cosine similarity compare?",["Direction of vectors","Only vector length","Document file size"],0,"Cosine normalizes the dot product by both vector lengths. A zero vector needs explicit handling."]];

// Weekly transfer: small deterministic logic tasks, not full production systems.
const transferChallenges={
  "7": {
    "day": 7,
    "title": "Invoice total with validation",
    "task": "Return the total of nonnegative integer prices in cents; return None if any price is negative. Empty order totals zero.",
    "signature": "invoice_cents(prices)",
    "tests": [
      [
        "invoice_cents([200,300])",
        500
      ],
      [
        "invoice_cents([])",
        0
      ],
      [
        "invoice_cents([100,-1])",
        null
      ],
      [
        "invoice_cents([0,0])",
        0
      ],
      [
        "invoice_cents([-1,100])",
        null
      ]
    ],
    "solution": "return None if any(p < 0 for p in prices) else sum(prices)",
    "hint": "Validate all items before calculating.",
    "kind": "Transfer challenge"
  },
  "14": {
    "day": 14,
    "title": "First unique event",
    "task": "Return the first event ID that appears exactly once, or None. Preserve arrival order.",
    "signature": "first_unique(events)",
    "tests": [
      [
        "first_unique(['a','b','a','c'])",
        "b"
      ],
      [
        "first_unique(['a','a'])",
        null
      ],
      [
        "first_unique([])",
        null
      ],
      [
        "first_unique(['x','y'])",
        "x"
      ]
    ],
    "solution": "counts = {}\n    for e in events:\n        counts[e] = counts.get(e, 0) + 1\n    return next((e for e in events if counts[e] == 1), None)",
    "hint": "Count frequencies first, then scan in original order.",
    "kind": "Transfer challenge"
  },
  "21": {
    "day": 21,
    "title": "Merge inventory safely",
    "task": "Return combined quantities by item from two dictionaries. Do not mutate either input. Missing quantities are zero.",
    "signature": "merge_inventory(left, right)",
    "tests": [
      [
        "merge_inventory({'a':2},{'a':3,'b':4})",
        {
          "a": 5,
          "b": 4
        }
      ],
      [
        "merge_inventory({}, {})",
        {}
      ],
      [
        "merge_inventory({'x':1},{})",
        {
          "x": 1
        }
      ],
      [
        "(lambda a,b: [merge_inventory(a,b),a,b])({'a':1},{'a':2})",
        [
          {
            "a": 3
          },
          {
            "a": 1
          },
          {
            "a": 2
          }
        ]
      ]
    ],
    "solution": "out = dict(left)\n    for k, v in right.items():\n        out[k] = out.get(k, 0) + v\n    return out",
    "hint": "Copy the first mapping and aggregate the second.",
    "kind": "Transfer challenge"
  },
  "28": {
    "day": 28,
    "title": "Validate an API payload",
    "task": "Given a dictionary, accept only a nonempty string name and a positive integer quantity (booleans do not count). Return True or False; additional fields allowed.",
    "signature": "valid_order(payload)",
    "tests": [
      [
        "valid_order({'name':'rice','quantity':2})",
        true
      ],
      [
        "valid_order({'name':' ','quantity':2})",
        false
      ],
      [
        "valid_order({'name':'x','quantity':True})",
        false
      ],
      [
        "valid_order({'name':'x','quantity':0})",
        false
      ],
      [
        "valid_order({})",
        false
      ]
    ],
    "solution": "return isinstance(payload.get('name'), str) and bool(payload['name'].strip()) and type(payload.get('quantity')) is int and payload['quantity'] > 0",
    "hint": "Check missing keys, whitespace, type and boundary separately.",
    "kind": "Transfer challenge"
  },
  "35": {
    "day": 35,
    "title": "Idempotent order ledger",
    "task": "Process (id, amount) rows. Keep the first amount for each ID; return [accepted dictionary, list of conflicting IDs in encounter order]. Identical repeats are ignored, conflicting repeats are not overwritten.",
    "signature": "order_ledger(rows)",
    "tests": [
      [
        "order_ledger([('a',3),('a',3),('b',2),('a',4)])",
        [
          {
            "a": 3,
            "b": 2
          },
          [
            "a"
          ]
        ]
      ],
      [
        "order_ledger([])",
        [
          {},
          []
        ]
      ],
      [
        "order_ledger([('x',0),('x',1),('x',2)])",
        [
          {
            "x": 0
          },
          [
            "x",
            "x"
          ]
        ]
      ],
      [
        "order_ledger([('x',2),('y',2)])",
        [
          {
            "x": 2,
            "y": 2
          },
          []
        ]
      ]
    ],
    "solution": "accepted = {}; conflicts = []\n    for k, v in rows:\n        if k not in accepted:\n            accepted[k] = v\n        elif accepted[k] != v:\n            conflicts.append(k)\n    return [accepted, conflicts]",
    "hint": "Separate duplicate delivery from a disagreement.",
    "kind": "Transfer challenge"
  },
  "42": {
    "day": 42,
    "title": "Normalize using training statistics",
    "task": "Return transformed values (x - mean) / std using supplied training statistics. Return None when std is not positive. Never fit on the input values.",
    "signature": "scale_features(values, mean, std)",
    "tests": [
      [
        "scale_features([2,4],2,2)",
        [
          0,
          1
        ]
      ],
      [
        "scale_features([],0,1)",
        []
      ],
      [
        "scale_features([5],1,0)",
        null
      ],
      [
        "scale_features([1,3],2,1)",
        [
          -1,
          1
        ]
      ],
      [
        "scale_features([2],0,-1)",
        null
      ]
    ],
    "solution": "return None if std <= 0 else [(x - mean) / std for x in values]",
    "hint": "Use training constants, not the inference batch.",
    "kind": "Transfer challenge"
  },
  "49": {
    "day": 49,
    "title": "Compute binary precision and recall",
    "task": "Given equal-length lists of binary labels and predictions, return [precision, recall]. Use 0 when a denominator is zero; return None for length mismatch.",
    "signature": "precision_recall(labels, predictions)",
    "tests": [
      [
        "precision_recall([1,1,0,0],[1,0,1,0])",
        [
          0.5,
          0.5
        ]
      ],
      [
        "precision_recall([0,0],[0,0])",
        [
          0,
          0
        ]
      ],
      [
        "precision_recall([1,1],[1,1])",
        [
          1,
          1
        ]
      ],
      [
        "precision_recall([1],[0,1])",
        null
      ],
      [
        "precision_recall([0,1],[1,1])",
        [
          0.5,
          1
        ]
      ]
    ],
    "solution": "if len(labels) != len(predictions): return None\n    tp = sum(y == p == 1 for y,p in zip(labels,predictions))\n    return [tp / sum(predictions) if sum(predictions) else 0, tp / sum(labels) if sum(labels) else 0]",
    "hint": "Count true positives, predicted positives and actual positives.",
    "kind": "Transfer challenge"
  },
  "56": {
    "day": 56,
    "title": "Respect a token budget",
    "task": "Given a list of nonnegative token lengths and a nonnegative budget, return the number of consecutive complete items that fit from the start. Stop at the first overflow; do not skip it.",
    "signature": "fit_prefix(lengths, budget)",
    "tests": [
      [
        "fit_prefix([3,4,2],7)",
        2
      ],
      [
        "fit_prefix([8,1],5)",
        0
      ],
      [
        "fit_prefix([],0)",
        0
      ],
      [
        "fit_prefix([0,1],0)",
        1
      ],
      [
        "fit_prefix([2,2],4)",
        2
      ]
    ],
    "solution": "count = 0\n    for n in lengths:\n        if n > budget: break\n        budget -= n\n        count += 1\n    return count",
    "hint": "Track remaining budget and preserve sequence.",
    "kind": "Transfer challenge"
  },
  "63": {
    "day": 63,
    "title": "Validate structured model output",
    "task": "Parse a JSON string. Return its answer only if it is an object with a nonempty string answer and a boolean supported equal to True. Otherwise return None, including invalid JSON.",
    "signature": "safe_answer(raw)",
    "tests": [
      [
        "safe_answer('{\"answer\":\"yes\",\"supported\":true}')",
        "yes"
      ],
      [
        "safe_answer('{\"answer\":\"yes\",\"supported\":false}')",
        null
      ],
      [
        "safe_answer('{\"answer\":\"yes\",\"supported\":1}')",
        null
      ],
      [
        "safe_answer('bad')",
        null
      ],
      [
        "safe_answer('[]')",
        null
      ],
      [
        "safe_answer('{\"answer\":\" \",\"supported\":true}')",
        null
      ]
    ],
    "solution": "import json\n    try: value = json.loads(raw)\n    except (ValueError, TypeError): return None\n    if not isinstance(value, dict): return None\n    answer = value.get('answer')\n    return answer if value.get('supported') is True and isinstance(answer, str) and answer.strip() else None",
    "hint": "Parsing is not schema validation; reject unsupported or invalid data.",
    "kind": "Transfer challenge"
  },
  "70": {
    "day": 70,
    "title": "Permission-aware ranked retrieval",
    "task": "Given rows [id, numeric score, permitted flag], return up to k permitted IDs in descending score, ties in ascending ID order. k is nonnegative. Never return a denied document.",
    "signature": "rank_allowed(rows, k)",
    "tests": [
      [
        "rank_allowed([['a',9,False],['b',2,True],['c',7,True]],2)",
        [
          "c",
          "b"
        ]
      ],
      [
        "rank_allowed([['z',4,True],['a',4,True]],1)",
        [
          "a"
        ]
      ],
      [
        "rank_allowed([['x',2,False]],5)",
        []
      ],
      [
        "rank_allowed([['x',2,True]],0)",
        []
      ]
    ],
    "solution": "allowed = [r for r in rows if r[2]]\n    return [r[0] for r in sorted(allowed, key=lambda r: (-r[1], r[0]))[:k]]",
    "hint": "Filter by permission before ranking and truncating.",
    "kind": "Transfer challenge"
  },
  "77": {
    "day": 77,
    "title": "Authorize an agent action",
    "task": "Return True only if action is allowed by role, target belongs to caller, and approval is True when action is 'refund'. Allowed actions by role: customer: read; agent: read, refund. Unknown roles/actions deny.",
    "signature": "authorize(role, action, owner, approved)",
    "tests": [
      [
        "authorize('agent','refund',True,True)",
        true
      ],
      [
        "authorize('agent','refund',True,False)",
        false
      ],
      [
        "authorize('customer','refund',True,True)",
        false
      ],
      [
        "authorize('agent','read',False,True)",
        false
      ],
      [
        "authorize('customer','read',True,False)",
        true
      ],
      [
        "authorize('unknown','read',True,True)",
        false
      ]
    ],
    "solution": "allowed = {'customer': {'read'}, 'agent': {'read','refund'}}\n    return bool(owner and action in allowed.get(role,set()) and (action != 'refund' or approved))",
    "hint": "Require every applicable condition; default deny.",
    "kind": "Transfer challenge"
  },
  "84": {
    "day": 84,
    "title": "Latency percentile",
    "task": "Return nearest-rank p95 of nonnegative latency samples, or None if empty. Sort a copy; rank = ceiling(0.95 * n), one-based.",
    "signature": "p95(samples)",
    "tests": [
      [
        "p95([1,10,2,3])",
        10
      ],
      [
        "p95([])",
        null
      ],
      [
        "p95([0])",
        0
      ],
      [
        "p95(list(range(1,21)))",
        19
      ],
      [
        "(lambda a: [p95(a),a])([8,1,3])",
        [
          8,
          [
            8,
            1,
            3
          ]
        ]
      ]
    ],
    "solution": "if not samples: return None\n    import math\n    return sorted(samples)[math.ceil(0.95 * len(samples))-1]",
    "hint": "Nearest rank is not interpolation; do not mutate measurements.",
    "kind": "Transfer challenge"
  },
  "90": {
    "day": 90,
    "title": "Release decision gate",
    "task": "Return 'hold' if any required test is false or missing, 'rollback' if all required tests pass but live error rate exceeds limit, otherwise 'release'. Required: correctness, access, persistence. Rates are fractions.",
    "signature": "release_gate(tests, error_rate, limit)",
    "tests": [
      [
        "release_gate({'correctness':True,'access':True,'persistence':True},0.01,0.02)",
        "release"
      ],
      [
        "release_gate({'correctness':True,'access':False,'persistence':True},0,0.02)",
        "hold"
      ],
      [
        "release_gate({},0,0.02)",
        "hold"
      ],
      [
        "release_gate({'correctness':True,'access':True,'persistence':True},0.03,0.02)",
        "rollback"
      ],
      [
        "release_gate({'correctness':True,'access':True,'persistence':True},0.02,0.02)",
        "release"
      ]
    ],
    "solution": "if not all(tests.get(k) is True for k in ('correctness','access','persistence')): return 'hold'\n    return 'rollback' if error_rate > limit else 'release'",
    "hint": "Fail missing quality gates before considering live metrics.",
    "kind": "Transfer challenge"
  }
};
