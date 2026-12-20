const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process'),assert=require('node:assert/strict');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,'../website/labs.js'),'utf8'),ctx);
const labs=vm.runInContext('integratedLabs',ctx);
const refs={
  "invoice-etl": "import csv\nimport io\n\ndef process(csv_text):\n    out, rejected = {}, []\n    for line,row in enumerate(csv.DictReader(io.StringIO(csv_text)),2):\n        try:\n            name=(row.get(\"customer\") or \"\").strip()\n            amount=int(row.get(\"cents\") or \"\")\n            if not name or amount<0: raise ValueError\n            out[name]=out.get(name,0)+amount\n        except (ValueError,TypeError):\n            rejected.append(line)\n    return out,rejected\n",
  "order-api": "from fastapi import FastAPI, Header, HTTPException\nfrom pydantic import BaseModel, StrictInt, Field\n\nclass Order(BaseModel):\n    name: str = Field(min_length=1)\n    quantity: StrictInt = Field(gt=0)\n\ndef create_app():\n    app=FastAPI()\n    orders={}\n    @app.put(\"/orders/{order_id}\")\n    def create(order_id:str, payload:Order, x_owner:str=Header()):\n        key=(x_owner,order_id)\n        body=payload.model_dump()\n        if key in orders and orders[key]!=body: raise HTTPException(409)\n        orders[key]=body\n        return body\n    @app.get(\"/orders/{order_id}\")\n    def read(order_id:str, x_owner:str=Header()):\n        key=(x_owner,order_id)\n        if key not in orders: raise HTTPException(404)\n        return orders[key]\n    return app\n",
  "ml-evaluation": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef train_evaluate():\n    X,y=load_iris(return_X_y=True)\n    X_train,X_test,y_train,y_test=train_test_split(X,y,test_size=.2,random_state=42,stratify=y)\n    model=make_pipeline(StandardScaler(),LogisticRegression(max_iter=500,random_state=42))\n    model.fit(X_train,y_train)\n    preds=model.predict(X_test)\n    return model,X_train,y_test,preds,accuracy_score(y_test,preds)\n",
  "llm-contract": "import json\n\ndef answer(provider,prompt):\n    try:\n        obj=json.loads(provider(prompt))\n    except (TimeoutError,TypeError,ValueError):\n        return None\n    if not isinstance(obj,dict) or obj.get(\"supported\") is not True:\n        return None\n    value=obj.get(\"answer\")\n    return value if isinstance(value,str) and value.strip() else None\n",
  "rag-retrieval": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndef retrieve(query,documents,allowed_ids,k):\n    ids=sorted(set(documents)&set(allowed_ids))\n    if not ids or k<=0: return []\n    vectorizer=TfidfVectorizer()\n    try:\n        matrix=vectorizer.fit_transform([documents[i] for i in ids])\n    except ValueError:\n        return []\n    scores=cosine_similarity(vectorizer.transform([query]),matrix)[0]\n    ranked=sorted(zip(ids,scores),key=lambda row:(-row[1],row[0]))\n    return [i for i,score in ranked if score>0][:k]\n",
  "release-monitor": "import math\n\ndef summarize(events):\n    n=len(events)\n    if not n:return {\"count\":0,\"p95\":None,\"error_rate\":None}\n    latencies=sorted(e[0] for e in events)\n    return {\"count\":n,\"p95\":latencies[math.ceil(.95*n)-1],\"error_rate\":sum(e[1]>=500 for e in events)/n}\n\ndef decision(metrics,security_ok):\n    if security_ok is not True or not metrics[\"count\"]: return \"hold\"\n    if metrics[\"p95\"]>200 or metrics[\"error_rate\"]>.05:return \"rollback\"\n    return \"release\"\n"
};
for(const lab of labs){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ai365-lab-'));
 try{
  fs.writeFileSync(path.join(dir,'test_lab.py'),lab.tests);
  fs.writeFileSync(path.join(dir,'lab.py'),refs[lab.id]);
  const run=cp.spawnSync('python',['-B','-m','unittest','-v','test_lab'],{cwd:dir,encoding:'utf8',timeout:45000});
  assert.equal(run.status,0,lab.id+' '+run.stderr);
  fs.writeFileSync(path.join(dir,'lab.py'),lab.starter);
  const broken=cp.spawnSync('python',['-B','-m','unittest','-v','test_lab'],{cwd:dir,encoding:'utf8',timeout:45000});
  assert.notEqual(broken.status,0,'Starter should not pass: '+lab.id);
  console.log('PASS: '+lab.id+' reference accepted; starter rejected.');
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
