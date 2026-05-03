"""
Curated question bank — role × difficulty.
Each question has:
  - id        : unique slug
  - question  : the interview question text
  - category  : sub-topic tag (for UI grouping)
  - keywords  : ground-truth keywords used by the evaluator as hints
"""

QUESTIONS: dict = {
    "frontend": {
        "easy": [
            {
                "id": "fe-e-01",
                "question": "What is the difference between `==` and `===` in JavaScript?",
                "category": "JavaScript Basics",
                "keywords": ["type coercion", "strict equality", "loose equality", "type conversion"],
            },
            {
                "id": "fe-e-02",
                "question": "Explain the CSS box model.",
                "category": "CSS",
                "keywords": ["content", "padding", "border", "margin", "box-sizing"],
            },
            {
                "id": "fe-e-03",
                "question": "What is the difference between `var`, `let`, and `const`?",
                "category": "JavaScript Basics",
                "keywords": ["scope", "hoisting", "block scope", "function scope", "reassignment", "temporal dead zone"],
            },
            {
                "id": "fe-e-04",
                "question": "What does semantic HTML mean? Give two examples.",
                "category": "HTML",
                "keywords": ["meaning", "accessibility", "SEO", "<article>", "<section>", "<nav>", "<header>"],
            },
            {
                "id": "fe-e-05",
                "question": "What is the purpose of `alt` in an `<img>` tag?",
                "category": "HTML",
                "keywords": ["accessibility", "screen reader", "fallback", "SEO"],
            },
            {
                "id": "fe-e-06",
                "question": "What is Flexbox and when would you use it?",
                "category": "CSS",
                "keywords": ["layout", "flex container", "flex item", "align-items", "justify-content", "one-dimensional"],
            },
        ],
        "medium": [
            {
                "id": "fe-m-01",
                "question": "Explain event delegation in JavaScript and why it's useful.",
                "category": "JavaScript DOM",
                "keywords": ["event bubbling", "parent element", "performance", "dynamic elements", "addEventListener"],
            },
            {
                "id": "fe-m-02",
                "question": "What is the Virtual DOM and how does React use it?",
                "category": "React",
                "keywords": ["reconciliation", "diffing", "real DOM", "performance", "re-render", "fiber"],
            },
            {
                "id": "fe-m-03",
                "question": "Describe the difference between `useMemo` and `useCallback` in React.",
                "category": "React Hooks",
                "keywords": ["memoization", "referential equality", "dependency array", "expensive computation", "function reference"],
            },
            {
                "id": "fe-m-04",
                "question": "What is CORS and how do you resolve a CORS error in a frontend app?",
                "category": "Web APIs",
                "keywords": ["cross-origin", "preflight", "Access-Control-Allow-Origin", "headers", "same-origin policy"],
            },
            {
                "id": "fe-m-05",
                "question": "Explain the difference between `async/await` and Promises.",
                "category": "JavaScript Async",
                "keywords": ["syntactic sugar", "promise chain", "error handling", "try/catch", "microtask queue"],
            },
            {
                "id": "fe-m-06",
                "question": "What are CSS custom properties (variables) and how do they differ from preprocessor variables?",
                "category": "CSS",
                "keywords": ["--variable", "runtime", "cascade", "inherit", "Sass", "Less", "dynamic"],
            },
        ],
        "hard": [
            {
                "id": "fe-h-01",
                "question": "Explain the JavaScript event loop, call stack, microtask queue, and macrotask queue.",
                "category": "JavaScript Runtime",
                "keywords": ["call stack", "event loop", "microtask", "macrotask", "Promise", "setTimeout", "non-blocking"],
            },
            {
                "id": "fe-h-02",
                "question": "How would you implement code splitting and lazy loading in a large React application?",
                "category": "React Performance",
                "keywords": ["React.lazy", "Suspense", "dynamic import", "bundle size", "webpack", "chunk", "loading state"],
            },
            {
                "id": "fe-h-03",
                "question": "Describe the Critical Rendering Path and how you'd optimize it.",
                "category": "Browser Performance",
                "keywords": ["DOM", "CSSOM", "render tree", "layout", "paint", "reflow", "async", "defer", "preload"],
            },
            {
                "id": "fe-h-04",
                "question": "What is a Web Worker and when would you use one? What are its limitations?",
                "category": "Web APIs",
                "keywords": ["background thread", "main thread", "UI blocking", "postMessage", "no DOM access", "Transferable"],
            },
            {
                "id": "fe-h-05",
                "question": "How would you architect a micro-frontend system? What are the trade-offs?",
                "category": "Architecture",
                "keywords": ["module federation", "iframe", "web components", "independent deploy", "shared state", "routing", "bundle duplication"],
            },
        ],
    },

    "backend": {
        "easy": [
            {
                "id": "be-e-01",
                "question": "What is REST? List the key HTTP methods and when to use each.",
                "category": "API Design",
                "keywords": ["GET", "POST", "PUT", "DELETE", "PATCH", "stateless", "resource", "idempotent"],
            },
            {
                "id": "be-e-02",
                "question": "What is the difference between SQL and NoSQL databases?",
                "category": "Databases",
                "keywords": ["relational", "schema", "ACID", "flexible schema", "horizontal scaling", "document", "key-value"],
            },
            {
                "id": "be-e-03",
                "question": "Explain what an ORM is and give one advantage and one disadvantage.",
                "category": "Databases",
                "keywords": ["object-relational mapper", "abstraction", "query builder", "N+1 problem", "SQL generation"],
            },
            {
                "id": "be-e-04",
                "question": "What is middleware in the context of a web framework?",
                "category": "Framework Concepts",
                "keywords": ["request pipeline", "authentication", "logging", "error handling", "next()", "chain"],
            },
            {
                "id": "be-e-05",
                "question": "What are environment variables and why should secrets not be hard-coded?",
                "category": "Security",
                "keywords": ["configuration", ".env", "12-factor app", "version control", "secret management", "exposure"],
            },
        ],
        "medium": [
            {
                "id": "be-m-01",
                "question": "Explain database indexing. How does a B-tree index work at a high level?",
                "category": "Databases",
                "keywords": ["B-tree", "read performance", "write overhead", "cardinality", "composite index", "query planner"],
            },
            {
                "id": "be-m-02",
                "question": "What is JWT? How does token authentication differ from session-based auth?",
                "category": "Authentication",
                "keywords": ["JSON Web Token", "stateless", "header.payload.signature", "expiry", "refresh token", "session store"],
            },
            {
                "id": "be-m-03",
                "question": "What is the N+1 query problem and how do you solve it?",
                "category": "Databases",
                "keywords": ["eager loading", "join", "DataLoader", "batching", "ORM", "SELECT N+1"],
            },
            {
                "id": "be-m-04",
                "question": "Describe how you would implement rate limiting on an API.",
                "category": "API Design",
                "keywords": ["token bucket", "leaky bucket", "sliding window", "Redis", "HTTP 429", "throttle"],
            },
            {
                "id": "be-m-05",
                "question": "What is a message queue? Compare Kafka and RabbitMQ use cases.",
                "category": "Distributed Systems",
                "keywords": ["producer", "consumer", "topic", "queue", "async decoupling", "log replay", "AMQP"],
            },
        ],
        "hard": [
            {
                "id": "be-h-01",
                "question": "How would you design a distributed locking mechanism? What pitfalls exist?",
                "category": "Distributed Systems",
                "keywords": ["Redis SETNX", "Redlock", "deadlock", "clock skew", "fencing token", "lease expiry"],
            },
            {
                "id": "be-h-02",
                "question": "Explain the CAP theorem and describe a scenario illustrating the trade-offs.",
                "category": "Distributed Systems",
                "keywords": ["consistency", "availability", "partition tolerance", "AP", "CP", "eventual consistency"],
            },
            {
                "id": "be-h-03",
                "question": "How would you approach database sharding? What challenges arise?",
                "category": "Databases",
                "keywords": ["horizontal partitioning", "shard key", "hotspot", "cross-shard joins", "rebalancing", "consistent hashing"],
            },
            {
                "id": "be-h-04",
                "question": "Describe SAGA pattern vs two-phase commit for distributed transactions.",
                "category": "Distributed Systems",
                "keywords": ["saga", "compensating transaction", "2PC", "coordinator", "atomicity", "microservices"],
            },
        ],
    },

    "data_science": {
        "easy": [
            {
                "id": "ds-e-01",
                "question": "What is the difference between supervised and unsupervised learning? Give one example of each.",
                "category": "ML Fundamentals",
                "keywords": ["labeled data", "classification", "regression", "clustering", "dimensionality reduction", "k-means"],
            },
            {
                "id": "ds-e-02",
                "question": "What is overfitting and how can you prevent it?",
                "category": "Model Evaluation",
                "keywords": ["bias-variance tradeoff", "regularization", "dropout", "cross-validation", "early stopping", "training error"],
            },
            {
                "id": "ds-e-03",
                "question": "Explain precision, recall, and F1-score. When would you prioritize recall over precision?",
                "category": "Model Evaluation",
                "keywords": ["true positive", "false positive", "false negative", "imbalanced", "medical diagnosis", "harmonic mean"],
            },
            {
                "id": "ds-e-04",
                "question": "What is feature engineering? Give two examples of feature transformations.",
                "category": "Data Preprocessing",
                "keywords": ["normalization", "encoding", "one-hot", "log transform", "polynomial features", "domain knowledge"],
            },
            {
                "id": "ds-e-05",
                "question": "What is the difference between a decision tree and a random forest?",
                "category": "ML Algorithms",
                "keywords": ["ensemble", "bagging", "bootstrapping", "overfitting", "feature subsampling", "variance reduction"],
            },
        ],
        "medium": [
            {
                "id": "ds-m-01",
                "question": "Explain gradient descent and the role of the learning rate.",
                "category": "Optimization",
                "keywords": ["loss function", "partial derivative", "convergence", "learning rate", "mini-batch", "momentum", "local minimum"],
            },
            {
                "id": "ds-m-02",
                "question": "What is regularization? Compare L1 and L2 regularization.",
                "category": "Model Regularization",
                "keywords": ["Lasso", "Ridge", "sparsity", "coefficient shrinkage", "lambda", "feature selection"],
            },
            {
                "id": "ds-m-03",
                "question": "How does a transformer model work at a high level? What is self-attention?",
                "category": "Deep Learning",
                "keywords": ["attention mechanism", "query key value", "positional encoding", "multi-head attention", "encoder decoder"],
            },
            {
                "id": "ds-m-04",
                "question": "Explain cross-validation and why it's preferred over a simple train/test split.",
                "category": "Model Evaluation",
                "keywords": ["k-fold", "stratified", "data leakage", "generalization", "variance in evaluation", "nested CV"],
            },
        ],
        "hard": [
            {
                "id": "ds-h-01",
                "question": "How would you handle severe class imbalance in a binary classification problem?",
                "category": "Data Preprocessing",
                "keywords": ["SMOTE", "oversampling", "undersampling", "class weights", "focal loss", "AUC-ROC", "threshold tuning"],
            },
            {
                "id": "ds-h-02",
                "question": "Explain the bias-variance tradeoff and how model complexity relates to it.",
                "category": "Model Theory",
                "keywords": ["high bias", "underfitting", "high variance", "overfitting", "model complexity", "regularization"],
            },
            {
                "id": "ds-h-03",
                "question": "What is RLHF (Reinforcement Learning from Human Feedback) and why is it used in LLM training?",
                "category": "LLMs",
                "keywords": ["reward model", "PPO", "alignment", "human preference", "fine-tuning", "policy gradient"],
            },
        ],
    },

    "system_design": {
        "easy": [
            {
                "id": "sd-e-01",
                "question": "What is horizontal vs vertical scaling? When would you choose one over the other?",
                "category": "Scalability",
                "keywords": ["scale up", "scale out", "load balancer", "stateless", "cost", "single point of failure"],
            },
            {
                "id": "sd-e-02",
                "question": "What is a load balancer and what algorithms can it use?",
                "category": "Infrastructure",
                "keywords": ["round robin", "least connections", "IP hash", "health check", "sticky sessions", "L4 L7"],
            },
            {
                "id": "sd-e-03",
                "question": "What is caching? Describe two common caching strategies.",
                "category": "Caching",
                "keywords": ["read-through", "write-through", "cache-aside", "TTL", "eviction", "Redis", "CDN"],
            },
        ],
        "medium": [
            {
                "id": "sd-m-01",
                "question": "Design a URL shortener (like bit.ly). Walk through the key components.",
                "category": "System Design",
                "keywords": ["hash function", "collision", "redirect", "database", "analytics", "rate limiting", "CDN", "cache"],
            },
            {
                "id": "sd-m-02",
                "question": "How would you design a notification system that supports push, email, and SMS?",
                "category": "System Design",
                "keywords": ["message queue", "fanout", "retry", "idempotency", "template", "user preferences", "delivery guarantee"],
            },
            {
                "id": "sd-m-03",
                "question": "Explain CDN and how it improves performance for global users.",
                "category": "Infrastructure",
                "keywords": ["edge node", "origin server", "geographic distribution", "cache hit", "latency", "anycast"],
            },
        ],
        "hard": [
            {
                "id": "sd-h-01",
                "question": "Design Twitter's newsfeed system. How would you handle the fanout problem?",
                "category": "System Design",
                "keywords": ["push model", "pull model", "hybrid", "celebrity problem", "timeline", "Redis", "precomputation"],
            },
            {
                "id": "sd-h-02",
                "question": "How would you design a distributed rate limiter that works across multiple servers?",
                "category": "Distributed Systems",
                "keywords": ["Redis", "token bucket", "sliding window log", "atomic operations", "Lua script", "consistency"],
            },
        ],
    },

    "behavioral": {
        "easy": [
            {
                "id": "bh-e-01",
                "question": "Tell me about yourself and your background in software development.",
                "category": "Introduction",
                "keywords": ["experience", "projects", "skills", "passion", "career goal", "background"],
            },
            {
                "id": "bh-e-02",
                "question": "Describe a project you're most proud of and your specific contribution.",
                "category": "Past Experience",
                "keywords": ["impact", "challenge", "solution", "teamwork", "ownership", "outcome", "metrics"],
            },
            {
                "id": "bh-e-03",
                "question": "Why are you interested in this role/company?",
                "category": "Motivation",
                "keywords": ["alignment", "values", "growth", "technology", "mission", "research", "fit"],
            },
        ],
        "medium": [
            {
                "id": "bh-m-01",
                "question": "Tell me about a time you had a conflict with a teammate. How did you resolve it?",
                "category": "Conflict Resolution",
                "keywords": ["STAR method", "communication", "empathy", "compromise", "outcome", "listen", "constructive"],
            },
            {
                "id": "bh-m-02",
                "question": "Describe a situation where you had to meet a tight deadline. How did you handle it?",
                "category": "Time Management",
                "keywords": ["prioritization", "scope reduction", "communication", "overtime", "focus", "delivery", "trade-offs"],
            },
            {
                "id": "bh-m-03",
                "question": "Give an example of a time you received critical feedback. How did you respond?",
                "category": "Growth Mindset",
                "keywords": ["self-awareness", "improvement", "action plan", "gratitude", "growth", "change", "outcome"],
            },
        ],
        "hard": [
            {
                "id": "bh-h-01",
                "question": "Tell me about the most technically complex problem you've solved. Walk me through your thought process.",
                "category": "Problem Solving",
                "keywords": ["analysis", "trade-offs", "research", "iteration", "impact", "collaboration", "technical depth"],
            },
            {
                "id": "bh-h-02",
                "question": "Describe a time you disagreed with your manager's technical decision. What did you do?",
                "category": "Leadership",
                "keywords": ["data-driven", "communication", "influence", "respect", "disagree and commit", "outcome"],
            },
        ],
    },
}


def get_questions(role: str, difficulty: str, count: int = 5) -> list[dict]:
    """Return `count` questions for the given role and difficulty."""
    import random
    pool = QUESTIONS.get(role, {}).get(difficulty, [])
    if not pool:
        # Fall back to medium if exact difficulty is empty
        pool = QUESTIONS.get(role, {}).get("medium", [])
    return random.sample(pool, min(count, len(pool)))
