const { generateQuestions } = require('./huggingFaceService');

const customerServiceBank = require('./customerServiceBank');
const localQuestionBank = {
  ...customerServiceBank,
  javascript: {
    easy: [
      'Explain closure in JavaScript and give an example.',
      'What is the difference between var, let, and const?',
      'Describe event bubbling and event capturing.',
      'What are arrow functions and how do they differ from regular functions?',
      'Explain the differences between null and undefined.'
    ],
    medium: [
      'How does the JavaScript event loop work along with microtasks and macrotasks?',
      'Explain prototype inheritance and how to set up inheritance patterns.',
      'What are promises and how do you avoid callback hell?',
      'How would you implement debouncing and throttling on scroll events?',
      'Explain memory leaks in JavaScript and how to prevent them.'
    ],
    hard: [
      'How would you implement a custom memoization method in JavaScript?',
      'Explain the behavior of this keyword in different contexts with examples.',
      'Discuss how you would optimize deep cloning of objects.',
      'Describe how you would manage state in a large React application with many forms.',
      'How do you design a plugin-based architecture in Node.js?' 
    ]
  },
  node: {
    easy: [
      'How do you create a simple HTTP server in Node.js?',
      'What is the role of package.json in Node projects?',
      'Explain CommonJS and ES Modules in Node.js.',
      'How does callback-style async work in Node and what is its downside?',
      'How to use the built-in fs module to read and write files?'
    ],
    medium: [
      'Describe how streams work and provide a case where they are useful.',
      'How would you handle async errors in Express routes?',
      'Explain event emitters and use cases.',
      'How do you set up clustering for a Node.js app to use multiple CPU cores?',
      'Explain how to implement session management in Express.'
    ],
    hard: [
      'Design a scalable API rate limiter in Node.js.',
      'How would you profile a memory leak in a long-running Node process?',
      'Describe child processes and worker threads with examples.',
      'What strategies do you use for zero-downtime deployment of Node services?',
      'Explain secure authentication and authorization with JWT in Node.'
    ]
  },
  devops: {
    easy: [
      'Describe CI/CD and why it matters in DevOps.',
      'What is the purpose of Docker in deployment workflows?',
      'How do you monitor infrastructure health with Prometheus or Grafana?',
      'What is Infrastructure as Code and why is it important?',
      'Explain the role of version control in a deployment pipeline.'
    ],
    medium: [
      'How would you design a deployment pipeline with automated tests and rollback?',
      'Explain how Kubernetes service discovery works.',
      'Describe the concept of Infrastructure as Code (IaC).',
      'What are the benefits of using GitHub Actions or GitLab CI for deployments?',
      'How do you ensure security and compliance in a DevOps workflow?'
    ],
    hard: [
      'How would you manage secrets and sensitive configuration securely in a cloud environment?',
      'Design a resilient high-availability architecture for a web application on AWS.',
      'What are blue-green and canary deployments, and when do you use them?',
      'Describe a GitOps workflow and how it improves deployment consistency.',
      'How do you architect monitoring and observability for a production system?' 
    ]
  },
  terraform: {
    easy: [
      'What is Terraform and how does it support Infrastructure as Code?',
      'How do you define reusable infrastructure modules in Terraform?',
      'Explain the difference between terraform plan and terraform apply.',
      'What is state management in Terraform and why is it important?',
      'How do you handle environment-specific infrastructure configuration?' 
    ],
    medium: [
      'How would you design a Terraform workflow for a multi-team environment?',
      'Explain how Terraform integrates with cloud provider APIs.',
      'What challenges arise when managing Terraform state remotely?',
      'How do you manage secrets and sensitive data in Terraform configurations?',
      'Describe best practices for writing maintainable Terraform code.'
    ],
    hard: [
      'How would you migrate existing infrastructure to Terraform?',
      'Explain how to design Terraform modules for scale and reuse.',
      'What strategies do you use for drift detection and remediation in Terraform?',
      'How would you implement a secure CI/CD pipeline for Terraform deployments?',
      'Describe how you would integrate Terraform with GitOps workflows.'
    ]
  },
  ansible: {
    easy: [
      'What is Ansible and how does it help automate infrastructure tasks?',
      'Explain the purpose of playbooks and roles in Ansible.',
      'How do you use inventory files in Ansible?',
      'What is the difference between ad hoc commands and playbooks in Ansible?',
      'How do you manage variables in Ansible?'
    ],
    medium: [
      'How would you organize Ansible roles for a large infrastructure project?',
      'Explain how Ansible handles idempotency.',
      'What are common strategies for managing Ansible secrets?',
      'Describe how you would test Ansible playbooks before deployment.',
      'How does Ansible integrate with CI/CD pipelines?' 
    ],
    hard: [
      'How would you design an Ansible-based automation framework for a hybrid cloud environment?',
      'Explain how Ansible Tower/AWX improves enterprise automation.',
      'What are the security implications of using Ansible for configuration management?',
      'How do you troubleshoot complex Ansible playbook failures?',
      'Describe how you would use Ansible to manage a fleet of container hosts.'
    ]
  },
  'github actions': {
    easy: [
      'What are GitHub Actions and when would you use them?',
      'Explain how a workflow file is structured in GitHub Actions.',
      'How do you trigger a GitHub Actions workflow?',
      'What are GitHub Actions runners?',
      'How do you store secrets in GitHub Actions?'
    ],
    medium: [
      'How would you design a CI/CD workflow using GitHub Actions?',
      'Explain how to reuse actions and workflows across repositories.',
      'What are best practices for organizing GitHub Actions workflows?',
      'How do you handle build artifacts and test reports in GitHub Actions?',
      'Describe how to troubleshoot a failing GitHub Actions job.'
    ],
    hard: [
      'How would you implement secure deployments with GitHub Actions?',
      'Explain advanced caching strategies in GitHub Actions.',
      'What are the trade-offs between self-hosted and GitHub-hosted runners?',
      'How do you ensure GitHub Actions workflows are maintainable at scale?',
      'Describe how you would integrate GitHub Actions with other deployment tools.'
    ]
  },
  'gitlab ci': {
    easy: [
      'What is GitLab CI and how does it fit into the GitLab ecosystem?',
      'Explain how you define stages in a GitLab CI pipeline.',
      'What is the purpose of a .gitlab-ci.yml file?',
      'How do you use GitLab CI runners?',
      'How do you store CI/CD variables in GitLab CI?'
    ],
    medium: [
      'How would you design a multi-stage GitLab CI pipeline?',
      'Explain how you handle pipeline dependencies and artifacts.',
      'What are common techniques for caching in GitLab CI?',
      'Describe how you monitor GitLab CI pipeline health.',
      'How do you implement pipeline security controls in GitLab CI?'
    ],
    hard: [
      'How would you migrate existing pipelines to GitLab CI?',
      'Explain how to scale GitLab CI runners for a large organization.',
      'What are the benefits of using GitLab CI for GitOps workflows?',
      'How do you handle rollout strategies like canary or blue-green in GitLab CI?',
      'Describe how you ensure compliance and auditability in GitLab CI.'
    ]
  },
  prometheus: {
    easy: [
      'What is Prometheus and what is it used for?',
      'Explain the basic Prometheus data model: metrics, labels, and time series.',
      'How do you scrape targets in Prometheus?',
      'What is a Prometheus alert rule?',
      'How do you visualize Prometheus metrics?'
    ],
    medium: [
      'How would you design Prometheus monitoring for a microservices architecture?',
      'Explain how Prometheus handles high-cardinality metrics.',
      'What are common Prometheus query patterns using PromQL?',
      'How do you manage Prometheus storage retention and performance?',
      'Describe how Prometheus integrates with Grafana.'
    ],
    hard: [
      'How would you scale Prometheus monitoring across multiple clusters?',
      'Explain strategies for alert tuning and noise reduction in Prometheus.',
      'What are the trade-offs between Prometheus federation and remote write?',
      'How do you ensure Prometheus reliability and disaster recovery?',
      'Describe how you would build a complete observability stack around Prometheus.'
    ]
  },
  grafana: {
    easy: [
      'What is Grafana and how is it used in monitoring?',
      'Explain how dashboards are organized in Grafana.',
      'What types of visualizations can you create in Grafana?',
      'How do you connect Grafana to a data source?',
      'What are Grafana alerts used for?'
    ],
    medium: [
      'How would you design an operational dashboard in Grafana?',
      'Explain how to manage Grafana users and permissions.',
      'What are Grafana panels and how do you customize them?',
      'How do you embed Grafana dashboards in other applications?',
      'Describe how Grafana integrates with alerting tools.'
    ],
    hard: [
      'How would you architect Grafana for a large enterprise environment?',
      'Explain how you would use Grafana Loki for log analytics.',
      'What are the best practices for managing Grafana at scale?',
      'How do you secure a Grafana deployment?',
      'Describe how you would implement a unified observability solution with Grafana.'
    ]
  },
  elk: {
    easy: [
      'What does ELK stand for and what is it used for?',
      'Explain the role of Elasticsearch in the ELK stack.',
      'What is Logstash used for?',
      'How does Kibana help visualize log data?',
      'Why is centralized logging important in production?'
    ],
    medium: [
      'How would you design a log ingestion pipeline using ELK?',
      'Explain how you manage index lifecycle policies in Elasticsearch.',
      'What strategies do you use to maintain search performance in ELK?',
      'How do you secure Elasticsearch and Kibana?',
      'Describe how you debug issues in an ELK deployment.'
    ],
    hard: [
      'How would you scale an ELK stack for a high-volume logging environment?',
      'Explain the trade-offs between different ELK storage and compute strategies.',
      'How do you handle data retention and archive policies in ELK?',
      'Describe how to integrate ELK with application monitoring and alerting.',
      'What are the reliability considerations for a mission-critical ELK deployment?' 
    ]
  },
  python: {
    easy: [
      'Explain the difference between lists, tuples, and dictionaries in Python.',
      'What are list comprehensions and when would you use them?',
      'How does Python handle memory management and garbage collection?',
      'What is the difference between == and is in Python?',
      'Explain decorators in Python with a simple example.'
    ],
    medium: [
      'Describe the GIL (Global Interpreter Lock) and its implications.',
      'How would you handle exceptions and implement custom exceptions in Python?',
      'Explain generators and yield keyword in Python.',
      'What are metaclasses and when would you use them?',
      'How does Python manage imports and what is the import resolution order?'
    ],
    hard: [
      'Design a Python application with concurrent processing using multiprocessing.',
      'Explain async/await and how asyncio works in Python.',
      'How would you implement a thread-safe singleton pattern in Python?',
      'Describe memory profiling and optimization techniques for Python applications.',
      'Design a scalable event-driven architecture using Python.'
    ]
  },
  sql: {
    easy: [
      'What is the difference between INNER JOIN and LEFT JOIN?',
      'Explain the purpose of GROUP BY and HAVING clauses.',
      'What are the different types of SQL indexes and when to use them?',
      'How do you write a basic SELECT query with WHERE conditions?',
      'Explain the difference between DELETE and TRUNCATE.'
    ],
    medium: [
      'Design a normalized database schema for an e-commerce application.',
      'How would you optimize a slow SQL query?',
      'Explain window functions and provide use cases.',
      'What are transactions and how do you ensure ACID compliance?',
      'Describe the difference between stored procedures and views.'
    ],
    hard: [
      'Design a partitioning strategy for a large database table.',
      'How would you handle data migration while maintaining zero downtime?',
      'Explain query optimization techniques including explain plans.',
      'Design a denormalization strategy for read-heavy analytics queries.',
      'How do you implement complex business logic using triggers and stored procedures?'
    ]
  },
  salesforce: {
    easy: [
      'What is Salesforce and what are its main modules?',
      'Explain the difference between objects and fields in Salesforce.',
      'What are the different types of fields in Salesforce?',
      'Describe what Salesforce AppExchange is.',
      'How do you create a simple custom object in Salesforce?'
    ],
    medium: [
      'Explain Salesforce profiles and permission sets.',
      'How do you automate business processes using workflows and flow?',
      'Describe the relationship between leads, accounts, and opportunities.',
      'How would you customize the Salesforce UI for different user roles?',
      'Explain Reports and Dashboards in Salesforce.'
    ],
    hard: [
      'Design a custom Salesforce solution for a complex sales process.',
      'How would you implement data security using organization-wide defaults?',
      'Explain Apex classes and triggers with real-world use cases.',
      'How do you integrate Salesforce with external systems via APIs?',
      'Design a data governance strategy for a multi-org Salesforce environment.'
    ]
  },
  crm: {
    easy: [
      'What is CRM and why is it important for businesses?',
      'Describe the main features of a CRM system.',
      'How does a CRM help improve customer relationships?',
      'What is the difference between operational and analytical CRM?',
      'Explain what customer lifecycle management means.'
    ],
    medium: [
      'How do you implement lead scoring in a CRM?',
      'Describe best practices for customer data management.',
      'How would you design a CRM migration strategy?',
      'Explain the importance of data quality in CRM systems.',
      'How do you measure CRM adoption and ROI?'
    ],
    hard: [
      'Design a CRM system for a complex enterprise sales process.',
      'How would you integrate CRM with marketing automation and analytics?',
      'Explain strategies for CRM data governance and compliance.',
      'How do you implement predictive analytics in CRM?',
      'Design a customer 360 view with data from multiple systems.'
    ]
  },
  'machine learning': {
    easy: [
      'What is supervised learning and how is it different from unsupervised learning?',
      'Explain the bias-variance trade-off in machine learning.',
      'What is a feature and why is feature selection important?',
      'Describe a simple classification problem and how you would solve it.',
      'What is overfitting and how can you prevent it?'
    ],
    medium: [
      'How do you evaluate a machine learning model using precision and recall?',
      'Explain gradient descent and why it is used.',
      'How would you handle missing data in a machine learning pipeline?',
      'Describe how cross-validation works and when to use it.',
      'How do you choose between a linear model and a tree-based model?'
    ],
    hard: [
      'Design a production-ready machine learning pipeline for real-time predictions.',
      'How would you deploy and monitor a model in production?',
      'Explain how you would tune hyperparameters for a deep learning model.',
      'Describe strategies for dealing with concept drift in deployed models.',
      'How would you scale training for very large datasets?'
    ]
  },
  'data science': {
    easy: [
      'What is the difference between descriptive and predictive analytics?',
      'Describe the main steps in a data science workflow.',
      'How do you clean and preprocess data before analysis?',
      'What is exploratory data analysis and why is it important?',
      'Why are visualizations useful in data science?'
    ],
    medium: [
      'How would you build a data pipeline to support analytics?',
      'Explain the difference between correlation and causation.',
      'How do you choose the right metrics for a data science project?',
      'Describe a scenario where you would use clustering vs classification.',
      'How do you validate the results of a statistical model?'
    ],
    hard: [
      'Design a data science solution for identifying churn risk in customers.',
      'How would you architect a scalable data analytics platform?',
      'Explain how to ensure data quality and lineage in a data science project.',
      'How do you operationalize machine learning and analytics for business users?',
      'Describe how to apply A/B testing in a data-driven product decision.'
    ]
  },
  ai: {
    easy: [
      'What is artificial intelligence and how does it differ from machine learning?',
      'Explain the concept of an intelligent agent.',
      'What are common applications of AI in business?',
      'How would you describe AI to a non-technical stakeholder?',
      'What role does data play in AI solutions?'
    ],
    medium: [
      'How would you evaluate the performance of an AI system?',
      'Explain ethical considerations when deploying AI products.',
      'What are the challenges of training AI models with biased data?',
      'Describe the difference between symbolic AI and statistical AI.',
      'How do you incorporate domain knowledge into an AI solution?'
    ],
    hard: [
      'Design an AI roadmap for a product that uses natural language understanding.',
      'How would you build a responsible AI governance process?',
      'Describe how to integrate AI with existing enterprise systems.',
      'What strategies do you use to make AI solutions interpretable?',
      'How would you evaluate and mitigate AI model drift over time?'
    ]
  },
  'computer vision': {
    easy: [
      'What is computer vision and where is it used?',
      'Describe a common image recognition task.',
      'Why is data labeling important in computer vision?',
      'What is image augmentation and why is it useful?',
      'Explain the role of convolutional neural networks in vision tasks.'
    ],
    medium: [
      'How would you build a simple object detection pipeline?',
      'Explain the difference between classification and segmentation.',
      'How do you evaluate the quality of a vision model?',
      'What are the challenges of working with video data?',
      'Describe transfer learning for computer vision applications.'
    ],
    hard: [
      'Design a production-ready architecture for a computer vision service.',
      'How would you optimize inference performance for vision models?',
      'Explain strategies to reduce bias in computer vision datasets.',
      'How do you handle edge cases in a deployed vision pipeline?',
      'Describe a scalable solution for real-time image analytics.'
    ]
  },
  'recommendation systems': {
    easy: [
      'What is a recommendation system and why do companies use it?',
      'Explain the difference between collaborative filtering and content-based filtering.',
      'What metrics are common for evaluating recommendations?',
      'How would you collect data for a recommendation engine?',
      'What is cold start and how does it affect recommendations?'
    ],
    medium: [
      'How would you design a hybrid recommendation approach?',
      'Explain how user segmentation helps recommendation quality.',
      'What are common challenges when scaling recommendation systems?',
      'How do you handle feedback loops in recommendation models?',
      'Describe personalization techniques for recommendation engines.'
    ],
    hard: [
      'Design a large-scale recommendation architecture for an e-commerce platform.',
      'How would you measure and mitigate bias in recommendations?',
      'Explain how to implement online learning for recommendations.',
      'What techniques help make recommendations explainable to users?',
      'How do you validate A/B tests for recommendation changes?'
    ]
  },
  analytics: {
    easy: [
      'What is analytics and how does it support business decisions?',
      'Describe the differences between descriptive, diagnostic, and predictive analytics.',
      'Why are dashboards useful for analytics teams?',
      'How do you choose the right metrics for a business problem?',
      'What is the role of storytelling in analytics?'
    ],
    medium: [
      'How would you design a reporting solution for stakeholders?',
      'Explain the difference between dashboards and ad hoc analytics.',
      'What are the common pitfalls when interpreting analytics results?',
      'How do you ensure analytics data is trustworthy?',
      'Describe how you would build an analytics workflow end to end.'
    ],
    hard: [
      'Design an analytics platform that supports real-time decision-making.',
      'How would you implement data governance for analytics use cases?',
      'Explain how to balance speed and accuracy in analytics reporting.',
      'What strategies help teams operationalize analytics insights?',
      'Describe how to integrate analytics with product development cycles.'
    ]
  },
  'data engineering': {
    easy: [
      'What is data engineering and how does it differ from data science?',
      'Explain the purpose of an ETL pipeline.',
      'What are common data storage options for engineering teams?',
      'How do you ensure data quality in a pipeline?',
      'What is the role of schema design in data engineering?'
    ],
    medium: [
      'How would you design a batch processing pipeline for large datasets?',
      'Explain the difference between a data lake and a data warehouse.',
      'What are best practices for data partitioning and indexing?',
      'How do you handle schema changes in production data pipelines?',
      'Describe the role of orchestration tools in data engineering.'
    ],
    hard: [
      'Design a scalable data platform that supports analytics and ML.',
      'How would you implement end-to-end data lineage and observability?',
      'Explain strategies for handling streaming and batch workloads together.',
      'How do you ensure fault tolerance in distributed data pipelines?',
      'Describe a governance model for sensitive data assets.'
    ]
  },
  mlops: {
    easy: [
      'What is MLOps and why does it matter?',
      'Explain the stages of a machine learning lifecycle.',
      'What is model versioning and why is it important?',
      'How do reproducibility and traceability apply to ML projects?',
      'What tools are commonly used for MLOps workflows?'
    ],
    medium: [
      'How would you design a CI/CD process for machine learning models?',
      'Explain how monitoring differs for models versus applications.',
      'How do you handle model rollback in production?',
      'What are the challenges of deployment automation for ML?',
      'Describe how to manage data drift in a deployed model.'
    ],
    hard: [
      'Design an MLOps pipeline for continuous training and deployment.',
      'How would you maintain model governance and compliance at scale?',
      'Explain how to implement automated testing for ML pipelines.',
      'What are the key elements of a model observability strategy?',
      'How do you balance experimentation speed with production stability?'
    ]
  },
  kubeflow: {
    easy: [
      'What is Kubeflow and why is it used in machine learning workflows?',
      'Explain how Kubeflow helps manage model training pipelines.',
      'Why is Kubeflow beneficial for ML teams deploying models at scale?',
      'How does Kubeflow promote reproducibility in ML experiments?',
      'What are the main components of a Kubeflow deployment?'
    ],
    medium: [
      'How would you deploy a model pipeline using Kubeflow?',
      'Explain the role of Kubeflow Pipelines in workflow orchestration.',
      'What are common challenges when scaling Kubeflow workloads?',
      'How do you monitor Kubeflow pipelines in production?',
      'Describe how Kubeflow integrates with Kubernetes.'
    ],
    hard: [
      'Design a scalable Kubeflow architecture for multi-team ML development.',
      'How would you manage versioning and reproducibility in Kubeflow?',
      'Explain how Kubeflow supports continuous training and deployment.',
      'What are the trade-offs between managed Kubeflow services and self-hosted deployments?',
      'How do you secure Kubeflow workflows in a shared environment?'
    ]
  },
  mlflow: {
    easy: [
      'What is MLflow and what problems does it solve?',
      'Explain the main MLflow components: Tracking, Projects, Models, and Registry.',
      'How does MLflow help with reproducible machine learning?',
      'What is the purpose of the MLflow tracking server?',
      'How do you log parameters and metrics in MLflow?'
    ],
    medium: [
      'How would you use MLflow to manage the model lifecycle?',
      'Explain the benefits of the MLflow Model Registry.',
      'What are common deployment targets supported by MLflow?',
      'How do you compare different MLflow experiments?',
      'Describe a process for model versioning using MLflow.'
    ],
    hard: [
      'Design an MLflow-based workflow for end-to-end model governance.',
      'How would you integrate MLflow with a complex data science stack?',
      'Explain strategies for scaling MLflow tracking for many models.',
      'What are the security considerations for MLflow deployment?',
      'How would you implement automated model promotion using MLflow?'
    ]
  },
  airflow: {
    easy: [
      'What is Apache Airflow and what is it used for?',
      'Explain the concept of a DAG in Airflow.',
      'How do you schedule workflows with Airflow?',
      'What are Airflow operators and sensors?',
      'Why is Airflow useful for data and ML pipelines?'
    ],
    medium: [
      'How would you design a data pipeline using Airflow?',
      'Explain how you handle failures and retries in Airflow.',
      'What are common practices for organizing Airflow DAGs?',
      'How do you monitor Airflow workflows in production?',
      'Describe how Airflow integrates with external systems.'
    ],
    hard: [
      'Design an Airflow deployment for a large-scale data platform.',
      'How would you optimize Airflow performance for many DAGs?',
      'Explain the trade-offs between Airflow and other orchestration tools.',
      'What strategies do you use for Airflow security and access control?',
      'How would you support dynamic workflows in Airflow?'
    ]
  },
  'explainable ai': {
    easy: [
      'What is explainable AI and why is it important?',
      'Describe a common use case for explainable AI.',
      'What is the difference between explainable AI and interpretable AI?',
      'How can explainable AI improve trust in models?',
      'What are simple techniques for explaining model behavior?'
    ],
    medium: [
      'How would you choose an explainability technique for a model?',
      'Explain how LIME or SHAP can help interpret model predictions.',
      'What are the challenges of applying explainable AI in production?',
      'How do you present explainable AI results to non-technical stakeholders?',
      'Describe a workflow that includes model explanation and validation.'
    ],
    hard: [
      'Design an explainable AI strategy for a regulated industry.',
      'How would you audit a model using explainable AI methods?',
      'Explain how to balance explainability and performance in a model.',
      'What are the risks of relying on explainable AI tools incorrectly?',
      'How do you document model explanations for compliance and governance?'
    ]
  },
  'model deployment': {
    easy: [
      'What does model deployment mean in an ML project?',
      'Explain the difference between online and batch model serving.',
      'What are the basic requirements for deploying a model?',
      'How do you evaluate whether a model is ready for deployment?',
      'What role does containerization play in deployment?'
    ],
    medium: [
      'How would you design a low-latency inference service?',
      'Explain deployment considerations for model scalability.',
      'What are typical strategies for versioning deployed models?',
      'How do you secure access to a deployed model endpoint?',
      'Describe a strategy for A/B testing model versions.'
    ],
    hard: [
      'Design a model deployment architecture for global traffic.',
      'How would you implement continuous delivery for machine learning?',
      'Explain strategies for managing model rollback and recovery.',
      'What methods help you monitor model performance in production?',
      'How would you scale model serving across multiple regions?'
    ]
  },
  'computer vision deployment': {
    easy: [
      'What are the key considerations for deploying a computer vision model?',
      'How would you choose between edge and cloud deployment for vision workloads?',
      'Explain the importance of inference latency in vision applications.',
      'What role does preprocessing play in deployed vision systems?',
      'How do you validate a deployed vision model before release?'
    ],
    medium: [
      'How would you design a deployment pipeline for a computer vision service?',
      'Explain how to manage model retraining for a vision application.',
      'What are common challenges when deploying vision models in production?',
      'How would you handle versioning for computer vision models?',
      'Describe deployment monitoring approaches for vision workloads.'
    ],
    hard: [
      'Design a scalable architecture for real-time computer vision inference.',
      'How would you ensure reliability for a deployed vision service under variable load?',
      'Explain strategies for reducing model drift in computer vision applications.',
      'What are the trade-offs between accuracy and latency in vision deployment?',
      'How would you integrate deployed vision models with a broader product pipeline?'
    ]
  },
  'model interpretability': {
    easy: [
      'What does model interpretability mean in machine learning?',
      'Why is interpretability important for AI systems?',
      'What are common techniques for explaining models?',
      'How would you choose between a simple and complex model based on interpretability?',
      'What is the difference between model interpretability and model accuracy?'
    ],
    medium: [
      'How would you explain model predictions to a non-technical stakeholder?',
      'Describe methods for interpreting tree-based models.',
      'What are SHAP values and how are they used?',
      'How do you detect bias using interpretability techniques?',
      'Explain how feature importance is calculated and used.'
    ],
    hard: [
      'Design an interpretability strategy for a high-stakes AI product.',
      'How would you compare interpretable models to black-box models in production?',
      'Explain how to create actionable insights from model explanations.',
      'What tools would you use to audit model interpretability over time?',
      'How do you balance regulatory requirements and model performance using interpretability?'
    ]
  },
  'business intelligence': {
    easy: [
      'What is business intelligence and why is it valuable?',
      'Explain the difference between business intelligence and analytics.',
      'What are common BI tools used in organizations?',
      'How does BI help with decision making?',
      'What is a BI dashboard and why is it useful?'
    ],
    medium: [
      'How would you design a BI solution for sales reporting?',
      'Explain the importance of data modeling for BI applications.',
      'What are common challenges when implementing BI systems?',
      'Describe how you would ensure data accuracy in a BI report.',
      'How do you use BI to identify business trends?' 
    ],
    hard: [
      'Design an enterprise BI platform that scales across departments.',
      'How would you integrate BI with operational systems and analytics pipelines?',
      'Explain strategies for BI governance and data stewardship.',
      'What metrics would you track to measure BI adoption and value?',
      'How would you enable self-service BI while maintaining data quality?'
    ]
  },
  'big data': {
    easy: [
      'What does big data mean and why is it important?',
      'Explain the three V’s of big data.',
      'What are common big data storage technologies?',
      'How do you handle data processing at scale?',
      'What is the role of distributed computing in big data?'
    ],
    medium: [
      'How would you choose between batch and stream processing?',
      'Explain how Hadoop and Spark differ.',
      'What are common challenges when working with very large datasets?',
      'How do you optimize performance for big data queries?',
      'Describe a use case for a data lake architecture.'
    ],
    hard: [
      'Design a high-throughput big data analytics platform.',
      'How would you ensure consistency across distributed data systems?',
      'Explain strategies for cost managing big data infrastructure.',
      'What are the trade-offs between storage and compute in big data?',
      'How would you implement governance for massive datasets?'
    ]
  },
  'feature engineering': {
    easy: [
      'What is feature engineering and why is it important?',
      'Explain how categorical features are handled in ML.',
      'What is feature scaling and when should you use it?',
      'How do you detect data leakage during feature engineering?',
      'What is the difference between raw features and engineered features?'
    ],
    medium: [
      'How do you choose which features to keep in a model?',
      'Describe how you would create new features from time-series data.',
      'What are common techniques for encoding categorical variables?',
      'How would you evaluate the impact of engineered features?',
      'Explain the role of feature selection in model performance.'
    ],
    hard: [
      'Design a feature store for reusable ML features.',
      'How would you automate feature engineering in a pipeline?',
      'Explain how to handle feature drift in production.',
      'What methods help you interpret complex engineered features?',
      'How would you manage feature dependencies across models?'
    ]
  },
  nlp: {
    easy: [
      'What is natural language processing and where is it used?',
      'Explain tokenization and why it matters in NLP.',
      'What is named entity recognition?',
      'Describe a simple use case for sentiment analysis.',
      'How do you preprocess text data for NLP tasks?'
    ],
    medium: [
      'How would you build a text classification model?',
      'Explain the difference between bag-of-words and word embeddings.',
      'What are common challenges in NLP projects?',
      'How do you evaluate the quality of an NLP model?',
      'Describe how transformers changed NLP development.'
    ],
    hard: [
      'Design a conversational AI system for customer support.',
      'How would you deploy an NLP model with real-time latency requirements?',
      'Explain how to handle multilingual text in an NLP pipeline.',
      'Describe techniques for reducing model bias in NLP.',
      'How would you use transfer learning for an NLP application?'
    ]
  },
  'deep learning': {
    easy: [
      'What is deep learning and how does it differ from traditional machine learning?',
      'Explain the concept of a neural network.',
      'What is an activation function?',
      'Describe one use case for convolutional neural networks.',
      'What is backpropagation?'
    ],
    medium: [
      'How would you prevent overfitting in a deep learning model?',
      'Explain the role of dropout in neural networks.',
      'What are common architectures for deep learning tasks?',
      'How do you choose between CNNs, RNNs, and transformers?',
      'Describe how batch normalization helps training.'
    ],
    hard: [
      'Design a deep learning architecture for image recognition.',
      'How would you optimize training time for a large neural network?',
      'Explain how to manage model versioning for deep learning models.',
      'What approaches do you use for explainability in deep learning?',
      'How would you scale distributed training across GPU clusters?'
    ]
  },
  'senior tech lead': {
    easy: [
      'How do you balance individual contribution with team leadership?',
      'Describe your process for code reviews and ensuring code quality.',
      'How do you handle a team member who is consistently missing deadlines?',
      'What are the most important qualities of a successful Tech Lead?',
      'How do you mentor junior developers on your team?'
    ],
    medium: [
      'How do you manage technical debt while meeting product delivery timelines?',
      'Describe a time you had to make a difficult technical trade-off. What was the outcome?',
      'How do you ensure your team stays aligned with the overall architectural vision?',
      'Explain your approach to cross-functional collaboration with Product and Design.',
      'How do you handle conflicts between developers regarding technical implementation?'
    ],
    hard: [
      'How do you scale a technical team while maintaining a high bar for engineering excellence?',
      'Describe how you lead your team through a major platform migration or architectural shift.',
      'How do you manage long-term technical roadmaps alongside short-term business priorities?',
      'What is your strategy for fostering a culture of continuous learning and innovation?',
      'How do you handle underperformance or toxicity within a high-performing engineering team?'
    ]
  },
  'engineering manager': {
    easy: [
      'What is your philosophy on 1-on-1 meetings?',
      'How do you handle conflict resolution within your team?',
      'Describe how you set goals and expectations for your direct reports.',
      'What do you believe are the key differences between a Tech Lead and an Engineering Manager?',
      'How do you support the career growth of your team members?'
    ],
    medium: [
      'How do you manage performance reviews and provide constructive feedback?',
      'Describe your approach to resource allocation and capacity planning.',
      'How do you build and maintain team morale during stressful or high-pressure periods?',
      'Explain how you handle "managing upwards" and reporting to executive leadership.',
      'How do you ensure diversity and inclusion are prioritized during the hiring process?'
    ],
    hard: [
      'How would you lead a team through a significant organizational change or restructuring?',
      'Describe your strategy for building a high-performance engineering culture from scratch.',
      'How do you balance the technical needs of the organization with the professional development of your team?',
      'What is your approach to long-term headcount planning and budget management?',
      'How do you handle crisis management during a major production outage or security incident?'
    ]
  },
  'product lead': {
    easy: [
      'How do you define a Product Roadmap?',
      'What metrics do you track to measure the success of a product feature?',
      'Describe how you prioritize a backlog of competing features.',
      'How do you gather and incorporate user feedback into the product development process?',
      'What is the difference between a Product Manager and a Product Lead?'
    ],
    medium: [
      'How do you balance short-term feature requests with long-term product vision?',
      'Describe a time you had to "kill" a feature or project. How did you handle it?',
      'How do you align stakeholders with different priorities on a single product strategy?',
      'Explain your process for conducting market research and competitive analysis.',
      'How do you communicate product updates and successes to the broader organization?'
    ],
    hard: [
      'Design a product strategy for entering a new, highly competitive market.',
      'How do you manage product-led growth vs. sales-led growth strategies?',
      'Describe how you lead a product organization through a major pivot in business strategy.',
      'How do you measure and optimize for long-term product-market fit?',
      'What is your approach to building a product culture that balances speed with quality and user value?'
    ]
  },
  'tech architect': {
    easy: [
      'What is the difference between Monolithic and Microservices architectures?',
      'How do you ensure scalability and high availability in your designs?',
      'Describe the importance of documentation in system architecture.',
      'What factors do you consider when choosing a database for a new project?',
      'Explain the concept of "Separation of Concerns."'
    ],
    medium: [
      'How do you design for system observability and monitoring?',
      'Describe your approach to evaluating and adopting new technologies.',
      'How do you handle data consistency in a distributed system (e.g., CAP theorem)?',
      'Explain how you manage cross-cutting concerns like security and authentication at the architectural level.',
      'How do you conduct an architectural review for a complex new feature?'
    ],
    hard: [
      'Design a global, multi-region architecture for a high-traffic, low-latency application.',
      'How do you manage architectural evolution and prevent system entropy over time?',
      'Describe your strategy for migrating a legacy monolith to a modern microservices architecture without downtime.',
      'How do you balance architectural purity with pragmatic business constraints and deadlines?',
      'Explain how you design for disaster recovery and business continuity in a cloud-native environment?'
    ]
  },
  kubernetes: {
    easy: [
      'What is a Pod in Kubernetes and how does it differ from a container?',
      'Explain the difference between a Deployment and a StatefulSet.',
      'What is the purpose of the kubectl command-line tool?',
      'Describe what a Node is in a Kubernetes cluster.',
      'What is a Namespace and why is it used?'
    ],
    medium: [
      'Explain the different Service types: ClusterIP, NodePort, and LoadBalancer.',
      'How does the Horizontal Pod Autoscaler (HPA) work?',
      'Describe the role of an Ingress controller and Ingress resources.',
      'What are ConfigMaps and Secrets, and how are they used?',
      'How do Readiness and Liveness probes differ?'
    ],
    hard: [
      'Design a multi-cluster strategy for high availability and disaster recovery.',
      'How would you troubleshoot a persistent CrashLoopBackOff at scale?',
      'Explain how Container Network Interface (CNI) plugins work in Kubernetes.',
      'Describe the architecture of the Kubernetes Control Plane (API Server, Scheduler, etcd).',
      'How would you implement RBAC (Role-Based Access Control) for a multi-tenant cluster?'
    ]
  },
  java: {
    easy: [
      'Explain the four pillars of Object-Oriented Programming (OOP) in Java.',
      'What is the difference between a HashMap and a HashTable?',
      'Describe the difference between final, finally, and finalize.',
      'What is the purpose of the static keyword in Java?',
      'Explain the difference between an Interface and an Abstract Class.'
    ],
    medium: [
      'Explain the Java Memory Model, specifically the difference between Heap and Stack.',
      'How do Java Streams differ from traditional loops for data processing?',
      'What is the difference between Checked and Unchecked exceptions?',
      'Describe how Garbage Collection works at a high level in the JVM.',
      'Explain the concept of Generics and why they are useful.'
    ],
    hard: [
      'Describe strategies for Garbage Collection tuning in a low-latency application.',
      'How would you implement a custom ClassLoader and when is it necessary?',
      'Explain memory leaks in Java and how to use profiling tools like JVisualVM or YourKit.',
      'Discuss the implementation of the Java Memory Model and happens-before relationships.',
      'How would you design a high-concurrency system using Java ExecutorService and Locks?'
    ]
  },
  'next.js': {
    easy: [
      'What is the difference between Server-Side Rendering (SSR) and Static Site Generation (SSG)?',
      'Explain the purpose of the pages directory and file-based routing.',
      'What are _app.js and _document.js used for in Next.js?',
      'How do you handle images efficiently using the next/image component?',
      'What is the purpose of the Link component in Next.js?'
    ],
    medium: [
      'Explain Incremental Static Regeneration (ISR) and its benefits.',
      'How does Middleware work in Next.js and what are common use cases?',
      'Describe how to create and use API Routes in a Next.js application.',
      'What is the difference between getStaticProps and getServerSideProps?',
      'How do you implement Dynamic Routing in Next.js?'
    ],
    hard: [
      'How would you optimize Core Web Vitals for a large-scale Next.js application?',
      'Describe strategies for managing global state in a Next.js app (Redux, Context, or Zustand).',
      'How do you integrate complex authentication providers with NextAuth.js?',
      'Explain how to implement custom webpack or swc configurations in next.config.js.',
      'Design a deployment strategy for a Next.js app on non-Vercel infrastructure.'
    ]
  },
  'project management': {
    easy: [
      'What are the key phases of a project lifecycle?',
      'How do you define project scope and why is it important?',
      'Describe how you manage stakeholder expectations throughout a project.',
      'What is a project charter and what information should it include?',
      'How do you prioritize tasks when faced with competing deadlines?'
    ],
    medium: [
      'Explain the Critical Path Method (CPM) and how it affects project timelines.',
      'How do you handle "scope creep" and manage change requests?',
      'Describe your process for identifying and mitigating project risks.',
      'How do you balance time, cost, and quality in project delivery?',
      'What strategies do you use for effective team communication in a remote setting?'
    ],
    hard: [
      'How would you recover a high-priority project that is significantly behind schedule?',
      'Design a resource management plan for multiple global projects with conflicting priorities.',
      'Explain how you would implement Agile at scale across a 500+ person organization.',
      'How do you manage external vendors and procurement in a complex project?',
      'Describe your approach to project post-mortems and continuous improvement.'
    ]
  },
  agile: {
    easy: [
      'What are the four core values of the Agile Manifesto?',
      'Explain the role of the Scrum Master in a Scrum team.',
      'What is a Sprint and how long does it typically last?',
      'Describe the purpose of the Daily Stand-up meeting.',
      'What is a User Story and how is it structured?'
    ],
    medium: [
      'Explain the difference between Story Point estimation and hour-based estimation.',
      'How do you run an effective Sprint Retrospective?',
      'What is Velocity and how should it be used (and not used) by stakeholders?',
      'Describe the difference between Scrum and Kanban.',
      'How do you handle dependencies between different Agile teams?'
    ],
    hard: [
      'How would you lead a transition from Waterfall to Agile in a legacy organization?',
      'Explain the concept of "Agile Maturity" and how you would measure it.',
      'How do you manage technical debt within a fast-paced Sprint cycle?',
      'Describe the challenges of implementing Agile in a fixed-price contract environment.',
      'How do you ensure long-term architectural vision in a purely Agile environment?'
    ]
  },
  leadership: {
    easy: [
      'What do you believe is the main difference between management and leadership?',
      'How do you motivate a team during a difficult or stressful period?',
      'Describe your approach to resolving a conflict between two team members.',
      'How do you ensure your team members understand their roles and responsibilities?',
      'Explain the importance of leading by example.'
    ],
    medium: [
      'How do you build and maintain a high-performance culture in your team?',
      'Describe your process for managing and coaching an underperforming team member.',
      'How do you delegate tasks effectively while maintaining accountability?',
      'Explain how you handle receiving and giving constructive feedback.',
      'How do you ensure diversity and inclusion are prioritized within your team?'
    ],
    hard: [
      'How would you lead a team through a major organizational change or layoff?',
      'Describe how you develop and communicate a long-term technical or strategic vision.',
      'How do you mentor and develop the next generation of leaders in your organization?',
      'Explain your strategy for managing executive stakeholders and managing upwards.',
      'How do you balance short-term delivery pressure with long-term team health and growth?'
    ]
  },
  go: {
    easy: [
      'What are the primary advantages of using Go (Golang)?',
      'Explain the difference between the var keyword and the short variable declaration :=.',
      'What is a Goroutine and how does it differ from a thread?',
      'How does Go handle error management?',
      'What are the basic data types available in Go?'
    ],
    medium: [
      'Explain the difference between buffered and unbuffered channels.',
      'What is an interface in Go, and how is it satisfied?',
      'Describe the purpose and usage of the select statement in Go.',
      'How do slices work in Go, and how are they different from arrays?',
      'Explain the purpose of the defer keyword and when it is executed.'
    ],
    hard: [
      'Describe the internal architecture of the Go Scheduler (the G-M-P model).',
      'How would you optimize a Go application for high-concurrency and low-latency?',
      'Explain how memory allocation works in Go, specifically stack vs. heap allocation.',
      'Discuss the implementation details of Go maps and how they handle collisions.',
      'How do you detect and prevent race conditions in Go applications?'
    ]
  },
  react: {
    easy: [
      'Explain the concept of components in React.',
      'What is the difference between functional and class components?',
      'How do you pass data from parent to child components in React?',
      'What is JSX and why is it useful?',
      'Explain the purpose of the useState hook.'
    ],
    medium: [
      'Explain the React lifecycle and lifecycle methods.',
      'How do you manage state and side effects in functional components?',
      'What are controlled and uncontrolled components?',
      'How would you optimize React performance?',
      'Explain the concept of keys in React lists.'
    ],
    hard: [
      'Design a complex component hierarchy with shared state management.',
      'How would you implement a custom hook for a specific use case?',
      'Explain fiber architecture and reconciliation in React.',
      'How do you handle performance monitoring and optimization in React applications?',
      'Design a scalable state management solution for a large React application.'
    ]
  },
  typescript: {
    easy: [
      'What is TypeScript and why would you use it?',
      'Explain the basic types in TypeScript.',
      'What is the difference between interfaces and types?',
      'How do you define function types in TypeScript?',
      'Explain generics in TypeScript with an example.'
    ],
    medium: [
      'Describe unions and intersection types in TypeScript.',
      'How would you use decorators in TypeScript?',
      'Explain conditional types and how they are useful.',
      'How do you handle optional chaining and nullish coalescing?',
      'What is type inference and when is it beneficial?'
    ],
    hard: [
      'Design a complex type system for a large application.',
      'How would you implement advanced TypeScript patterns like Builder or Factory?',
      'Explain utility types and when to use them.',
      'How do you optimize TypeScript compilation for large projects?',
      'Design a type-safe event system architecture.'
    ]
  },
  aws: {
    easy: [
      'What are the main AWS services and their use cases?',
      'Explain EC2 and how you would launch an instance.',
      'What is S3 and how is it used for storage?',
      'Describe the difference between RDS and DynamoDB.',
      'What is Lambda and serverless computing?'
    ],
    medium: [
      'How would you design a scalable architecture on AWS?',
      'Explain VPC, subnets, and security groups.',
      'How do you implement auto-scaling on AWS?',
      'Describe deployment strategies using AWS services.',
      'How would you implement disaster recovery on AWS?'
    ],
    hard: [
      'Design a multi-region, high-availability architecture on AWS.',
      'How would you optimize costs for large-scale AWS deployments?',
      'Explain AWS security best practices and compliance requirements.',
      'Design a real-time data pipeline using AWS services.',
      'How would you implement chaos engineering for AWS infrastructure?'
    ]
  },
  docker: {
    easy: [
      'What is Docker and how does containerization work?',
      'Explain the difference between images and containers.',
      'How do you create a Dockerfile?',
      'What is Docker Compose and when would you use it?',
      'How do you publish a Docker image to a registry?'
    ],
    medium: [
      'Describe best practices for writing efficient Dockerfiles.',
      'How would you implement health checks in Docker?',
      'Explain Docker networking and volume management.',
      'How do you debug containers in production?',
      'What is Docker security and how do you secure containers?'
    ],
    hard: [
      'Design a containerized microservices architecture.',
      'How would you implement container orchestration at scale?',
      'Explain Docker image optimization and layer caching strategies.',
      'Design a CI/CD pipeline with Docker integration.',
      'How would you handle container resource management and monitoring?'
    ]
  },
  mongodb: {
    easy: [
      'What is MongoDB and how does it differ from SQL databases?',
      'Explain documents and collections in MongoDB.',
      'How do you insert, read, and update documents?',
      'What are indexes in MongoDB and why are they important?',
      'Explain the difference between embedding and referencing.'
    ],
    medium: [
      'How would you design a MongoDB schema for a complex application?',
      'Describe aggregation pipeline and its use cases.',
      'How do you implement transactions in MongoDB?',
      'Explain replication and sharding in MongoDB.',
      'How would you optimize MongoDB query performance?'
    ],
    hard: [
      'Design a scalable MongoDB architecture for a high-traffic application.',
      'How would you migrate from SQL to MongoDB?',
      'Explain consistency models and trade-offs in distributed MongoDB.',
      'Design a real-time data synchronization system with MongoDB.',
      'How would you implement global scalability with MongoDB?'
    ]
  },
  default: {
    easy: [
      'Explain your approach to debugging a failing functionality.',
      'How do you prioritize tasks for a tight deadline?',
      'What do you consider when writing clean code?',
      'How do you keep current with technology trends and updates?',
      'Describe a successful collaboration with a cross-functional team.'
    ],
    medium: [
      'Describe a time when you refactored legacy code. What was your process?',
      'How do you design an API to be backward compatible?',
      'Explain trade-offs between different database choices in a project.',
      'How do you handle technical debt while maintaining delivery speed?',
      'Describe your incident response strategy for production outages.'
    ],
    hard: [
      'How would you design a scalable microservices architecture for a fast-growth team?',
      'What strategies do you use to ensure zero downtime deployments?',
      'Explain consistency models in distributed systems.',
      'How would you design a monitoring and alerting system for a global service?',
      'Describe security best practices in an end-to-end software delivery pipeline.'
    ]
  }
};

