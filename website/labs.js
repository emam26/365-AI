// Local integrated labs: downloadable starter files and executable acceptance tests.
const integratedLabs=[
  {
    "id": "invoice-etl",
    "title": "Validated invoice ETL",
    "topic": 21,
    "minutes": 60,
    "packages": [],
    "goals": [
      "Parse CSV without assuming valid rows.",
      "Aggregate integer cents without floating-point rounding; keep rejected line numbers.",
      "Separate I/O, validation and aggregation."
    ],
    "starter": "import csv\nimport io\n\ndef process(csv_text):\n    \"\"\"Return (totals_by_customer, rejected_line_numbers).\"\"\"\n    raise NotImplementedError\n",
    "tests": "import unittest\nfrom lab import process\n\nclass Contract(unittest.TestCase):\n    def test_valid_and_invalid(self):\n        data=\"customer,cents\\na,100\\na,20\\nb,-1\\n,4\\nc,oops\\n\"\n        self.assertEqual(process(data),({\"a\":120},[4,5,6]))\n    def test_empty(self):\n        self.assertEqual(process(\"customer,cents\\n\"),({},[]))\n    def test_zero_and_whitespace(self):\n        self.assertEqual(process(\"customer,cents\\n a ,0\\na,5\\n\"),({\"a\":5},[]))\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "Process a CSV with headers customer,cents. Customer must be nonempty after trimming, cents must parse as a nonnegative integer. Aggregate valid rows and return 1-based physical row numbers (fixtures have no multiline records)."
  },
  {
    "id": "order-api",
    "title": "FastAPI order API",
    "topic": 35,
    "minutes": 90,
    "packages": [
      "fastapi==0.115.12",
      "httpx==0.28.1"
    ],
    "goals": [
      "Use FastAPI request validation and a strict quantity type.",
      "Store orders using unique owner/order ID pairs; reject conflicts with 409.",
      "Return 404 for another owner's order. Header is a test identity, not production authentication."
    ],
    "starter": "from fastapi import FastAPI\n\ndef create_app():\n    app=FastAPI()\n    # TODO: strict Pydantic model, isolated in-memory store, owner-bound routes.\n    return app\n",
    "tests": "import unittest\nfrom fastapi.testclient import TestClient\nfrom lab import create_app\n\nclass Contract(unittest.TestCase):\n    def setUp(self):\n        self.client=TestClient(create_app())\n        self.owner={\"X-Owner\":\"alice\"}\n    def test_idempotent_and_conflict(self):\n        p={\"name\":\"rice\",\"quantity\":2}\n        for i in range(2):\n            self.assertEqual(self.client.put(\"/orders/1\",json=p,headers=self.owner).status_code,200)\n        self.assertEqual(self.client.put(\"/orders/1\",json={\"name\":\"beans\",\"quantity\":2},headers=self.owner).status_code,409)\n        self.assertEqual(self.client.get(\"/orders/1\",headers=self.owner).json(),p)\n    def test_isolation_and_validation(self):\n        self.client.put(\"/orders/1\",json={\"name\":\"rice\",\"quantity\":2},headers=self.owner)\n        self.assertEqual(self.client.get(\"/orders/1\",headers={\"X-Owner\":\"bob\"}).status_code,404)\n        for qty in [0,True,\"2\"]:\n            self.assertEqual(self.client.put(\"/orders/2\",json={\"name\":\"rice\",\"quantity\":qty},headers=self.owner).status_code,422)\n        self.assertEqual(self.client.get(\"/orders/1\").status_code,422)\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "Expose PUT and GET /orders/{order_id}. X-Owner is required, used only as a synthetic test identity. PUT identical replay returns 200; conflicting body returns 409. Invalid quantity returns 422. Isolate each create_app() store. In-memory only; add database persistence and real authentication as a separate exercise."
  },
  {
    "id": "ml-evaluation",
    "title": "Leakage-safe ML evaluation",
    "topic": 49,
    "minutes": 90,
    "packages": [
      "scikit-learn==1.6.1"
    ],
    "goals": [
      "Use the bundled Iris dataset, no network download.",
      "Split with fixed seed and stratification before training; use a preprocessing pipeline.",
      "Return measured held-out accuracy and predictions, never hardcode the score."
    ],
    "starter": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef train_evaluate():\n    \"\"\"Return (fitted pipeline, X_train, y_test, predictions, accuracy).\"\"\"\n    raise NotImplementedError\n",
    "tests": "import unittest\nimport numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\nfrom lab import train_evaluate\n\nclass Contract(unittest.TestCase):\n    def test_split_and_scaler(self):\n        model,Xtrain,ytest,preds,score=train_evaluate()\n        X,y=load_iris(return_X_y=True)\n        expected,heldout,_,labels=train_test_split(X,y,test_size=.2,random_state=42,stratify=y)\n        self.assertTrue(np.array_equal(Xtrain,expected))\n        self.assertTrue(np.array_equal(ytest,labels))\n        self.assertTrue(np.allclose(model.named_steps[\"standardscaler\"].mean_,expected.mean(axis=0)))\n        self.assertTrue(np.array_equal(preds,model.predict(heldout)))\n        self.assertAlmostEqual(score,accuracy_score(labels,preds))\n        self.assertGreaterEqual(score,.70)\n    def test_repeatable(self):\n        self.assertTrue(np.array_equal(train_evaluate()[3],train_evaluate()[3]))\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "Use train_test_split(test_size=.2, random_state=42, stratify=y). Fit a StandardScaler + LogisticRegression pipeline only on training rows. Return the five values specified in the starter. The test checks train statistics and held-out predictions, not just a high score."
  },
  {
    "id": "llm-contract",
    "title": "Structured LLM service contract",
    "topic": 63,
    "minutes": 60,
    "packages": [],
    "goals": [
      "Inject a fake provider callable; no API keys or network required.",
      "Parse JSON and validate supported/answer types; return an explicit abstention.",
      "Handle provider timeouts without presenting unsupported text."
    ],
    "starter": "import json\n\ndef answer(provider, prompt):\n    \"\"\"Return a nonempty answer or None on malformed, unsupported, or timed-out response.\"\"\"\n    raise NotImplementedError\n",
    "tests": "import unittest\nfrom lab import answer\n\nclass Contract(unittest.TestCase):\n    def test_valid(self):\n        self.assertEqual(answer(lambda p:'{\"supported\":true,\"answer\":\"hello\"}',\"q\"),\"hello\")\n    def test_reject(self):\n        for raw in (\"bad\", \"[]\", '{\"supported\":1,\"answer\":\"yes\"}', '{\"supported\":false,\"answer\":\"yes\"}', '{\"supported\":true,\"answer\":\" \"}', '{\"supported\":true,\"answer\":3}'):\n            self.assertIsNone(answer(lambda p:raw,\"q\"))\n    def test_timeout(self):\n        def timeout(prompt): raise TimeoutError()\n        self.assertIsNone(answer(timeout,\"q\"))\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "A fake provider returns a JSON string or raises TimeoutError. Only accept an object with supported exactly true and answer a nonempty string. Return None otherwise. This tests an orchestration boundary, not LLM reasoning. Later plug in a local model adapter and enforce a real provider timeout."
  },
  {
    "id": "rag-retrieval",
    "title": "Permission-filtered TF-IDF retrieval",
    "topic": 77,
    "minutes": 90,
    "packages": [
      "scikit-learn==1.6.1"
    ],
    "goals": [
      "Filter documents by authorization before fitting vectorizer and ranking.",
      "Use actual TF-IDF similarity; abstain on zero match.",
      "Return permitted evidence IDs, never invent a citation or generate an unsupported answer."
    ],
    "starter": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndef retrieve(query, documents, allowed_ids, k):\n    \"\"\"documents is a mapping of id to text. Return up to k matching IDs.\"\"\"\n    raise NotImplementedError\n",
    "tests": "import unittest\nfrom lab import retrieve\n\nclass Contract(unittest.TestCase):\n    def setUp(self):\n        self.docs={\"secret\":\"refund refund refund\",\"policy\":\"refund policy\",\"other\":\"shipping delivery\"}\n    def test_permissions_and_abstention(self):\n        self.assertEqual(retrieve(\"refund\",self.docs,{\"policy\",\"other\"},2),[\"policy\"])\n        self.assertEqual(retrieve(\"refund\",self.docs,{\"other\"},2),[])\n        self.assertEqual(retrieve(\"unknown\",self.docs,{\"policy\"},2),[])\n        self.assertEqual(retrieve(\"refund\",self.docs,set(),2),[])\n    def test_ties_and_zero_k(self):\n        docs={\"z\":\"same term\",\"a\":\"same term\"}\n        self.assertEqual(retrieve(\"same\",docs,set(docs),1),[\"a\"])\n        self.assertEqual(retrieve(\"same\",docs,set(docs),0),[])\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "Return only positive cosine matches sorted descending, ties by ascending ID. Fit TF-IDF only on allowed documents, return [] when no allowed docs, no vocabulary or no matching term. This is evidence retrieval, not a complete generative RAG or production authorization system."
  },
  {
    "id": "release-monitor",
    "title": "Production monitoring and release gate",
    "topic": 90,
    "minutes": 60,
    "packages": [],
    "goals": [
      "Compute nearest-rank p95 and failure fraction from request events.",
      "Validate empty input and separate denied requests from server failures.",
      "Choose hold/rollback/release from explicit SLO and security checks."
    ],
    "starter": "import math\n\ndef summarize(events):\n    \"\"\"Return {'count':n,'p95':number or None,'error_rate':number or None}.\"\"\"\n    raise NotImplementedError\n\ndef decision(metrics, security_ok):\n    \"\"\"Hold if no data or security is not exactly True; rollback on breach; else release.\"\"\"\n    raise NotImplementedError\n",
    "tests": "import unittest\nfrom lab import summarize,decision\n\nclass Contract(unittest.TestCase):\n    def test_empty(self):\n        self.assertEqual(summarize([]),{\"count\":0,\"p95\":None,\"error_rate\":None})\n        self.assertEqual(decision(summarize([]),True),\"hold\")\n    def test_latency_and_errors(self):\n        self.assertEqual(summarize([(10,200),(20,403),(30,500)]),{\"count\":3,\"p95\":30,\"error_rate\":1/3})\n        self.assertEqual(decision(summarize([(201,200)]),True),\"rollback\")\n        self.assertEqual(decision(summarize([(20,500)]),True),\"rollback\")\n        self.assertEqual(decision(summarize([(200,200)]),True),\"release\")\n        self.assertEqual(decision(summarize([(10,200)]),False),\"hold\")\n\nif __name__ == '__main__': unittest.main()\n",
    "brief": "Events are (latency_ms, HTTP status). Count only 5xx as errors; p95 is nearest rank. Hold if no observations or security is not True, rollback if p95 > 200ms or 5xx fraction > 0.05, else release. Explain why thresholds should be adapted to real traffic and why authorization failures need separate monitoring."
  }
];
