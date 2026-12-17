let python;
self.onmessage=async e=>{
 try{
 if(!python){postMessage({type:"status",message:"Loading Python runtime (first run may take a moment)…"});importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");python=await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});}
 const lines=[];python.setStdout({batched:s=>lines.push(s)});python.setStderr({batched:s=>lines.push(s)});
 const ns=python.toPy({});
 try{await python.runPythonAsync(e.data.code,{globals:ns});if(e.data.tests){ns.set("_tests_json",JSON.stringify(e.data.tests));await python.runPythonAsync(`import json, math
for expr, expected in json.loads(_tests_json):
    try:
        actual = eval(expr, globals())
        ok = actual == expected
        print(("PASS" if ok else "FAIL") + " | " + expr + " → " + repr(actual) + ("" if ok else " | expected " + repr(expected)))
    except Exception as err:
        print("FAIL | " + expr + " → " + str(err))
`,{globals:ns});}postMessage({type:"result",message:lines.join("\n")||"Completed (no printed output).",passed:!!e.data.tests&&lines.filter(s=>s.startsWith("PASS |")).length===e.data.tests.length});}finally{ns.destroy()}
 }catch(err){postMessage({type:"error",message:String(err)+"\nIf the runtime could not load, download the exercise and run it in local Python."})}
};