function shuffle(arr = []) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function normalizeSkill(skill = '') {
  const normalized = String(skill)
    .toLowerCase()
    .replace(/\.js$/g, '')
    .replace(/\s*\+\+$/, '')
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const aliases = {
    'node js': 'node',
    'nodejs': 'node',
    'reactjs': 'react',
    'react js': 'react',
    'nextjs': 'next.js',
    'next js': 'next.js',
    'senior tech lead': 'senior tech lead',
    'tech lead': 'senior tech lead',
    'engineering manager': 'engineering manager',
    'em': 'engineering manager',
    'product lead': 'product lead',
    'product manager': 'product lead',
    'tech architect': 'tech architect',
    'software architect': 'tech architect',
    'golang': 'go',
    'go lang': 'go',
    'csharp': 'c++',
    'typescript': 'typescript',
    'type script': 'typescript',
    'amazon web services': 'aws',
    'dynamo db': 'mongodb',
    'mongo db': 'mongodb',
    'customer support': 'customer service',
    'customer service associate': 'customer service',
    'support agent': 'customer service',
    'help desk': 'customer service',
    'call center': 'customer service',
    'technical support': 'technical support',
    'remote support': 'remote support',
    'quality assurance': 'quality assurance',
    'order management': 'order management',
    'customer experience': 'customer service',
    'ml': 'machine learning',
    'machine learning': 'machine learning',
    'artificial intelligence': 'ai',
    'ai': 'ai',
    'data science': 'data science',
    'datascience': 'data science',
    'deep learning': 'deep learning',
    'natural language processing': 'nlp',
    'nlp': 'nlp',
    'scikit learn': 'machine learning',
    'scikit-learn': 'machine learning',
    'sklearn': 'machine learning',
    'tensorflow': 'machine learning',
    'pytorch': 'machine learning',
    'pandas': 'data science',
    'numpy': 'data science',
    'computer vision': 'computer vision',
    'cv': 'computer vision',
    'recommendation systems': 'recommendation systems',
    'recommender systems': 'recommendation systems',
    'recommendation': 'recommendation systems',
    'analytics': 'analytics',
    'data analytics': 'analytics',
    'big data': 'big data',
    'feature engineering': 'feature engineering',
    'mlops': 'mlops',
    'mlo': 'mlops',
    'kubeflow': 'kubeflow',
    'mlflow': 'mlflow',
    'airflow': 'airflow',
    'mlops tooling': 'mlops',
    'tooling': 'mlops',
    'ai infrastructure': 'mlops',
    'dataops': 'mlops',
    'model deployment': 'model deployment',
    'model serving': 'model deployment',
    'etl': 'data engineering',
    'data pipeline': 'data engineering',
    'business intelligence': 'business intelligence',
    'bi': 'business intelligence',
    'computer vision deployment': 'computer vision deployment',
    'vision deployment': 'computer vision deployment',
    'model interpretability': 'model interpretability',
    'interpretability': 'model interpretability',
    'model explainability': 'model interpretability',
    'explainable ai': 'model interpretability',
    'ci': 'devops',
    'cd': 'devops',
    'ci cd': 'devops',
    'ci/cd': 'devops',
    'github actions': 'devops',
    'gitlab ci': 'devops',
    'jenkins': 'devops',
    'ansible': 'devops',
    'prometheus': 'devops',
    'grafana': 'devops',
    'elk': 'devops',
    'elastic stack': 'devops',
    'gitops': 'devops',
    'devsecops': 'devops',
    'argocd': 'devops',
    'helm': 'devops',
    'cloudformation': 'devops',
    'site reliability engineering': 'devops',
    'sre': 'devops'
  };
  return aliases[normalized] || normalized;
}

