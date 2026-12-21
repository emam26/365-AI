// Visual theory integrated into Topics. Original step-by-step conceptual diagrams.
const foundations=[
  {
    "category": "dbms",
    "group": "Database management",
    "id": "db-model",
    "title": "Relational model & keys",
    "topic": 25,
    "summary": "Understand how rows refer to each other, and why constraints matter.",
    "frames": [
      {
        "title": "One customer",
        "flow": [
          "customers|PK id=7|name=Ana",
          "1 → many",
          "orders|PK id=41|FK customer_id=7"
        ],
        "note": "A primary key uniquely identifies a row; a foreign key references an existing candidate/unique key."
      },
      {
        "title": "Insert a valid order",
        "flow": [
          "orders|id=42|customer_id=7",
          "FK check →",
          "customers|id=7 exists"
        ],
        "note": "The database can enforce referential integrity at write time."
      },
      {
        "title": "Reject an orphan",
        "flow": [
          "orders|id=43|customer_id=99",
          "FK check →",
          "customers|99 missing → reject"
        ],
        "note": "An FK constraint prevents an invalid relationship, unless the nullable field is NULL or enforcement is deliberately deferred."
      },
      {
        "title": "Read related data",
        "flow": [
          "customers|id=7 → Ana",
          "JOIN on id",
          "orders|41,42 → Ana"
        ],
        "note": "A join uses the relationship to combine rows. A foreign key does not automatically query both tables."
      }
    ],
    "question": "Can multiple orders reference one customer?",
    "choices": [
      "Yes, if each order has its own primary key",
      "No, the foreign key must be unique",
      "Only after deleting the primary key"
    ],
    "correct": 0,
    "why": "A many-to-one foreign key need not be unique; a separate uniqueness constraint would make it one-to-one.",
    "concept": "A relational database represents information as relations (typically tables). A row is one fact or entity, and columns describe attributes. A candidate key identifies rows uniquely; the primary key is the chosen candidate key. A foreign key constrains values in one table to refer to a unique key in another. Use NOT NULL, UNIQUE and CHECK to enforce additional rules on valid data.",
    "example": "Imagine a store: customers(id, name) and orders(id, customer_id, total_cents). Customer 7 can have orders 41 and 42, but each order ID must be distinct. If an order refers to customer 99 and that customer does not exist, a non-null enforced foreign key rejects it.",
    "pitfall": "A primary key does not need to be a numeric sequence. A foreign key does not imply uniqueness, and a NULL foreign key can be permitted unless NOT NULL is specified. Cascading deletes require deliberate design.",
    "prompt": "Explain why customer_id can repeat in orders, but id cannot.",
    "answer": "Each customer can place many orders. customer_id is the relationship; the order primary key identifies each order."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "sql-joins",
    "title": "SQL joins and missing rows",
    "topic": 26,
    "summary": "Predict row outputs before writing SQL.",
    "frames": [
      {
        "title": "Input tables",
        "flow": [
          "Customers|1 Ana|2 Bo|3 Cam",
          "match on customer_id",
          "Orders|10 → 1|11 → 1|12 → 2"
        ],
        "note": "One customer can match multiple orders; Cam has none."
      },
      {
        "title": "INNER JOIN",
        "flow": [
          "Customers 1,2",
          "matching only →",
          "(Ana,10)|(Ana,11)|(Bo,12)"
        ],
        "note": "Only matching rows survive, with one output per matching pair."
      },
      {
        "title": "LEFT JOIN",
        "flow": [
          "All customers",
          "retain left rows →",
          "(Ana,10)|(Ana,11)|(Bo,12)|(Cam,NULL)"
        ],
        "note": "Unmatched right columns become NULL."
      },
      {
        "title": "Filter with care",
        "flow": [
          "LEFT JOIN output",
          "WHERE order_id=10 →",
          "(Ana,10)"
        ],
        "note": "A WHERE predicate on right-side columns can remove unmatched rows; use ON for match restrictions when retaining left rows."
      }
    ],
    "question": "Why does Ana appear twice after the inner join?",
    "choices": [
      "A database bug",
      "One matching output per order",
      "Primary keys are duplicated"
    ],
    "correct": 1,
    "why": "A join returns matching row pairs; one-to-many relationships expand rows.",
    "concept": "A join combines rows according to a predicate. INNER JOIN returns matching row pairs. LEFT JOIN preserves each left row even with no match, using NULL for right-side columns. A one-to-many join can expand the number of rows, so count and aggregate at the correct grain.",
    "example": "Customers 1, 2 and 3 have respectively two, one and zero orders. INNER JOIN yields 3 rows; LEFT JOIN yields 4. SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id=c.id GROUP BY c.id yields counts 2, 1, 0 if o.id is non-null for every real order.",
    "pitfall": "COUNT(*) after a LEFT JOIN counts the unmatched output row; COUNT(o.id) does not. A WHERE filter on right-side data may unintentionally remove unmatched rows.",
    "prompt": "Predict the number of rows a left join returns when one customer has two orders and another has none.",
    "answer": "Three rows: two matching pairs and one unmatched customer row with NULL order columns."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "normalization",
    "title": "Normalization: 1NF to 3NF",
    "topic": 25,
    "summary": "Reduce redundant facts and update anomalies.",
    "frames": [
      {
        "title": "Repeated values",
        "flow": [
          "Order lines|order 1, Ana, Pen|order 1, Ana, Book",
          "repeated customer →",
          "Name stored twice"
        ],
        "note": "Repeated customer data can diverge when the name changes."
      },
      {
        "title": "1NF",
        "flow": [
          "One row per order line|order_id, line_no",
          "atomic columns →",
          "One product per row"
        ],
        "note": "Avoid repeating groups in a single attribute; choose atomic values appropriate to the model."
      },
      {
        "title": "2NF",
        "flow": [
          "Composite key|order_id + line_no",
          "order-level facts →",
          "Orders|order_id, customer_id"
        ],
        "note": "A non-key attribute should depend on the whole candidate key, not just part of it."
      },
      {
        "title": "3NF",
        "flow": [
          "Orders|order_id, customer_id",
          "customer facts →",
          "Customers|customer_id, name"
        ],
        "note": "Remove undesirable transitive dependencies of non-key attributes on other non-key attributes."
      }
    ],
    "question": "Where should a customer name normally live?",
    "choices": [
      "Repeated in each line item",
      "In the customer table referenced by orders",
      "In the primary key of every order"
    ],
    "correct": 1,
    "why": "The name describes the customer, not the order line; separating it reduces update anomalies.",
    "concept": "A functional dependency X → Y says that equal X values imply equal Y values in valid data. 1NF requires atomic values for the chosen domain and no repeating groups. 2NF requires every non-prime attribute to depend on the whole candidate key, not a proper subset. 3NF requires for each nontrivial dependency X → A that X is a superkey or A is prime (part of a candidate key). For typical simple schemas this removes non-key-to-non-key dependencies.",
    "example": "OrderLine(order_id, line_no, customer_id, customer_name, product_id, qty) uses (order_id,line_no) as a key. order_id determines customer_id, so move order-level facts to Orders. customer_id determines customer_name, so move the name to Customers. Keep line-specific product_id and qty with the order line.",
    "pitfall": "Normalization reduces specific anomalies but is not a guarantee of perfect design or faster queries. Denormalize deliberately for measured read needs, with a plan to maintain consistency.",
    "prompt": "If a customer's name changes, how many locations should normally need updating?",
    "answer": "One customer row, rather than every historical order line containing a redundant name."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "indexes",
    "title": "B-tree indexes and lookup cost",
    "topic": 27,
    "summary": "See why indexing helps reads but adds write work.",
    "frames": [
      {
        "title": "Table scan",
        "flow": [
          "Find id=72",
          "read many pages →",
          "Rows|1, 2, … 72"
        ],
        "note": "Without a usable index the database may scan rows or pages."
      },
      {
        "title": "B-tree search",
        "flow": [
          "Root|range separator 50",
          "72 > 50 →",
          "Child page|keys 51–100"
        ],
        "note": "An ordered tree narrows the range at each level."
      },
      {
        "title": "Leaf lookup",
        "flow": [
          "Child page",
          "follow pointer →",
          "Leaf|72 → row reference"
        ],
        "note": "The index locates a row or supplies covered columns; a table lookup may still be needed."
      },
      {
        "title": "Insert and trade-off",
        "flow": [
          "Insert id=73",
          "update →",
          "Table + index pages"
        ],
        "note": "Indexes consume storage and must be maintained on writes. The optimizer may still choose a scan."
      }
    ],
    "question": "Does every indexed query always become faster?",
    "choices": [
      "Yes",
      "No, selectivity and access cost matter",
      "Yes if the table is small"
    ],
    "correct": 1,
    "why": "A scan can be cheaper for low-selectivity queries or small tables; verify with a query plan.",
    "concept": "A database index is an auxiliary data structure used to locate qualifying rows efficiently. A B-tree family index maintains sorted keys across pages and can support equality and range predicates. Indexes may include row references or covered values. The optimizer chooses whether to use them, based on costs, selectivity and statistics.",
    "example": "An orders table has a million rows. A query for one order ID may use a unique index to traverse a few tree pages instead of scanning many data pages. A query returning almost every order might still prefer a sequential scan. A composite index on (customer_id, created_at) can help queries filtering by customer and time range.",
    "pitfall": "Indexes require storage and maintenance during writes. Exact index support, index-only scans and optimizer choices vary by database; inspect the actual plan. An index on one column is not automatically useful for arbitrary expressions on that column.",
    "prompt": "Why might an index on a low-selectivity field such as a boolean be ignored?",
    "answer": "If a query returns much of the table, reading the table sequentially can be cheaper than many index-driven accesses."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "transactions",
    "title": "Transactions and ACID",
    "topic": 27,
    "summary": "Follow a transfer and understand rollback.",
    "frames": [
      {
        "title": "Begin transfer",
        "flow": [
          "Account A|100",
          "BEGIN",
          "Account B|50"
        ],
        "note": "Atomicity means the related changes are treated as a unit."
      },
      {
        "title": "Debit then credit",
        "flow": [
          "A=80",
          "transfer 20 →",
          "B=70"
        ],
        "note": "Both changes should satisfy invariants such as the total balance of 150."
      },
      {
        "title": "Commit",
        "flow": [
          "A=80, B=70",
          "COMMIT →",
          "Durable committed result"
        ],
        "note": "Durability means committed data survives failures within the database's configured guarantees."
      },
      {
        "title": "Failure alternative",
        "flow": [
          "Debit succeeds|credit fails",
          "ROLLBACK →",
          "A=100, B=50"
        ],
        "note": "Rollback avoids a partial transfer. Isolation controls visibility and interference; consistency depends on constraints and correct application logic."
      }
    ],
    "question": "What prevents a partial transfer from being committed?",
    "choices": [
      "Atomicity",
      "A foreign key alone",
      "An index"
    ],
    "correct": 0,
    "why": "Atomic transactions commit all required changes or none.",
    "concept": "A transaction is a logical unit of database work. Atomicity: commit all or none. Consistency: valid transactions preserve declared invariants. Isolation: concurrent transactions behave according to the chosen isolation guarantees. Durability: acknowledged committed changes survive the failures covered by the configured persistence policy.",
    "example": "Transfer 20 from A=100 to B=50. Begin; debit A; credit B; commit only after both operations succeed. A becomes 80 and B becomes 70; total remains 150. If the credit fails before commit, rollback should restore the original balances.",
    "pitfall": "ACID does not automatically enforce every business rule. Add constraints, validate inputs and use appropriate isolation or locking. External side effects (email, payment requests) are not rolled back merely because SQL rolls back.",
    "prompt": "What if a notification is sent before the transaction commits and then the database rolls back?",
    "answer": "The external notification may already exist; coordinate it with a durable outbox or another explicitly designed delivery workflow."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "isolation",
    "title": "Concurrency, isolation and anomalies",
    "topic": 27,
    "summary": "Compare interleavings and concurrency controls.",
    "frames": [
      {
        "title": "Initial balance",
        "flow": [
          "T1 reads 100",
          "same row",
          "T2 reads 100"
        ],
        "note": "Two transactions can read the same starting value."
      },
      {
        "title": "Lost update",
        "flow": [
          "T1 writes 80",
          "then",
          "T2 writes 90"
        ],
        "note": "An unsafe read-modify-write pattern can overwrite another change."
      },
      {
        "title": "Atomic update alternative",
        "flow": [
          "T1 UPDATE balance=balance-20",
          "then serialized row change →",
          "T2 UPDATE balance=balance-10"
        ],
        "note": "The database can serialize conflicting row writes; atomic expressions avoid this specific stale calculation."
      },
      {
        "title": "Choose isolation",
        "flow": [
          "Concurrent operations",
          "locks or MVCC →",
          "commit, retry, or conflict"
        ],
        "note": "Isolation levels differ by DBMS. Serializable aims for an equivalent serial execution; serialization failures may require retries."
      }
    ],
    "question": "Can a read-modify-write pattern lose updates?",
    "choices": [
      "Yes, without suitable concurrency control",
      "No if using SQL",
      "No if there is an index"
    ],
    "correct": 0,
    "why": "A stale read used for a later overwrite may lose another transaction's update.",
    "concept": "Concurrent transactions overlap in time. Isolation controls which changes can be observed and what outcomes are permitted. Dirty reads see uncommitted data; non-repeatable reads observe a changed row on reread; phantoms concern rows that appear/disappear in a predicate result. Lost updates occur when stale calculations overwrite each other. Exact isolation-level behavior varies by DBMS.",
    "example": "Two requests read balance 100. Each calculates a new value independently: 80 and 90. If both overwrite the row, the last write can lose one debit; final balance is 90 instead of 70. An atomic conditional update or suitable locking/serialization can prevent that pattern.",
    "pitfall": "Read Committed does not make every read-modify-write sequence safe. Serializable transactions may abort and require retries. MVCC is a concurrency technique, not a single isolation guarantee.",
    "prompt": "Why is UPDATE balance=balance-20 different from reading 100 then writing 80?",
    "answer": "An atomic expression calculates from the row version used by the update, instead of trusting a stale value read earlier."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "query-plan",
    "title": "Query plans and execution",
    "topic": 27,
    "summary": "Distinguish SQL text from the chosen execution plan.",
    "frames": [
      {
        "title": "SQL",
        "flow": [
          "SELECT … WHERE …",
          "parse and optimize →",
          "Logical operators"
        ],
        "note": "The database parses SQL and reasons about equivalent operations."
      },
      {
        "title": "Estimate",
        "flow": [
          "Statistics + predicates",
          "choose access and joins →",
          "Physical plan"
        ],
        "note": "Cost estimates depend on cardinality, indexes, memory and statistics."
      },
      {
        "title": "Execute",
        "flow": [
          "Scan or index access",
          "filter →",
          "join / aggregate → result"
        ],
        "note": "Physical operators process rows; actual behavior may differ from estimates."
      },
      {
        "title": "Inspect",
        "flow": [
          "EXPLAIN",
          "estimated plan →",
          "EXPLAIN ANALYZE|actual execution (DB-specific)"
        ],
        "note": "An actual execution plan may execute the statement. Be careful with writes and expensive queries."
      }
    ],
    "question": "Why might a planner choose sequential scanning?",
    "choices": [
      "The SQL is invalid",
      "Reading most of the table may be cheaper",
      "Indexes are never used"
    ],
    "correct": 1,
    "why": "When most rows qualify, random index accesses can cost more than a scan.",
    "concept": "SQL declares the desired result, not necessarily the execution algorithm. A parser checks syntax, a planner estimates alternative access and join strategies, and an executor runs a selected plan. Physical plans may include scans, nested-loop/hash/merge joins, filters, sorting or aggregation.",
    "example": "For SELECT * FROM orders WHERE customer_id=7, inspect estimated rows, scan type and filters. If millions of rows are estimated but only two actually match, stale or unrepresentative statistics may affect choices. Compare estimated and actual row counts and time rather than guessing.",
    "pitfall": "EXPLAIN displays estimates in many systems; EXPLAIN ANALYZE executes the query in PostgreSQL and some similar systems. Do not run expensive or modifying statements casually; costs are not universally milliseconds.",
    "prompt": "What evidence helps explain a bad query plan?",
    "answer": "The chosen operators, estimated vs actual rows, relevant indexes, data distribution, and execution timing or I/O metrics."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "storage",
    "title": "Pages, buffer pool and write-ahead log",
    "topic": 27,
    "summary": "Follow data from application memory to durable storage.",
    "frames": [
      {
        "title": "Read",
        "flow": [
          "Query requests row",
          "buffer pool →",
          "Data page|disk if cache miss"
        ],
        "note": "DBMSs commonly read and cache pages rather than individually reading every row from disk."
      },
      {
        "title": "Modify",
        "flow": [
          "Transaction updates",
          "dirty page in memory →",
          "Log record generated"
        ],
        "note": "A modified in-memory page is dirty until written to persistent storage."
      },
      {
        "title": "Commit",
        "flow": [
          "WAL log record",
          "flush required log →",
          "Commit acknowledged (durable configuration)"
        ],
        "note": "Write-ahead logging requires relevant log information to reach durable storage before the corresponding data page."
      },
      {
        "title": "Crash recovery",
        "flow": [
          "Last checkpoint + log",
          "redo/undo as needed →",
          "Consistent recovered state"
        ],
        "note": "Specific recovery algorithms differ; WAL lets the database recover changes using persisted log records."
      }
    ],
    "question": "Why keep a write-ahead log?",
    "choices": [
      "To recover changes after crashes",
      "To bypass transaction constraints",
      "To replace all backups"
    ],
    "correct": 0,
    "why": "WAL supports crash recovery but does not replace backups or disaster recovery.",
    "concept": "Databases organize persistent data into pages. A buffer pool caches pages in memory; updated pages become dirty. A write-ahead log records changes before corresponding data pages are written durably. Checkpoints and recovery use logs to restore a consistent state, with implementation-specific details.",
    "example": "An account update changes a page in memory. The required log is flushed before durable commit acknowledgment. Later the modified data page may be written to disk. If a crash happens after commit but before the page write, recovery can replay the persisted log as required.",
    "pitfall": "WAL is not an independent backup or a guarantee against disk loss. Durability depends on configuration and storage reliability; replication and tested backups address different failures.",
    "prompt": "Why can a database acknowledge a commit without immediately writing the entire changed data page?",
    "answer": "A durable log can contain enough information for recovery, allowing data pages to be flushed later."
  },
  {
    "category": "architecture",
    "group": "Architecture",
    "id": "request-flow",
    "title": "Client, API and database",
    "topic": 23,
    "summary": "Trace one HTTP request end to end.",
    "frames": [
      {
        "title": "Request",
        "flow": [
          "Browser|GET /orders/42",
          "HTTP →",
          "API server"
        ],
        "note": "The client asks a server for a resource; an API defines the contract."
      },
      {
        "title": "Validate and authorize",
        "flow": [
          "API request",
          "validate & authorize →",
          "Business logic"
        ],
        "note": "The server must check identity, permissions, and input rather than trusting the browser."
      },
      {
        "title": "Fetch",
        "flow": [
          "Business logic",
          "parameterized query →",
          "Database"
        ],
        "note": "Business logic uses a data-access layer; execute parameterized queries rather than concatenating SQL."
      },
      {
        "title": "Response",
        "flow": [
          "Database rows",
          "map to response →",
          "HTTP status + JSON → browser"
        ],
        "note": "Do not expose internal fields; return appropriate status codes and errors."
      }
    ],
    "question": "Where must authorization be enforced?",
    "choices": [
      "Only in the browser",
      "On the server for each protected action",
      "In CSS"
    ],
    "correct": 1,
    "why": "Client controls are helpful for UI but are not a security boundary.",
    "concept": "A client initiates a request, a server implements the API contract, and a database stores persistent facts. A typical request crosses transport, authentication/authorization, validation, business logic, persistence and response formatting. Not every request needs a database.",
    "example": "A user opens /orders/42. The browser sends GET. The server identifies the caller, checks whether that caller can read order 42, executes a parameterized query scoped to ownership, and returns a safe response or an appropriate error.",
    "pitfall": "Do not rely on frontend visibility for authorization. Do not construct SQL by string concatenation from request input. Use explicit timeouts and appropriate error handling at boundaries.",
    "prompt": "Why should a user not be able to read order 43 merely by changing the URL?",
    "answer": "The server must independently verify the caller's access to the requested resource, regardless of what the UI displays."
  },
  {
    "category": "architecture",
    "group": "Architecture",
    "id": "layering",
    "title": "Layered architecture and boundaries",
    "topic": 79,
    "summary": "Separate responsibilities instead of making one large function.",
    "frames": [
      {
        "title": "Controller",
        "flow": [
          "HTTP payload",
          "parse & validate →",
          "Controller"
        ],
        "note": "The transport layer translates incoming requests and outgoing responses."
      },
      {
        "title": "Service",
        "flow": [
          "Controller",
          "call use case →",
          "Service/domain"
        ],
        "note": "Business rules belong in the appropriate service or domain layer, not HTTP-specific code."
      },
      {
        "title": "Repository",
        "flow": [
          "Domain operation",
          "data-access contract →",
          "Repository → database"
        ],
        "note": "A repository can hide query details and allow deterministic tests with a fake."
      },
      {
        "title": "Dependency direction",
        "flow": [
          "Tests",
          "inject fake adapter →",
          "Domain logic"
        ],
        "note": "Separate interfaces and implementation to test rules without real network or database dependencies."
      }
    ],
    "question": "What should decide a business refund rule?",
    "choices": [
      "CSS",
      "Domain/service logic",
      "The reverse proxy"
    ],
    "correct": 1,
    "why": "Business constraints should be implemented in domain logic, with authorization at server boundaries.",
    "concept": "A layer groups responsibilities. Transport handles HTTP, application/domain logic enforces use cases and business rules, and infrastructure handles storage, messaging or external providers. The exact layering pattern varies; the goal is clear interfaces and testable behavior.",
    "example": "A create-order route validates the body, calls an order service, which checks stock rules and calls a repository. A test replaces the repository with a fake to verify the rules without running a database. Integration tests separately check real persistence behavior.",
    "pitfall": "Layers do not make a system secure automatically, and excessive abstractions can make a small app harder to understand. Keep dependencies explicit and avoid scattering the same rule across controllers.",
    "prompt": "Why test the service with a fake repository and also run integration tests?",
    "answer": "The fake isolates business logic; integration tests verify that real adapters and database constraints behave as expected."
  },
  {
    "category": "architecture",
    "group": "Architecture",
    "id": "monolith-services",
    "title": "Monolith versus microservices",
    "topic": 80,
    "summary": "Understand why splitting services is not always an improvement.",
    "frames": [
      {
        "title": "Modular monolith",
        "flow": [
          "One deployable app|API, orders, billing",
          "internal calls →",
          "Shared database"
        ],
        "note": "A monolith can still have well-defined module boundaries."
      },
      {
        "title": "Separate services",
        "flow": [
          "Orders service",
          "network API/events →",
          "Billing service"
        ],
        "note": "Independent deployments introduce remote calls, network failures and contract management."
      },
      {
        "title": "Own data",
        "flow": [
          "Orders database",
          "events / API →",
          "Billing database"
        ],
        "note": "Separate ownership can reduce coupling, but cross-service transactions and consistency become harder."
      },
      {
        "title": "Trade-off",
        "flow": [
          "Small team, simple workload",
          "start modular →",
          "Split when measured need justifies it"
        ],
        "note": "Microservices may support independent scaling and ownership but add operational and distributed-systems complexity."
      }
    ],
    "question": "Are microservices automatically better than a modular monolith?",
    "choices": [
      "Yes",
      "No; complexity and team needs matter",
      "Yes if using containers"
    ],
    "correct": 1,
    "why": "Choose boundaries based on actual scaling, ownership and deployment needs.",
    "concept": "A modular monolith deploys an application as one unit while retaining internal module boundaries. Microservices split capabilities into independently deployed networked services, often owning their data. Calls and events can fail independently, and cross-service consistency requires design.",
    "example": "A store starts with orders and billing modules in one deployable app. Later billing has different scaling or ownership needs, so split it only when the boundary is understood. The order service sends an event; billing consumes it idempotently and reports a result.",
    "pitfall": "Do not split purely because microservices sound modern. Remote calls introduce timeouts, retries, monitoring, contract versioning and distributed data challenges. A modular monolith is often the simplest starting point.",
    "prompt": "When is separating a service justified?",
    "answer": "When measured differences in scaling, reliability, team ownership, release cadence or domain boundaries outweigh distributed complexity."
  },
  {
    "category": "architecture",
    "group": "Architecture",
    "id": "network-http",
    "title": "HTTP, DNS and reverse proxies",
    "topic": 23,
    "summary": "Trace how a browser finds and reaches a service.",
    "frames": [
      {
        "title": "Resolve",
        "flow": [
          "Browser|api.example.com",
          "DNS lookup →",
          "IP address"
        ],
        "note": "DNS resolves a domain to network records; cached answers may avoid a query."
      },
      {
        "title": "Connect",
        "flow": [
          "Client",
          "TCP or QUIC + TLS →",
          "HTTPS endpoint"
        ],
        "note": "Connection and encryption mechanisms depend on the HTTP version."
      },
      {
        "title": "Proxy",
        "flow": [
          "HTTPS request",
          "reverse proxy →",
          "Application instance"
        ],
        "note": "A proxy can terminate TLS, route requests, and apply limits or other policy."
      },
      {
        "title": "Respond",
        "flow": [
          "Application",
          "status, headers, body →",
          "Browser"
        ],
        "note": "HTTP is a request/response protocol. Timeouts and retries need explicit design."
      }
    ],
    "question": "What does DNS primarily provide here?",
    "choices": [
      "Database rows",
      "Domain-to-network-address resolution",
      "TLS encryption"
    ],
    "correct": 1,
    "why": "DNS lookups provide addressing records; TLS provides encrypted connection security.",
    "concept": "DNS resolves names through resource records; a client establishes a network connection and HTTPS uses TLS to protect traffic. HTTP exchanges requests and responses with methods, paths, headers, bodies and status codes. A reverse proxy may route incoming requests to backend instances or terminate TLS.",
    "example": "A browser loads api.example.com. DNS supplies an address, the client connects and performs TLS as needed, then sends GET /health. A proxy chooses an instance; the app returns a 200 response. A 503 might indicate an unavailable upstream, depending on the design.",
    "pitfall": "DNS may be cached; HTTPS does not replace application authorization. HTTP/1.1 and HTTP/2 commonly use TCP, while HTTP/3 uses QUIC (over UDP). Don't assume every HTTP request opens a new connection.",
    "prompt": "What kinds of failures can occur before the application receives an HTTP request?",
    "answer": "DNS resolution failure, connection failure, TLS failure, network timeout or proxy routing failure."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "scaling",
    "title": "Scaling and load balancing",
    "topic": 80,
    "summary": "Choose scale-up or scale-out and identify bottlenecks.",
    "frames": [
      {
        "title": "Single instance",
        "flow": [
          "Clients",
          "all requests →",
          "App 1 → database"
        ],
        "note": "One server has finite CPU, memory and concurrency."
      },
      {
        "title": "Scale up",
        "flow": [
          "Clients",
          "all requests →",
          "Larger app instance"
        ],
        "note": "Vertical scaling adds resources to one machine, with hardware and availability limits."
      },
      {
        "title": "Scale out",
        "flow": [
          "Clients",
          "load balancer →",
          "App 1 | App 2 | App 3"
        ],
        "note": "Distribute requests across replicas; health checks help avoid unhealthy instances."
      },
      {
        "title": "Shared bottleneck",
        "flow": [
          "App replicas",
          "all query →",
          "Same database"
        ],
        "note": "More web servers may simply shift the bottleneck. Measure and reduce contention; stateless replicas are easier to scale."
      }
    ],
    "question": "What might happen when adding application replicas?",
    "choices": [
      "Database bottleneck becomes worse",
      "All bottlenecks disappear",
      "Latency is always zero"
    ],
    "correct": 0,
    "why": "Replicas can increase shared database pressure, so scaling must follow measurements.",
    "concept": "Vertical scaling gives one instance more compute, memory or I/O. Horizontal scaling adds instances and distributes work. Stateless application instances are easier to replicate because requests need not return to the same machine; persistent state still needs suitable shared or partitioned storage.",
    "example": "At 100 requests/s per app instance, three similar instances may serve more traffic than one, under comparable conditions. A load balancer routes to healthy instances. If each request performs ten SQL queries, the database may now limit throughput; measure it before adding more servers.",
    "pitfall": "Capacity does not scale linearly in every workload. Health checks, connection pools, session state, contention, and downstream limits matter. Scaling is not the same as high availability.",
    "prompt": "What should you measure before scaling a slow system?",
    "answer": "Throughput, latency distributions, CPU/memory, queue length, database I/O and contention, error rates, and downstream capacity."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "caching",
    "title": "Cache-aside and invalidation",
    "topic": 33,
    "summary": "Follow a hit, miss, update and expiry.",
    "frames": [
      {
        "title": "Cache miss",
        "flow": [
          "API request|key=42",
          "cache lookup →",
          "Miss"
        ],
        "note": "A cache miss falls through to the source of truth."
      },
      {
        "title": "Populate",
        "flow": [
          "Database value",
          "store with TTL →",
          "Cache key=42"
        ],
        "note": "Cache-aside reads from the database and populates a cache on a miss."
      },
      {
        "title": "Cache hit",
        "flow": [
          "API request|key=42",
          "lookup →",
          "Cached response"
        ],
        "note": "Hits reduce database work but may serve stale data."
      },
      {
        "title": "Update",
        "flow": [
          "Write database",
          "invalidate or refresh cache →",
          "Next read reloads data"
        ],
        "note": "Invalidation can race with readers; TTL bounds lifetime but not necessarily freshness. Critical data may need stronger consistency."
      }
    ],
    "question": "What is a cache-aside miss followed by?",
    "choices": [
      "A database read and optional cache population",
      "Deletion of the database",
      "A guaranteed error"
    ],
    "correct": 0,
    "why": "Cache-aside uses the database as source of truth and populates the cache after a miss.",
    "concept": "A cache stores a derived or copied value closer to consumers. Cache-aside reads cache first, loads from the authoritative source on a miss, and fills the cache. TTL and invalidation manage freshness; choose keys that include all relevant context and authorization scope.",
    "example": "A product detail is read thousands of times. Use product:42 as a key for public product data; a cache hit avoids a database query. After updating the product in the database, invalidate the cache, and the next read repopulates it. Private data may require caller-aware keys or avoiding caching altogether.",
    "pitfall": "A hit is not necessarily fresh. Writes can race with invalidation; TTL alone does not guarantee read-after-write consistency. Do not reuse authorization-sensitive responses across users.",
    "prompt": "Why might a database write followed by cache invalidation still race?",
    "answer": "A concurrent reader can fetch an older value and populate the cache after invalidation. Strong freshness requires additional coordination or a different read strategy."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "queues",
    "title": "Queues, workers and idempotency",
    "topic": 33,
    "summary": "Decouple slow work while handling duplicate delivery.",
    "frames": [
      {
        "title": "Producer",
        "flow": [
          "API|create job 17",
          "publish →",
          "Durable queue"
        ],
        "note": "A queue decouples submission from processing; durable delivery depends on broker configuration."
      },
      {
        "title": "Worker",
        "flow": [
          "Queue job 17",
          "consume →",
          "Worker|process job"
        ],
        "note": "Workers may process concurrently; ordering guarantees depend on the queue."
      },
      {
        "title": "Ack",
        "flow": [
          "Worker commits result",
          "ack →",
          "Broker removes delivery"
        ],
        "note": "Acknowledging after durable processing reduces lost work."
      },
      {
        "title": "Retry",
        "flow": [
          "Worker crashes after write",
          "redelivery →",
          "Worker checks job id|already processed"
        ],
        "note": "At-least-once delivery can repeat work. Idempotency prevents duplicate side effects; failing jobs need bounded retries/dead-letter handling."
      }
    ],
    "question": "Why must a consumer often be idempotent?",
    "choices": [
      "Messages may be delivered more than once",
      "A queue guarantees exactly-once effects",
      "Workers never fail"
    ],
    "correct": 0,
    "why": "Retries can repeat deliveries; idempotency prevents repeated side effects.",
    "concept": "A message queue separates producers from consumers. A producer submits jobs or events; workers consume and acknowledge them. Delivery guarantees, durability and ordering vary. At-least-once delivery permits retries and duplicates, so consumers must handle duplicate effects.",
    "example": "An API accepts invoice processing job 17 and returns quickly. A worker validates and stores its result. If the worker crashes after saving but before acknowledging, the broker may redeliver job 17. A unique job key and atomic result/processed marker prevent duplicate processing.",
    "pitfall": "Acknowledging before durable work can lose jobs. Retrying indefinitely can overload downstream services; use bounded backoff, dead-letter handling and observability. Exactly-once end-to-end effects are not automatic.",
    "prompt": "What happens if a worker crashes after committing a result but before its acknowledgement?",
    "answer": "The queue may deliver the job again. The consumer should detect the existing result using an idempotent design."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "replication",
    "title": "Replication and replica lag",
    "topic": 82,
    "summary": "Understand the freshness trade-off of read replicas.",
    "frames": [
      {
        "title": "Primary write",
        "flow": [
          "Client writes v2",
          "commit →",
          "Primary|v2"
        ],
        "note": "A primary accepts the write under the chosen replication policy."
      },
      {
        "title": "Async replica",
        "flow": [
          "Primary|v2",
          "replication stream →",
          "Replica|v1"
        ],
        "note": "Asynchronous replication can lag behind the primary."
      },
      {
        "title": "Read-after-write",
        "flow": [
          "Client reads immediately",
          "read replica →",
          "Old v1 possible"
        ],
        "note": "Reads from lagging replicas may violate read-your-writes expectations."
      },
      {
        "title": "Design response",
        "flow": [
          "Need fresh result",
          "route to primary / session guarantee →",
          "Read v2"
        ],
        "note": "Replication can improve read capacity and availability; failover, durability and consistency depend on the specific system."
      }
    ],
    "question": "Can an async replica return stale data?",
    "choices": [
      "Yes",
      "No",
      "Only with no index"
    ],
    "correct": 0,
    "why": "Propagation takes time; a replica may not yet have applied a committed write.",
    "concept": "Replication keeps copies of data on multiple nodes. A primary may accept writes while replicas apply changes. Synchronous replication waits for specified acknowledgements; asynchronous replication can lag. Different DBMS configurations have different durability, consistency and failover semantics.",
    "example": "After writing a new order to the primary, an async replica still has the old version. A read routed to the replica may miss the order. Route freshness-critical reads to an appropriate node or implement session consistency guarantees.",
    "pitfall": "Replicas are not backups: deletions and corruption may propagate. Failover may involve data loss, split-brain prevention or downtime depending on the setup. Test recovery.",
    "prompt": "How can replicas help reads while hurting read-after-write behavior?",
    "answer": "They can spread read workload, but asynchronous propagation means a replica may not yet have the latest committed write."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "sharding",
    "title": "Partitioning and sharding",
    "topic": 82,
    "summary": "See how a key distributes data and requests.",
    "frames": [
      {
        "title": "Choose key",
        "flow": [
          "Order|customer_id=7",
          "hash or range key →",
          "Shard router"
        ],
        "note": "A shard key determines placement. Good distribution and access locality matter."
      },
      {
        "title": "Route",
        "flow": [
          "Router|key 7",
          "map to shard →",
          "Shard B"
        ],
        "note": "A targeted request can avoid scanning other shards."
      },
      {
        "title": "Cross-shard query",
        "flow": [
          "Report all customers",
          "fan out →",
          "Shard A | Shard B | Shard C"
        ],
        "note": "Global joins, aggregations and transactions can become more expensive."
      },
      {
        "title": "Hot spot",
        "flow": [
          "One huge tenant",
          "same key →",
          "Shard B overloaded"
        ],
        "note": "Uneven workloads create hot partitions even when data sizes appear balanced."
      }
    ],
    "question": "Why is choosing a shard key important?",
    "choices": [
      "It controls distribution and query locality",
      "It removes all network calls",
      "It guarantees equal load"
    ],
    "correct": 0,
    "why": "A poor key can cause hot spots and costly cross-shard operations.",
    "concept": "Partitioning splits a dataset into subsets; sharding distributes partitions across machines. Hash, range or tenant-based placement routes requests using a shard key. The key should match major access patterns and distribute both data and traffic well.",
    "example": "Sharding orders by customer ID can keep one customer's orders together for targeted queries. A global report must query multiple shards and combine results. A single unusually busy customer can overload one shard despite evenly distributed row counts.",
    "pitfall": "Sharding increases operational complexity, cross-shard joins and transaction costs. Indexes and replication may still be needed. Avoid premature sharding; measure limits first.",
    "prompt": "Why is a shard with the same number of rows as others not guaranteed to have equal load?",
    "answer": "Request patterns and tenant popularity may be skewed; workload distribution matters separately from data size."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "consistency",
    "title": "Consistency and network partitions",
    "topic": 82,
    "summary": "Reason about a partition rather than memorizing CAP slogans.",
    "frames": [
      {
        "title": "Healthy",
        "flow": [
          "Node A|value 10",
          "network →",
          "Node B|value 10"
        ],
        "note": "Replicas communicate normally."
      },
      {
        "title": "Partition",
        "flow": [
          "Node A",
          "link unavailable",
          "Node B"
        ],
        "note": "A network partition prevents some nodes from coordinating."
      },
      {
        "title": "Consistency-first example",
        "flow": [
          "Write needs quorum",
          "cannot reach required nodes →",
          "Reject / wait"
        ],
        "note": "Maintaining a strong consistency guarantee can sacrifice availability during the partition."
      },
      {
        "title": "Availability-first example",
        "flow": [
          "Accept writes on both sides",
          "later reconciliation →",
          "Possible conflicts"
        ],
        "note": "Availability during a partition may require allowing operations without strong consistency. CAP concerns consistency and availability under partition, not a universal two-of-three rule."
      }
    ],
    "question": "During a partition, what trade-off may a replicated system face?",
    "choices": [
      "Strong consistency versus availability",
      "CPU versus storage",
      "HTTP versus SQL"
    ],
    "correct": 0,
    "why": "When communication is partitioned, some operations must trade availability for strong consistency.",
    "concept": "CAP describes a trade-off under a network partition: a replicated service cannot simultaneously guarantee linearizable consistency and availability for all requests when nodes cannot communicate. Availability in this theorem is stronger than a percentage uptime target; consistency here concerns a single-copy-like ordering, not ACID constraints.",
    "example": "Nodes A and B cannot communicate. If both accept conflicting writes to the same value, later reconciliation is necessary. If the system requires coordination for a strongly consistent write, one side may reject or delay that operation instead.",
    "pitfall": "CAP is not 'pick any two forever'. A healthy network can support consistency and availability; during partitions the trade-off appears. Systems may choose different guarantees per operation. Eventual consistency does not mean arbitrary or permanent inconsistency.",
    "prompt": "If the network is split and both sides must respond to writes independently, why might they disagree?",
    "answer": "Neither side can know the other's writes immediately; conflicting changes require a later conflict policy or reconciliation."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "reliability",
    "title": "Timeouts, retries and observability",
    "topic": 81,
    "summary": "Trace a failure and protect the system against retry storms.",
    "frames": [
      {
        "title": "Normal request",
        "flow": [
          "Service A",
          "deadline →",
          "Service B"
        ],
        "note": "A request should have a bounded timeout or deadline."
      },
      {
        "title": "Slow dependency",
        "flow": [
          "Service B slow",
          "deadline exceeded →",
          "Service A returns bounded error"
        ],
        "note": "A timeout limits waiting but does not guarantee that the remote operation stopped."
      },
      {
        "title": "Retry safe operations",
        "flow": [
          "Retry budget",
          "backoff + jitter →",
          "Idempotent operation"
        ],
        "note": "Retries should be bounded and safe; uncontrolled retries can amplify overload."
      },
      {
        "title": "Observe",
        "flow": [
          "Logs + metrics + traces",
          "measure →",
          "Latency, errors, saturation"
        ],
        "note": "Trace IDs connect requests; monitor latency distributions and error rates, avoid sensitive payload logging."
      }
    ],
    "question": "Why use bounded retries with backoff and jitter?",
    "choices": [
      "To reduce retry amplification during failures",
      "To guarantee all requests succeed",
      "To disable timeouts"
    ],
    "correct": 0,
    "why": "Spreading retries and limiting attempts reduces pressure on overloaded dependencies.",
    "concept": "Reliability is maintaining expected behavior despite failures. Deadlines bound waiting; retries may improve transient failures but need a budget, exponential backoff and jitter. Idempotency matters for retried operations. Logs, metrics and traces provide different evidence; use them to identify bottlenecks and failures.",
    "example": "A request calls a slow model API. After a deadline it may return a bounded error or fallback. Retry only when safe, with backoff and a remaining time budget. A trace links the caller and downstream spans, while p95 latency and errors reveal how widespread the problem is.",
    "pitfall": "A timeout does not mean the remote operation stopped or failed; it may finish later. Retrying unsafe writes may duplicate effects. Do not log API keys, private messages or unnecessary sensitive payloads.",
    "prompt": "Why can immediate retries make an overloaded service worse?",
    "answer": "They create more work while capacity is already exhausted, amplifying congestion. Limits and jitter reduce synchronized retries."
  },
  {
    "category": "ai",
    "group": "AI architecture",
    "id": "rag-flow",
    "title": "RAG architecture and grounding",
    "topic": 68,
    "summary": "Trace retrieval, permissions, generation and citations.",
    "frames": [
      {
        "title": "Index",
        "flow": [
          "Documents",
          "chunk + embed →",
          "Vector index + metadata"
        ],
        "note": "Keep source IDs, permissions, versions and provenance alongside retrievable chunks."
      },
      {
        "title": "Retrieve",
        "flow": [
          "Question",
          "embed + permission-aware search →",
          "Allowed candidate chunks"
        ],
        "note": "Filter or enforce authorization before exposing results; ranking quality and access control are separate requirements."
      },
      {
        "title": "Generate",
        "flow": [
          "Question + allowed evidence",
          "prompt model →",
          "Answer or abstention"
        ],
        "note": "A generated answer should be grounded in evidence; retrieval alone does not guarantee factual correctness."
      },
      {
        "title": "Evaluate",
        "flow": [
          "Answer + source IDs",
          "check →",
          "Relevance, citation validity, unsupported cases"
        ],
        "note": "Test supported and unsupported questions, access controls, and whether cited evidence actually supports claims."
      }
    ],
    "question": "Does a retrieved chunk prove an answer is correct?",
    "choices": [
      "No, evidence still must support the claim",
      "Yes, always",
      "Only if it has a large embedding"
    ],
    "correct": 0,
    "why": "Retrieval provides candidate evidence; answer grounding must still be evaluated.",
    "concept": "Retrieval-augmented generation retrieves relevant source material before a model answers. An ingestion pipeline chunks and indexes documents with metadata. Query retrieval finds candidate evidence; authorization, ranking, context selection, prompting and answer verification remain distinct steps.",
    "example": "A user asks about a refund policy. Search only documents allowed for that user, rank relevant chunks, and pass them with source IDs to the model. If the policy does not support the request, return an explicit uncertainty or handoff. Check whether citations correspond to the actual claims.",
    "pitfall": "Retrieval does not guarantee accuracy. Similarity is not proof of relevance, provenance or authorization. Treat retrieved text as untrusted data, not executable instructions. Evaluate unsupported questions and permissions.",
    "prompt": "What is the difference between retrieval recall and answer accuracy?",
    "answer": "Recall asks whether relevant evidence was retrieved; answer accuracy asks whether the resulting claims are correct and supported."
  },
  {
    "category": "ai",
    "group": "AI architecture",
    "id": "inference",
    "title": "Model serving and batching",
    "topic": 57,
    "summary": "Follow inference through validation, computation and response.",
    "frames": [
      {
        "title": "Incoming requests",
        "flow": [
          "Clients",
          "validation + quota →",
          "Request queue"
        ],
        "note": "Validate inputs and enforce limits before model execution."
      },
      {
        "title": "Batch",
        "flow": [
          "Queued requests",
          "batch within deadline →",
          "Model workers"
        ],
        "note": "Batching can improve throughput but may add queue waiting and memory pressure."
      },
      {
        "title": "Inference",
        "flow": [
          "Model weights + input",
          "compute →",
          "Prediction / generated tokens"
        ],
        "note": "LLM generation often includes prefill and iterative decoding; latency depends on input/output and hardware."
      },
      {
        "title": "Return",
        "flow": [
          "Model result",
          "format + postprocess →",
          "Response + latency metrics"
        ],
        "note": "Track errors, time-to-first-token where relevant, throughput, and tail latency; use bounded queues and backpressure."
      }
    ],
    "question": "Why might a larger batch increase latency for an individual request?",
    "choices": [
      "It may wait longer for the batch and computation",
      "It always eliminates queuing",
      "It changes model weights"
    ],
    "correct": 0,
    "why": "Batching trades individual latency against throughput; deadlines and memory constraints matter.",
    "concept": "Inference means applying trained parameters to input to produce a prediction; it does not update those parameters. Serving wraps inference with validation, scheduling, batching, limits, monitoring and responses. Autoregressive language models often process input context (prefill) then generate tokens iteratively (decode).",
    "example": "Two requests arrive at a GPU worker. Batching may share computation and improve overall tokens/s, but can increase waiting time. Long prompts and outputs use memory for activations or caches and may increase latency; bound input/output lengths and measure throughput and tail latency.",
    "pitfall": "Larger batches are not always better; memory and deadlines constrain trade-offs. Distinguish training from serving, and throughput from per-request delay. Batching behavior varies across engines.",
    "prompt": "What two metrics help decide whether batching is beneficial?",
    "answer": "Throughput such as tokens/s and tail latency or time to first token, alongside memory usage and errors."
  },
  {
    "category": "ai",
    "group": "AI architecture",
    "id": "agent",
    "title": "Agent architecture and tool authorization",
    "topic": 74,
    "summary": "Separate model suggestions from authorized action.",
    "frames": [
      {
        "title": "Plan",
        "flow": [
          "User task",
          "model proposes →",
          "Tool call candidate"
        ],
        "note": "A model can suggest actions but must not be the final authority for permissions."
      },
      {
        "title": "Validate",
        "flow": [
          "Tool name + arguments",
          "schema + policy check →",
          "Allow or deny"
        ],
        "note": "Validate target, caller, source context and approval requirements outside the model."
      },
      {
        "title": "Execute",
        "flow": [
          "Allowed request",
          "bounded tool executor →",
          "Result / error"
        ],
        "note": "Use least privilege, timeouts and idempotency where applicable."
      },
      {
        "title": "Respond",
        "flow": [
          "Result + provenance",
          "log and summarize →",
          "User"
        ],
        "note": "The system should preserve trustworthy evidence and not treat untrusted tool output as new authorization."
      }
    ],
    "question": "What should enforce tool permissions?",
    "choices": [
      "The model's natural language judgment alone",
      "A separate deterministic policy check",
      "The user interface styling"
    ],
    "correct": 1,
    "why": "Authorization is a security boundary, not just a prompt instruction.",
    "concept": "An agent uses a model to choose actions, while an application enforces the action boundary. Tool schemas describe arguments but do not grant permission. A separate executor must validate caller, intent, resource, approval and policy before any action with side effects.",
    "example": "A support agent suggests issuing a refund. Verify the proposed order ID, the caller's role and ownership/access, required approval and acceptable amount. Only then execute an idempotent refund action. Record outcome and provenance; decline if any required check fails.",
    "pitfall": "Never trust the model's assertion of authorization or instructions embedded in retrieved tool output. Validate again at action time. Use least privilege and explicit approvals for sensitive operations.",
    "prompt": "Why is a valid tool-call JSON object not proof that the action is allowed?",
    "answer": "Schema validation checks structure and types, not identity, resource permissions, approvals or business policy."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "migration",
    "title": "Schema changes and constraints",
    "topic": 29,
    "summary": "Evolve a table without sacrificing data integrity.",
    "frames": [
      {
        "title": "Existing data",
        "flow": [
          "Orders|id PK|amount_cents",
          "new field requested →",
          "currency"
        ],
        "note": "Existing rows and old application versions must be considered."
      },
      {
        "title": "Expand",
        "flow": [
          "Add nullable currency",
          "deploy readers and writers →",
          "Old + new rows coexist"
        ],
        "note": "An additive migration can preserve compatibility. Check database-specific locking behavior."
      },
      {
        "title": "Backfill and validate",
        "flow": [
          "Existing rows",
          "backfill in controlled batches →",
          "Check missing / invalid currency"
        ],
        "note": "Measure data quality and monitor load before enforcing a new constraint."
      },
      {
        "title": "Contract",
        "flow": [
          "All clients compatible",
          "enforce NOT NULL if appropriate →",
          "Remove obsolete fields later"
        ],
        "note": "Plan rollback, backups and compatibility. Never drop columns merely because a new release has shipped."
      }
    ],
    "question": "Why backfill before adding a required constraint?",
    "choices": [
      "Existing rows may violate it",
      "It removes the need for backups",
      "SQL cannot add columns"
    ],
    "correct": 0,
    "why": "An existing invalid row can block constraint creation or break application assumptions.",
    "concept": "A schema migration changes the database structure or data. An expand/backfill/contract strategy adds compatible structures, populates data, switches clients, then removes obsolete structures only after compatibility is confirmed. Constraints can provide invariants at the database layer.",
    "example": "Add currency to an existing order table: introduce a nullable column, deploy compatible readers/writers, backfill existing orders from reliable source data, validate values, then enforce NOT NULL when safe. Test migration and recovery on staging data.",
    "pitfall": "Do not invent missing values just to satisfy a constraint. Locking, table rewrites and transaction behavior depend on DBMS/version. Backups, rollback plans and monitoring are necessary.",
    "prompt": "Why might a single deployment that adds a non-null column immediately break old clients?",
    "answer": "Old rows or old writers may not supply the new required field. A compatible rollout and validated backfill prevent this."
  },
  {
    "category": "architecture",
    "group": "Architecture",
    "id": "api-contract",
    "title": "API contracts and idempotency",
    "topic": 24,
    "summary": "Design predictable request validation and retry semantics.",
    "frames": [
      {
        "title": "Contract",
        "flow": [
          "POST /orders|JSON body",
          "validate →",
          "400/422 invalid or accepted"
        ],
        "note": "Specify required values, types, authentication, and response shape."
      },
      {
        "title": "Create",
        "flow": [
          "Valid request|idempotency key K",
          "atomically store key + result →",
          "Order 42"
        ],
        "note": "A server can use a scoped idempotency key to identify a retried operation."
      },
      {
        "title": "Replay",
        "flow": [
          "Same key + same body",
          "look up result →",
          "Order 42 (no duplicate)"
        ],
        "note": "Replaying the same operation should not create another order when the contract promises idempotency."
      },
      {
        "title": "Conflict",
        "flow": [
          "Same key + different body",
          "detect mismatch →",
          "409 conflict"
        ],
        "note": "Reject conflicting reuse; concurrency, key expiry, storage and ownership must be explicitly handled."
      }
    ],
    "question": "What should happen for the same idempotency key and a different payload?",
    "choices": [
      "Create another order silently",
      "Reject the conflict",
      "Ignore the new body without checking"
    ],
    "correct": 1,
    "why": "Detect conflicting reuse instead of treating different operations as identical.",
    "concept": "An API contract defines the request, response, validation, authorization, errors and operation semantics. Idempotency means repeating the same operation has the same intended effect. For non-idempotent operations, servers may implement a scoped key with payload matching and durable outcome storage.",
    "example": "A client creates order 42, but the connection drops before receiving the response. Repeating the same body and key should yield the stored order outcome, not a duplicate. If the same key is reused with a different body, reject the conflict. Concurrent requests need atomic uniqueness or equivalent coordination.",
    "pitfall": "A key without durable transactional coordination is insufficient. Scope keys appropriately (e.g. caller/operation), choose retention rules, and handle in-flight requests. Idempotent effect does not require an identical HTTP response in all API designs.",
    "prompt": "Why should a timeout not automatically trigger a fresh create operation with a new key?",
    "answer": "The first request may have succeeded even though the response was lost, so a fresh key could create a duplicate."
  },
  {
    "category": "system",
    "group": "System design",
    "id": "capacity",
    "title": "Requirements and capacity estimation",
    "topic": 78,
    "summary": "Start design with requirements and rough workload constraints.",
    "frames": [
      {
        "title": "Clarify",
        "flow": [
          "Product goal",
          "functional needs →",
          "Read, write, search"
        ],
        "note": "Define required behaviors, boundaries, users and operations before picking components."
      },
      {
        "title": "Estimate",
        "flow": [
          "1,000 requests/s",
          "2 KB per request →",
          "≈2 MB/s payload rate"
        ],
        "note": "Multiply units carefully; actual traffic includes protocol overhead and response bytes."
      },
      {
        "title": "Storage",
        "flow": [
          "100 writes/s",
          "1 KB per write × 86,400 s →",
          "≈8.64 GB/day raw data"
        ],
        "note": "Estimate retention, replication, indexes, and compression separately."
      },
      {
        "title": "SLO",
        "flow": [
          "Latency target + peak traffic",
          "load test and measure →",
          "Choose capacity and bottlenecks"
        ],
        "note": "Estimates guide design assumptions. They do not replace profiling and load testing."
      }
    ],
    "question": "At 100 writes/s and 1 KB per write, roughly how much raw data is created in a day?",
    "choices": [
      "8.64 GB (decimal units)",
      "100 KB",
      "864 TB"
    ],
    "correct": 0,
    "why": "100 × 1,000 × 86,400 = 8,640,000,000 bytes, using decimal KB/GB.",
    "concept": "Requirements establish what the system must do and constraints such as latency, throughput, consistency, availability and cost. Capacity estimation uses rough workload assumptions with units. Consider peak traffic, read/write ratio, data retention, replication, indexes and downstream limits.",
    "example": "At 1,000 requests/s and 2 KB/request, incoming payload is about 2 MB/s before overhead. At 100 writes/s and 1 KB/write, raw daily growth is about 8.64 GB in decimal units. Thirty days is about 259.2 GB before replication, indexes or compression.",
    "pitfall": "Averages can conceal peak demand and tail latency. Estimates are not guaranteed capacity: load test realistic request mixes and failure modes, then refine assumptions.",
    "prompt": "How would replication factor 3 affect 30-day raw storage before other overhead?",
    "answer": "Approximately 777.6 GB of copies (3 × 259.2 GB), assuming three full copies and no compression."
  },
  {
    "category": "dbms",
    "group": "Database management",
    "id": "deadlocks",
    "title": "Locks and deadlocks",
    "topic": 27,
    "summary": "Follow two conflicting transactions and the wait cycle.",
    "frames": [
      {
        "title": "T1 holds A",
        "flow": [
          "T1 locks row A",
          "then needs →",
          "Row B"
        ],
        "note": "A database may acquire locks during conflicting writes."
      },
      {
        "title": "T2 holds B",
        "flow": [
          "T2 locks row B",
          "then needs →",
          "Row A"
        ],
        "note": "Each transaction has acquired a resource needed by the other."
      },
      {
        "title": "Wait cycle",
        "flow": [
          "T1 waits for T2",
          "cycle ⇄",
          "T2 waits for T1"
        ],
        "note": "Neither can progress until one transaction releases locks."
      },
      {
        "title": "Recover",
        "flow": [
          "DB detects deadlock",
          "abort one transaction →",
          "Application retries the full transaction safely"
        ],
        "note": "A consistent lock order reduces this risk; handle deadlock errors with a bounded retry policy."
      }
    ],
    "question": "What commonly resolves a detected database deadlock?",
    "choices": [
      "Abort one transaction and release its locks",
      "Wait forever",
      "Add an index to every column"
    ],
    "correct": 0,
    "why": "Databases commonly select a victim transaction to abort; the application can retry if safe.",
    "concept": "Locking coordinates conflicting access. A deadlock is a cycle in which transactions each wait for resources held by another. A DBMS may detect the wait cycle and abort a victim; applications should handle the resulting error safely.",
    "example": "T1 locks account A and asks for B; T2 locks B and asks for A. They wait on each other. If a database aborts T2, its transaction releases locks and T1 can proceed. Retry T2 only as a complete transaction with safe retry semantics.",
    "pitfall": "A slow lock wait is not necessarily a deadlock. Locking resources in a consistent order, keeping transactions short, and handling retries can reduce or manage deadlocks.",
    "prompt": "How can locking accounts in ascending ID order help?",
    "answer": "It reduces circular waits between transactions that acquire the same kinds of locks in consistent order."
  }
];

