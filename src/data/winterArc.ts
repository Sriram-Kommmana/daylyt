import dsaUnionData from './dsaUnion.json';
import learnYardData from './dsaLearnYard.json';

/** Grind — DSA, AI Engineering, and Backend roadmap data. */

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ArcTrack = 'dsa' | 'ai' | 'backend';

// ─── DSA ────────────────────────────────────────────────────────────────────

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  /** slug for https://leetcode.com/problems/<slug>/ — empty if not on LC */
  lc: string;
  /** Direct practice link for problems on other platforms. */
  url?: string;
  /** which sheets contain this problem */
  sources: ('striver' | 'babbar' | 'learnyard')[];
}

export interface DSATopic {
  id: string;
  title: string;
  problems: DSAProblem[];
}

const dsaTopics = new Map((dsaUnionData as DSATopic[]).map((topic) => [topic.id, topic]));

for (const topic of learnYardData as DSATopic[]) {
  const existing = dsaTopics.get(topic.id);
  dsaTopics.set(topic.id, existing ? { ...existing, problems: [...existing.problems, ...topic.problems] } : topic);
}

export const DSA_TOPICS = [...dsaTopics.values()];

// ─── Roadmap Topics ──────────────────────────────────────────────────────────

export interface RoadmapTopic {
  id: string;
  title: string;
  items: { id: string; title: string }[];
}

export const AI_ROADMAP: RoadmapTopic[] = [
  {
    id: 'ai-foundations',
    title: 'Foundations',
    items: [
      { id: 'ai-python', title: 'Python Programming' },
      { id: 'ai-linear-algebra', title: 'Linear Algebra' },
      { id: 'ai-calculus', title: 'Calculus & Optimization' },
      { id: 'ai-probability', title: 'Probability & Statistics' },
      { id: 'ai-git', title: 'Git & Version Control' },
      { id: 'ai-dsa-basics', title: 'Data Structures & Algorithms (basics)' },
    ],
  },
  {
    id: 'ai-ml-fundamentals',
    title: 'Machine Learning Fundamentals',
    items: [
      { id: 'ai-supervised', title: 'Supervised Learning (Regression, Classification)' },
      { id: 'ai-unsupervised', title: 'Unsupervised Learning (Clustering, PCA)' },
      { id: 'ai-model-eval', title: 'Model Evaluation & Validation (Cross-validation, Metrics)' },
      { id: 'ai-feature-eng', title: 'Feature Engineering' },
      { id: 'ai-linear-regression', title: 'Linear & Logistic Regression' },
      { id: 'ai-trees', title: 'Decision Trees, Random Forests, Gradient Boosting' },
      { id: 'ai-svm', title: 'SVMs, k-NN, Naive Bayes' },
      { id: 'ai-xgboost', title: 'XGBoost / LightGBM' },
    ],
  },
  {
    id: 'ai-deep-learning',
    title: 'Deep Learning',
    items: [
      { id: 'ai-neural-nets', title: 'Neural Network Fundamentals' },
      { id: 'ai-backprop', title: 'Backpropagation & Optimization (SGD, Adam)' },
      { id: 'ai-pytorch', title: 'PyTorch' },
      { id: 'ai-tensorflow', title: 'TensorFlow / Keras' },
      { id: 'ai-cnns', title: 'Convolutional Neural Networks (CNNs)' },
      { id: 'ai-rnns', title: 'RNNs, LSTMs, GRUs' },
      { id: 'ai-attention', title: 'Attention Mechanism & Transformers' },
    ],
  },
  {
    id: 'ai-nlp',
    title: 'Natural Language Processing',
    items: [
      { id: 'ai-text-preprocessing', title: 'Text Preprocessing & Tokenization' },
      { id: 'ai-word-embeddings', title: 'Word Embeddings (Word2Vec, GloVe, FastText)' },
      { id: 'ai-bert', title: 'BERT & Encoder Models' },
      { id: 'ai-gpt', title: 'GPT & Decoder Models' },
      { id: 'ai-prompt-eng', title: 'Prompt Engineering' },
      { id: 'ai-fine-tuning', title: 'Fine-tuning LLMs' },
    ],
  },
  {
    id: 'ai-llms',
    title: 'Large Language Models (LLMs)',
    items: [
      { id: 'ai-llm-arch', title: 'LLM Architecture & Training' },
      { id: 'ai-zero-few-shot', title: 'Zero-shot, Few-shot, Chain-of-thought Prompting' },
      { id: 'ai-rag', title: 'Retrieval-Augmented Generation (RAG)' },
      { id: 'ai-peft', title: 'Fine-tuning & PEFT (LoRA, QLoRA)' },
      { id: 'ai-llm-apis', title: 'LLM APIs: OpenAI, Anthropic, Cohere, Gemini' },
      { id: 'ai-open-source-llms', title: 'Open-source Models: Llama, Mistral, Falcon' },
    ],
  },
  {
    id: 'ai-app-dev',
    title: 'AI Application Development',
    items: [
      { id: 'ai-langchain', title: 'LangChain / LlamaIndex' },
      { id: 'ai-vector-dbs', title: 'Vector Databases: Pinecone, Weaviate, ChromaDB' },
      { id: 'ai-agents', title: 'Agents & Tool Use' },
      { id: 'ai-multi-agent', title: 'Multi-agent Frameworks (AutoGen, CrewAI)' },
      { id: 'ai-chatbots', title: 'Building Chatbots & AI Pipelines' },
    ],
  },
  {
    id: 'ai-mlops',
    title: 'MLOps & Deployment',
    items: [
      { id: 'ai-model-serving', title: 'Model Serving (FastAPI, Flask, Triton)' },
      { id: 'ai-docker-k8s', title: 'Containerization (Docker, Kubernetes)' },
      { id: 'ai-ci-cd-ml', title: 'CI/CD for ML Pipelines' },
      { id: 'ai-monitoring', title: 'Model Monitoring & Drift Detection' },
      { id: 'ai-mlflow', title: 'Experiment Tracking: MLflow, Weights & Biases' },
      { id: 'ai-cloud-ml', title: 'Cloud ML Platforms: SageMaker, Vertex AI, Azure ML' },
    ],
  },
  {
    id: 'ai-data-eng',
    title: 'Data Engineering for AI',
    items: [
      { id: 'ai-data-pipelines', title: 'Data Pipelines & ETL' },
      { id: 'ai-sql-nosql', title: 'SQL & NoSQL Databases' },
      { id: 'ai-dvc', title: 'Data Versioning (DVC)' },
      { id: 'ai-feature-stores', title: 'Feature Stores' },
    ],
  },
  {
    id: 'ai-safety',
    title: 'Evaluation & Safety',
    items: [
      { id: 'ai-benchmarking', title: 'Benchmarking LLMs (MMLU, HellaSwag)' },
      { id: 'ai-hallucination', title: 'Hallucination Detection' },
      { id: 'ai-responsible-ai', title: 'Responsible AI & Ethics' },
      { id: 'ai-red-teaming', title: 'Red-teaming & Alignment Basics' },
    ],
  },
];