const technicalOnlyKeys = new Set([
  'javascript', 'node', 'python', 'java', 'c++', 'typescript', 'react', 'next.js', 'nestjs', 'django', 'flask', 'go',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ansible', 'github actions', 'gitlab ci', 'jenkins',
  'prometheus', 'grafana', 'elk', 'elastic stack', 'gitops', 'devsecops', 'argocd', 'helm', 'mlops', 'kubeflow',
  'mlflow', 'airflow', 'model deployment', 'model serving', 'computer vision', 'computer vision deployment',
  'model interpretability', 'explainable ai', 'feature engineering', 'big data', 'data engineering', 'analytics',
  'data science', 'machine learning', 'nlp', 'deep learning', 'sql', 'mongodb', 'react', 'node', 'docker', 'senior tech lead', 'tech architect'
]);

const nonTechnicalOnlyKeys = new Set([
  'customer service', 'customer support', 'technical support', 'remote support', 'help desk', 'call center',
  'logistics', 'quality assurance', 'crm', 'ticketing', 'order management', 'customer experience', 'communication',
  'sales', 'marketing', 'human resources', 'hr', 'recruitment', 'account management', 'customer success',
  'client relations', 'office administration', 'executive assistant', 'training', 'learning and development',
  'project management', 'business development', 'operations', 'supply chain', 'event management', 'public relations',
  'hospitality', 'finance', 'agile', 'leadership'
]);