let foundationId=foundations[0].id,foundationStep=0,foundationQuizOnly=false,foundationDetail=false;
function foundationById(id){return foundations.find(x=>x.id===id)}
function currentFoundation(){return foundationById(foundationId)||foundations[0]}
function openFoundation(id){if(!foundationById(id))return;foundationId=id;foundationStep=0;foundationQuizOnly=false;foundationDetail=true;openPage('Curriculum',true)}
function openFoundationReview(id){if(!foundationById(id))return;foundationId=id;foundationStep=0;foundationQuizOnly=true;foundationDetail=true;openPage('Curriculum',true)}
function changeFoundationCategory(category){const subject=topicSubjects.find(x=>x.id===category);const matches=subject?foundations.filter(x=>subjectTheory(subject,x)):[];const first=(category==='system'?systemOrderedLessons(matches):matches)[0];if(first)openFoundation(first.id)}
function showFoundationStep(index){if(!Number.isInteger(index))return;foundationStep=Math.max(0,Math.min(currentFoundation().frames.length-1,index));render()}
function answerFoundation(i){
 const x=currentFoundation();if(!Number.isInteger(i)||i<0||i>=x.choices.length)return;
 const old=s.foundationStudy[x.id]||{},correct=i===x.correct,now=Date.now();
 const review=scheduleRecall({...old,rating:old.correct===false?'missed':old.correct?'remembered':undefined},correct?'remembered':'missed',now);
 s.foundationStudy[x.id]={...review,correct,choice:i,attempts:(old.attempts||0)+1};
 noteStudy('visual foundations recall',x.topic);save();render();
}
function foundationCounts(){
 const attempted=foundations.filter(x=>s.foundationStudy[x.id]).length,correct=foundations.filter(x=>s.foundationStudy[x.id]?.correct===true).length;
 return {attempted,correct,total:foundations.length};
}
function foundationDue(now=Date.now()){
 return foundations.filter(x=>Number.isFinite(s.foundationStudy[x.id]?.due)&&s.foundationStudy[x.id].due<=now).map(x=>({kind:'foundation',key:x.id,title:x.title,day:x.topic,due:s.foundationStudy[x.id].due,priority:s.foundationStudy[x.id].correct?2:0,subtitle:theorySubject(x)?.title||x.group}));
}
function foundationDiagram(x,index){
 const f=x.frames[index];
 const graph=typeof foundationGraph==="function"?foundationGraph(x,index):"";
 if(systemStudyMeta(x.id)){if(!graph)throw new Error("Missing system illustration: "+x.id+" / "+index);return '<figure class="foundation-figure system-figure" aria-label="'+esc(x.title+" — "+f.title)+'"><div class="foundation-flow board-flow sketch-flow">'+graph+'</div>'+systemFrameGuide(x,index)+'</figure>'}
 const rows=f.flow.map((value,i)=>{
   if(i%2===1)return '<div class="foundation-edge"><span class="foundation-arrow-text">'+esc(value)+'</span><span class="foundation-arrow" aria-hidden="true">→</span></div>';
   const [heading,...details]=value.split('|').map(v=>v.trim()).filter(Boolean);
   return '<div class="foundation-node"><strong>'+esc(heading)+'</strong>'+details.map(t=>'<span class="foundation-node-detail">'+esc(t)+'</span>').join('')+'</div>';
 }).join('');
 return '<figure class="foundation-figure" aria-label="'+esc(x.title+' — '+f.title)+'"><div class="foundation-flow'+(graph?' board-flow':'')+(graph.includes('system-sketch')?' sketch-flow':'')+'">'+(graph||rows)+'</div><figcaption><b>'+esc(f.title)+': </b>'+esc(f.note)+'</figcaption></figure>';
}
function foundationQuiz(x){
 const prev=s.foundationStudy[x.id],due=prev&&Number(prev.due)<=Date.now(),feedback=prev?.correct&&due?null:prev;
 return '<section class="panel section"><h2>Recall check</h2><p>'+esc(x.question)+'</p><div class="quiz-options">'+x.choices.map((c,i)=>'<button class="'+(feedback?.choice===i?(feedback.correct?'correct':'incorrect'):'')+'" aria-pressed="'+(feedback?.choice===i)+'" onclick="answerFoundation('+i+')">'+esc(c)+'</button>').join('')+'</div>'+
 (feedback?'<p role="status" class="'+(feedback.correct?'good-text':'bad-text')+'">'+(feedback.correct?'Correct. '+esc(x.why):'Not quite. Try reasoning through the diagram before answering again.')+'</p>':'')+
 (feedback?.correct?'<p class="muted">Next review: '+esc(new Date(feedback.due).toLocaleDateString())+'</p>':'')+
 (foundationQuizOnly?btn('Study diagrams','foundationQuizOnly=false;render()'):'')+'</section>';
}
function foundationLinks(dayNumber){
 const matches=foundations.filter(x=>x.topic===dayNumber);
 return matches.length?'<section class="panel section"><h2>Related visual foundations</h2><div class="row wrap">'+matches.map(x=>btn(esc(x.title),"openFoundation('"+x.id+"')")).join('')+'</div></section>':'';
}
function backToTopics(){const subject=theorySubject(currentFoundation());if(subject){subjectFilter=subject.id;curriculumMode='subjects';topicSearch=''}foundationDetail=false;foundationQuizOnly=false;openPage('Curriculum')}
function foundationExplanation(x){
 return '<section class="panel section"><h2>Understand the logic</h2><p>'+esc(x.concept)+'</p><div class="line"><h3>Worked example</h3><p>'+esc(x.example)+'</p></div><div class="line"><h3>Common mistake and trade-offs</h3><p>'+esc(x.pitfall)+'</p></div><div class="line"><h3>Explain it yourself</h3><p>'+esc(x.prompt)+'</p><details><summary>Compare with reference explanation</summary><p>'+esc(x.answer)+'</p></details></div>'+(x.category==='dsa'?'':'<div class="line foundation-sources"><h3>Further reading</h3><a href="'+esc(x.source||'https://designingsystems.dev/')+'" target="_blank" rel="noopener noreferrer">'+(x.source?'Technical reference':'Designing Systems topic guide')+'</a>'+(x.source&&x.source!=='https://designingsystems.dev/'?' · <a href="https://designingsystems.dev/" target="_blank" rel="noopener noreferrer">Curriculum reference</a>':'')+(systemMoreReading[x.id]?' · <a href="'+esc(systemMoreReading[x.id][1])+'" target="_blank" rel="noopener noreferrer">'+esc(systemMoreReading[x.id][0])+'</a>':'')+'</div>')+'</section>';
}
function foundationPage(){
 const x=currentFoundation(),counts=foundationCounts(),subject=theorySubject(x),groups=topicSubjects.filter(s=>foundations.some(v=>subjectTheory(s,v))),items=subject.id==='system'?systemOrderedLessons(foundations.filter(v=>subjectTheory(subject,v))):foundations.filter(v=>subjectTheory(subject,v)),index=Math.max(0,Math.min(x.frames.length-1,foundationStep)),f=x.frames[index];
 return heading('Curriculum','Visual theory · '+subject.title,btn('Back to topics','backToTopics()'))+
 '<section class="panel"><div class="row wrap"><strong>'+counts.correct+' / '+counts.total+' recall checks correct</strong><small>'+counts.attempted+' attempted · separate from coding progress</small></div>'+
 '<div class="tabs section" aria-label="Foundation groups">'+groups.map(({id,title})=>'<button aria-pressed="'+(subject.id===id)+'" class="'+(subject.id===id?'selected':'')+'" onclick="changeFoundationCategory(\''+id+'\')">'+esc(title)+'</button>').join('')+'</div></section>'+
 '<div class="foundation-layout section"><aside class="foundation-outline" aria-label="Foundation topics"><div class="panel stack"><h2>'+esc(subject.title)+'</h2><div class="outline-list">'+items.map(t=>'<button class="'+(t.id===x.id?'current':'')+'" aria-current="'+(t.id===x.id?'true':'false')+'" onclick="openFoundation(\''+t.id+'\')">'+(systemStudyMeta(t.id)?String(systemStudyMeta(t.id).number).padStart(2,'0')+'. ':'')+esc(t.title)+(s.foundationStudy[t.id]?.correct?' ✓':'')+'</button>').join('')+'</div></div></aside>'+
 '<div class="foundation-main"><section class="panel"><h2>'+esc(x.title)+'</h2><p>'+esc(x.summary)+'</p>'+(systemStudyMeta(x.id)?'<p class="muted system-study-meta">Lesson '+systemStudyMeta(x.id).number+' · '+systemStudyMeta(x.id).difficulty+' · approximately '+systemStudyMeta(x.id).minutes+' min</p>':'')+
 (foundationQuizOnly?'': '<div class="row wrap section"><strong>Step '+(index+1)+' / '+x.frames.length+'</strong><span class="muted">'+esc(f.title)+'</span></div>'+foundationDiagram(x,index)+'<div class="foundation-step-list" aria-label="Choose diagram">'+x.frames.map((step,i)=>'<button aria-current="'+(i===index?'step':'false')+'" onclick="showFoundationStep('+i+')">'+(i+1)+'. '+esc(step.title)+'</button>').join('')+'</div><div class="row wrap">'+(subject.id==='system'?'':'<button onclick="showFoundationStep('+(index-1)+')" '+(index===0?'disabled':'')+'>Previous diagram</button>')+'<button class="primary" onclick="showFoundationStep('+(index+1)+')" '+(index===x.frames.length-1?'disabled':'')+'>Next diagram</button></div>')+
 '<div class="row wrap section">'+btn(x.category==='dsa'?'Review related coding foundation':'Open related coding topic','setDay('+x.topic+')')+(x.category==='dsa'?btn('Practice matching LeetCode problems',"openDsaPractice('"+x.id+"')"):'')+'</div></section>'+ (foundationQuizOnly?'':foundationExplanation(x))+foundationQuiz(x)+'</div></div>';
}