export const BACKEND_ROADMAP: RoadmapTopic[] = [
  {
    id: 'be-internet',
    title: 'Internet & Web Basics',
    items: [
      { id: 'be-how-internet', title: 'How the Internet Works' },
      { id: 'be-http', title: 'What is HTTP / HTTPS?' },
      { id: 'be-dns', title: 'DNS and How it Works' },
      { id: 'be-hosting', title: 'Hosting, Domains, and the Browser' },
    ],
  },
  {
    id: 'be-os',
    title: 'OS & General Knowledge',
    items: [
      { id: 'be-terminal', title: 'Terminal Usage & Shell Scripting' },
      { id: 'be-processes', title: 'Process Management & Threads / Concurrency' },
      { id: 'be-memory', title: 'Memory Management' },
      { id: 'be-ipc', title: 'Inter-process Communication' },
      { id: 'be-posix', title: 'POSIX Basics' },
      { id: 'be-networking-basics', title: 'Basic Networking Concepts (TCP/IP, Sockets)' },
    ],
  },
  {
    id: 'be-language',
    title: 'Pick a Language & Core Concepts',
    items: [
      { id: 'be-lang-pick', title: 'Learn a backend language (Node.js / Python / Go / Java)' },
      { id: 'be-git', title: 'Git & Version Control' },
      { id: 'be-data-structures', title: 'Data Structures & Algorithms (review)' },
    ],
  },
  {
    id: 'be-databases-relational',
    title: 'Relational Databases',
    items: [
      { id: 'be-sql-basics', title: 'SQL Fundamentals (SELECT, JOIN, GROUP BY, etc.)' },
      { id: 'be-postgresql', title: 'PostgreSQL' },
      { id: 'be-mysql', title: 'MySQL / MariaDB' },
      { id: 'be-db-design', title: 'Database Design & Normalization' },
      { id: 'be-indexes', title: 'Indexes' },
      { id: 'be-acid', title: 'ACID & Transactions' },
      { id: 'be-n1-problem', title: 'N+1 Query Problem' },
    ],
  },
  {
    id: 'be-databases-nosql',
    title: 'NoSQL Databases',
    items: [
      { id: 'be-mongodb', title: 'MongoDB (Document DB)' },
      { id: 'be-redis', title: 'Redis (Key-Value / Cache)' },
      { id: 'be-cassandra', title: 'Cassandra (Columnar)' },
      { id: 'be-elasticsearch', title: 'Elasticsearch (Search)' },
    ],
  },
  {
    id: 'be-apis',
    title: 'APIs',
    items: [
      { id: 'be-rest', title: 'REST APIs' },
      { id: 'be-graphql', title: 'GraphQL' },
      { id: 'be-grpc', title: 'gRPC' },
      { id: 'be-auth-jwt', title: 'JWT Authentication' },
      { id: 'be-auth-oauth', title: 'OAuth 2.0 & OpenID Connect' },
      { id: 'be-openapi', title: 'OpenAPI Spec / Swagger' },
    ],
  },
  {
    id: 'be-caching',
    title: 'Caching',
    items: [
      { id: 'be-cdn', title: 'CDN' },
      { id: 'be-redis-cache', title: 'Server-side Caching with Redis / Memcached' },
      { id: 'be-client-cache', title: 'Client-side Caching (HTTP cache headers, ETags)' },
    ],
  },
  {
    id: 'be-security',
    title: 'Web Security',
    items: [
      { id: 'be-hashing', title: 'Hashing: MD5, SHA, bcrypt, scrypt' },
      { id: 'be-ssl-tls', title: 'HTTPS, SSL/TLS, CORS' },
      { id: 'be-owasp', title: 'OWASP Top 10 Security Risks' },
      { id: 'be-csp', title: 'Content Security Policy (CSP)' },
    ],
  },
  {
    id: 'be-testing',
    title: 'Testing',
    items: [
      { id: 'be-unit-testing', title: 'Unit Testing' },
      { id: 'be-integration-testing', title: 'Integration Testing' },
      { id: 'be-tdd', title: 'Test-Driven Development (TDD)' },
    ],
  },
  {
    id: 'be-cicd',
    title: 'CI/CD',
    items: [
      { id: 'be-github-actions', title: 'GitHub Actions' },
      { id: 'be-docker', title: 'Docker & Containerization' },
      { id: 'be-kubernetes', title: 'Kubernetes (basics)' },
    ],
  },
  {
    id: 'be-design',
    title: 'Software Design & Architecture',
    items: [
      { id: 'be-design-patterns', title: 'GOF Design Patterns' },
      { id: 'be-ddd', title: 'Domain-Driven Design (DDD)' },
      { id: 'be-cqrs', title: 'CQRS & Event Sourcing' },
      { id: 'be-microservices', title: 'Microservices Architecture' },
    ],
  },
  {
    id: 'be-messaging',
    title: 'Message Brokers',
    items: [
      { id: 'be-rabbitmq', title: 'RabbitMQ' },
      { id: 'be-kafka', title: 'Apache Kafka' },
    ],
  },
  {
    id: 'be-web-servers',
    title: 'Web Servers',
    items: [
      { id: 'be-nginx', title: 'Nginx' },
      { id: 'be-apache', title: 'Apache / Caddy' },
      { id: 'be-load-balancing', title: 'Load Balancing' },
    ],
  },
  {
    id: 'be-scaling',
    title: 'Building for Scale',
    items: [
      { id: 'be-h-vs-v-scale', title: 'Horizontal vs Vertical Scaling' },
      { id: 'be-replication', title: 'Database Replication & Sharding' },
      { id: 'be-cap', title: 'CAP Theorem' },
      { id: 'be-circuit-breaker', title: 'Circuit Breaker, Throttling, Backpressure' },
      { id: 'be-observability', title: 'Observability: Logging, Metrics, Tracing' },
      { id: 'be-terraform', title: 'Infrastructure as Code (Terraform)' },
    ],
  },
];