function getLocalBankQuestions(skill, difficulty, targetCount, mode = 'technical') {
  const canonicalSkill = normalizeSkill(skill);
  const skillBank = localQuestionBank[canonicalSkill];
  const isAllowed = mode === 'nontechnical'
    ? nonTechnicalOnlyKeys.has(canonicalSkill)
    : technicalOnlyKeys.has(canonicalSkill);

  if (!isAllowed || !skillBank || !skillBank[difficulty]) {
    return [];
  }

  return shuffle([...skillBank[difficulty]]).slice(0, Math.min(targetCount, skillBank[difficulty].length));
}

async function generateQuestionsForMode(skills = [], targetPerLevel = 10, mode = 'technical') {
  console.log(`🔍 [QuestionService] Processing ${skills.length} skills in ${mode} mode:`, skills);
  const result = { easy: [], medium: [], hard: [] };
  const difficulties = ['easy', 'medium', 'hard'];

  for (const difficulty of difficulties) {
    console.log(`\n--- ${difficulty.toUpperCase()} LEVEL ---`);
    const finalQuestions = new Set();
    const missingSkills = [];

    for (const skill of skills) {
      const localQuestions = getLocalBankQuestions(skill, difficulty, targetPerLevel, mode);
      if (localQuestions.length > 0) {
        console.log(`✅ BANK HIT: "${skill}" (${localQuestions.length} questions)`);
        localQuestions.forEach(q => finalQuestions.add(`${normalizeSkill(skill)}: ${q}`));
      } else {
        console.log(`❌ BANK MISS: "${skill}" → NEEDS HF`);
        missingSkills.push(skill);
      }
    }

    console.log(`📊 BANK SUMMARY: ${finalQuestions.size}/${targetPerLevel} from bank, ${missingSkills.length} need HF`);

    if (finalQuestions.size < targetPerLevel && missingSkills.length > 0) {
      for (const skill of missingSkills) {
        const needed = targetPerLevel - finalQuestions.size;
        console.log(`🚀 Calling HF for "${skill}" (${needed} questions)`);

        let hfQuestions = [];
        try {
          hfQuestions = await generateQuestions(skill, difficulty, needed);
          console.log(`✅ HF SUCCESS "${skill}": ${hfQuestions.length} questions received`);
          hfQuestions.forEach(q => finalQuestions.add(`(${skill}) ${q}`));
        } catch (err) {
          console.error(`💥 HF FAILED "${skill}":`, err.message || err.toString());
        }

        if (finalQuestions.size < targetPerLevel && hfQuestions.length === 0) {
          console.log(`⚠️  Using local fallback for "${skill}" (${needed} questions)`);
          const fallbackQuestions = generateFallbackQuestions(skill, difficulty, needed);
          fallbackQuestions.forEach(q => finalQuestions.add(`${normalizeSkill(skill)}: ${q}`));
        }
      }
    }

    if (finalQuestions.size < targetPerLevel) {
      console.log(`⚠️  Using DEFAULT fallback: ${targetPerLevel - finalQuestions.size} questions`);
      const fallback = getLocalBankQuestions('default', difficulty, targetPerLevel - finalQuestions.size, 'technical');
      fallback.forEach(q => finalQuestions.add(`General: ${q}`));
    }

    console.log(`✅ FINAL ${difficulty}: ${finalQuestions.size} questions`);
    result[difficulty] = shuffle([...finalQuestions]).slice(0, targetPerLevel);
  }

  console.log(`\n🎉 RESULT SUMMARY:`, Object.values(result).map(l => l.length));
  return result;
}

async function generateTechnicalQuestions(skills = [], targetPerLevel = 10) {
  return generateQuestionsForMode(skills, targetPerLevel, 'technical');
}

async function generateNonTechnicalQuestions(skills = [], targetPerLevel = 10) {
  return generateQuestionsForMode(skills, targetPerLevel, 'nontechnical');
}

function generateFallbackQuestions(skill, difficulty, count) {
  const normalizedSkill = (skill || 'technical').replace(/[-_.]/g, ' ').trim();
  const isSupportSkill = /customer|support|service|help desk|call center|logistics|quality|order management|crm|ticketing|experience/.test(normalizedSkill);

  const templates = {
    easy: isSupportSkill ? [
      s => `Describe how you would provide excellent ${s} in a customer-facing role.`,
      s => `What does good ${s} look like in a service team?`,
      s => `How would you answer a customer question about ${s}?`,
      s => `Explain why ${s} is important for customer satisfaction.`,
      s => `How do you stay calm while handling ${s} challenges?`
    ] : [
      s => `What is ${s} and why is it useful in a technical role?`,
      s => `Explain the core concepts behind ${s}.`,
      s => `Describe a common beginner mistake when learning ${s}.`,
      s => `How would you introduce ${s} to someone new on your team?`,
      s => `What tools or libraries are commonly used with ${s}?`
    ],
    medium: isSupportSkill ? [
      s => `How would you handle a difficult customer situation involving ${s}?`,
      s => `Describe a process you would use to improve ${s} for your team.`,
      s => `What trade-offs do you consider when balancing ${s} and customer expectations?`,
      s => `How do you troubleshoot a service issue related to ${s}?`,
      s => `How would you measure success for ${s} in an operations team?`
    ] : [
      s => `How would you design a system using ${s}?`,
      s => `What are the main trade-offs when choosing ${s} for a project?`,
      s => `Describe a real-world problem that ${s} helps solve.`,
      s => `How would you troubleshoot a performance issue related to ${s}?`,
      s => `What are common architecture patterns for ${s}?`
    ],
    hard: isSupportSkill ? [
      s => `How would you build a resilient process around ${s}?`,
      s => `Describe the metrics you would track for ${s} performance.`,
      s => `What escalation path would you create for ${s} failures?`,
      s => `How would you design training around ${s} for a large support team?`,
      s => `Explain how you would improve ${s} using customer feedback.`
    ] : [
      s => `How would you optimize a large-scale application built with ${s}?`,
      s => `Describe the security risks and mitigation strategies for ${s}.`,
      s => `How do you evaluate the technical debt introduced by ${s}?`,
      s => `What advanced design patterns are useful when working with ${s}?`,
      s => `How would you build a resilient architecture using ${s}?`
    ]
  };

  const questionFns = templates[difficulty] || templates.medium;
  const questions = [];

  for (let i = 0; i < count; i += 1) {
    const fn = questionFns[i % questionFns.length];
    questions.push(fn(normalizedSkill));
  }

  return questions;
}

function generateHRQuestions(skills = [], jdCondition = 'job requirements', responsibilityText = 'key responsibilities') {
  const fixed = [
    'Tell me about yourself',
    'Why should we hire you?',
    'What are your strengths and weaknesses?',
    'Where do you see yourself in 5 years?',
    'Tell me about a challenge you faced and how you resolved it'
  ];

  const supportRelated = skills.some(skill => /customer|support|service|help desk|call center|logistics|quality|crm|ticketing|order management|customer experience/i.test(skill));
  const topSkills = skills.slice(0, 5);

  const skillBased = topSkills.flatMap((skill, index) => {
    if (!skill) return [];
    if (index === 0) return [`Tell me about a time you used ${skill}.`, `Describe a situation where you demonstrated ${skill}.`];
    return [`How do you handle ${skill} in a challenging situation?`];
  });

  const jdBased = [
    () => `How do you handle ${jdCondition} in your work?`,
    () => `How have you handled ${responsibilityText}?`,
    () => supportRelated
      ? 'Describe how you deliver a great customer experience while managing multiple priorities.'
      : 'Describe how you balance stakeholder expectations with project demands.',
    () => supportRelated
      ? 'How do you use empathy when resolving customer issues?'
      : 'How do you handle ambiguity in technical requirements?'
  ];

  const combined = [...fixed, ...skillBased, ...jdBased.map(fn => fn())];
  const seen = new Set();
  return combined.filter(q => {
    const normalized = q.trim().toLowerCase();
    if (seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

module.exports = {
  generateTechnicalQuestions,
  generateNonTechnicalQuestions,
  generateHRQuestions,
  shuffle,
};
