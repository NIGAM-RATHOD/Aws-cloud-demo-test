import { Question } from "@/lib/types";

export const cloudConceptsQuestions: Question[] = [
  {
    id: "cc-001",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which of the following is a benefit of cloud computing over traditional on-premises infrastructure?",
    options: [
      { id: "A", text: "Trade capital expense for variable expense" },
      { id: "B", text: "Guaranteed unlimited free compute capacity" },
      { id: "C", text: "Elimination of all operational responsibilities" },
      { id: "D", text: "Mandatory long-term hardware contracts" },
    ],
    correctAnswers: ["A"],
    explanation:
      "One of the core benefits of cloud computing is trading upfront capital expenditure (CapEx) for variable operational expenditure (OpEx) — you pay only for the compute resources you consume rather than investing heavily in data centers and servers up front.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-002",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Easy",
    type: "standard",
    question:
      "A startup wants to avoid guessing infrastructure capacity needs in advance. Which cloud benefit addresses this directly?",
    options: [
      { id: "A", text: "Stop guessing capacity" },
      { id: "B", text: "Go global in minutes" },
      { id: "C", text: "Increase speed and agility" },
      { id: "D", text: "Benefit from massive economies of scale" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS lets you scale resources up or down as needed, so businesses no longer need to predict capacity requirements far in advance and risk over- or under-provisioning.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-003",
    domain: "Cloud Concepts",
    topic: "Economics of Cloud",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company currently spends heavily on purchasing and maintaining physical servers that sit idle most of the time. Which cloud economic benefit would most directly reduce this waste?",
    options: [
      { id: "A", text: "Economies of scale from AWS's aggregated demand" },
      { id: "B", text: "Paying only for the compute capacity actually used" },
      { id: "C", text: "Eliminating the need for any IT staff" },
      { id: "D", text: "Fixed monthly billing regardless of usage" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Cloud computing allows organizations to pay only for the resources they consume, eliminating the waste associated with idle on-premises hardware that was sized for peak demand.",
    recommendedStudy: "AWS Pricing Overview - Pay-as-you-go model",
  },
  {
    id: "cc-004",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Easy",
    type: "standard",
    question: "What is an AWS Region?",
    options: [
      { id: "A", text: "A single data center" },
      {
        id: "B",
        text: "A geographic area containing multiple isolated Availability Zones",
      },
      { id: "C", text: "A single physical server rack" },
      { id: "D", text: "A content delivery edge location" },
    ],
    correctAnswers: ["B"],
    explanation:
      "An AWS Region is a physical geographic location that contains multiple, isolated Availability Zones, each consisting of one or more discrete data centers with redundant power, networking, and connectivity.",
    recommendedStudy: "AWS Global Infrastructure Overview",
  },
  {
    id: "cc-005",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS global infrastructure component is used to cache content closer to end users to reduce latency?",
    options: [
      { id: "A", text: "Availability Zone" },
      { id: "B", text: "Region" },
      { id: "C", text: "Edge Location" },
      { id: "D", text: "Placement Group" },
    ],
    correctAnswers: ["C"],
    explanation:
      "Edge locations are sites used by Amazon CloudFront to cache copies of content closer to end users, reducing latency for content delivery.",
    recommendedStudy: "AWS Global Infrastructure - Amazon CloudFront",
  },
  {
    id: "cc-006",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company requires its application to remain available even if an entire data center fails. What should the company deploy across?",
    options: [
      { id: "A", text: "Multiple Availability Zones within a Region" },
      { id: "B", text: "A single Availability Zone with more instances" },
      { id: "C", text: "A single edge location" },
      { id: "D", text: "One larger EC2 instance" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Availability Zones consist of one or more discrete data centers with redundant power and networking, physically separated from one another. Deploying across multiple AZs protects against the failure of a single data center.",
    recommendedStudy: "AWS Global Infrastructure - Availability Zones",
  },
  {
    id: "cc-007",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which pillar of the AWS Well-Architected Framework focuses on the ability to run workloads effectively, gain insight, and continually improve processes?",
    options: [
      { id: "A", text: "Security" },
      { id: "B", text: "Operational Excellence" },
      { id: "C", text: "Cost Optimization" },
      { id: "D", text: "Performance Efficiency" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Operational Excellence focuses on running and monitoring systems to deliver business value, and continually improving processes and procedures.",
    recommendedStudy: "AWS Well-Architected Framework Whitepaper",
  },
  {
    id: "cc-008",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which Well-Architected Framework pillar is primarily concerned with using computing resources efficiently and maintaining that efficiency as demand changes?",
    options: [
      { id: "A", text: "Reliability" },
      { id: "B", text: "Performance Efficiency" },
      { id: "C", text: "Security" },
      { id: "D", text: "Sustainability" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Performance Efficiency focuses on using IT and computing resources efficiently, including selecting the right resource types and sizes and adapting as requirements evolve.",
    recommendedStudy: "AWS Well-Architected Framework Whitepaper",
  },
  {
    id: "cc-009",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company's workload experiences an outage whenever a single component fails, and recovery requires manual intervention. Which Well-Architected pillar should the company focus on improving first?",
    options: [
      { id: "A", text: "Reliability" },
      { id: "B", text: "Cost Optimization" },
      { id: "C", text: "Performance Efficiency" },
      { id: "D", text: "Sustainability" },
    ],
    correctAnswers: ["A"],
    hint: "Think about the pillar that covers recovery from failures and automatic self-healing.",
    explanation:
      "The Reliability pillar covers the ability of a workload to recover from infrastructure or service disruptions, dynamically acquire resources, and mitigate disruptions such as misconfigurations or transient network issues.",
    recommendedStudy: "AWS Well-Architected Framework Whitepaper - Reliability Pillar",
  },
  {
    id: "cc-010",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the '6 R's' migration strategy involves moving an application to the cloud without making any changes to it?",
    options: [
      { id: "A", text: "Refactor" },
      { id: "B", text: "Rehost" },
      { id: "C", text: "Retire" },
      { id: "D", text: "Repurchase" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Rehosting, often called 'lift-and-shift,' involves moving an application to the cloud with no code changes, typically the fastest way to migrate.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-011",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company wants to migrate an application and take the opportunity to re-architect it to take full advantage of cloud-native features like serverless computing. Which migration strategy is this?",
    options: [
      { id: "A", text: "Rehost" },
      { id: "B", text: "Replatform" },
      { id: "C", text: "Refactor / Re-architect" },
      { id: "D", text: "Retain" },
    ],
    correctAnswers: ["C"],
    hint: "This strategy involves the most significant code and architecture changes among the 6 R's.",
    explanation:
      "Refactoring (or re-architecting) involves reimagining how an application is architected and developed, typically using cloud-native features such as serverless computing to improve agility and performance.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-012",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Medium",
    type: "standard",
    question:
      "A company decides an on-premises application should not be moved to the cloud at all right now. Which migration strategy does this represent?",
    options: [
      { id: "A", text: "Retain" },
      { id: "B", text: "Retire" },
      { id: "C", text: "Repurchase" },
      { id: "D", text: "Rehost" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Retain means keeping applications in the source environment, often because they were recently upgraded or migration is not currently justified.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-013",
    domain: "Cloud Concepts",
    topic: "Cloud Deployment Models",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which deployment model involves running some infrastructure on-premises and extending capacity to the cloud?",
    options: [
      { id: "A", text: "All-in cloud" },
      { id: "B", text: "On-premises" },
      { id: "C", text: "Hybrid" },
      { id: "D", text: "Private cloud only" },
    ],
    correctAnswers: ["C"],
    explanation:
      "A hybrid deployment connects cloud-based resources with existing on-premises infrastructure, often used during a gradual migration or when regulatory needs require some resources to remain on-premises.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-014",
    domain: "Cloud Concepts",
    topic: "Cloud Computing Models",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which cloud computing model gives the customer the most control over the operating system while AWS manages the physical hardware?",
    options: [
      { id: "A", text: "Software as a Service (SaaS)" },
      { id: "B", text: "Platform as a Service (PaaS)" },
      { id: "C", text: "Infrastructure as a Service (IaaS)" },
      { id: "D", text: "Function as a Service only" },
    ],
    correctAnswers: ["C"],
    explanation:
      "IaaS, such as Amazon EC2, provides the basic building blocks for cloud IT including networking, computers, and data storage, giving customers the highest level of flexibility and control over IT resources, including the OS.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-015",
    domain: "Cloud Concepts",
    topic: "Cloud Computing Models",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to use an email marketing tool without managing any servers, updates, or underlying infrastructure at all. Which model best fits this need?",
    options: [
      { id: "A", text: "IaaS" },
      { id: "B", text: "PaaS" },
      { id: "C", text: "SaaS" },
      { id: "D", text: "On-premises" },
    ],
    correctAnswers: ["C"],
    explanation:
      "SaaS provides a completed product run and managed entirely by the service provider — the end user simply uses the application without managing any underlying infrastructure.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-016",
    domain: "Cloud Concepts",
    topic: "Elasticity and Scalability",
    difficulty: "Medium",
    type: "scenario",
    question:
      "An e-commerce site experiences a sudden traffic spike during a flash sale and needs additional compute capacity automatically, then wants that capacity removed once the sale ends. Which cloud characteristic supports this?",
    options: [
      { id: "A", text: "High availability" },
      { id: "B", text: "Elasticity" },
      { id: "C", text: "Durability" },
      { id: "D", text: "Fault tolerance" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Elasticity is the ability of a system to acquire resources as demand increases and release resources automatically as demand decreases, matching capacity to actual need.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-017",
    domain: "Cloud Concepts",
    topic: "Agility and Speed",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which cloud benefit refers to the reduced time it takes to make resources available to developers, from weeks to minutes?",
    options: [
      { id: "A", text: "Increased speed and agility" },
      { id: "B", text: "Economies of scale" },
      { id: "C", text: "Trading capital expense for variable expense" },
      { id: "D", text: "Going global in minutes" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Cloud computing increases speed and agility because new IT resources are only a click away, dramatically reducing the time needed to make resources available for developers to experiment and innovate.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-018",
    domain: "Cloud Concepts",
    topic: "Cloud Adoption Framework",
    difficulty: "Hard",
    type: "standard",
    question:
      "The AWS Cloud Adoption Framework (AWS CAF) organizes guidance into perspectives. Which perspective focuses primarily on aligning IT strategy with business goals?",
    options: [
      { id: "A", text: "Platform Perspective" },
      { id: "B", text: "Business Perspective" },
      { id: "C", text: "Operations Perspective" },
      { id: "D", text: "Security Perspective" },
    ],
    correctAnswers: ["B"],
    hint: "This is one of the six CAF perspectives; think about which stakeholders own strategic alignment.",
    explanation:
      "The Business Perspective helps stakeholders such as business managers and finance ensure that cloud investments accelerate digital transformation goals and align IT strategy with business strategy.",
    recommendedStudy: "AWS Cloud Adoption Framework Whitepaper",
  },
  {
    id: "cc-019",
    domain: "Cloud Concepts",
    topic: "Economics of Cloud",
    difficulty: "Medium",
    type: "standard",
    question:
      "What does 'economies of scale' mean in the context of AWS pricing?",
    options: [
      {
        id: "A",
        text: "As AWS grows, it can negotiate better prices from suppliers and pass savings to customers",
      },
      { id: "B", text: "Prices increase as more customers use AWS" },
      { id: "C", text: "Each customer negotiates a unique fixed price" },
      { id: "D", text: "AWS charges a flat rate regardless of usage" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Because AWS aggregates usage from hundreds of thousands of customers, it achieves higher economies of scale, which translates into lower pay-as-you-go prices passed on to customers.",
    recommendedStudy: "AWS Pricing Overview",
  },
  {
    id: "cc-020",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS service allows you to deploy resources into multiple AWS Regions closest to your user base to reduce latency?",
    options: [
      { id: "A", text: "This is simply choosing the Region during resource creation" },
      { id: "B", text: "AWS Snowball" },
      { id: "C", text: "AWS Direct Connect only" },
      { id: "D", text: "AWS Config" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS lets customers deploy applications and infrastructure into multiple Regions around the world in minutes, so applications can run closer to end users and reduce latency — the 'go global in minutes' benefit.",
    recommendedStudy: "AWS Global Infrastructure Overview",
  },
  {
    id: "cc-021",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which pillar was added to the AWS Well-Architected Framework to address environmental impact and minimize resource usage?",
    options: [
      { id: "A", text: "Security" },
      { id: "B", text: "Sustainability" },
      { id: "C", text: "Reliability" },
      { id: "D", text: "Cost Optimization" },
    ],
    correctAnswers: ["B"],
    explanation:
      "The Sustainability pillar focuses on minimizing the environmental impacts of running cloud workloads, including energy efficiency and reducing resource waste.",
    recommendedStudy: "AWS Well-Architected Framework Whitepaper - Sustainability Pillar",
  },
  {
    id: "cc-022",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which statement correctly describes 'stop spending money running and maintaining data centers'?",
    options: [
      {
        id: "A",
        text: "It refers to focusing resources on projects that differentiate the business rather than infrastructure",
      },
      { id: "B", text: "It refers to eliminating the AWS Free Tier" },
      { id: "C", text: "It refers to using only Reserved Instances" },
      { id: "D", text: "It refers to removing all IT staff" },
    ],
    correctAnswers: ["A"],
    explanation:
      "This cloud benefit means organizations can focus their resources on projects that differentiate their business rather than on the undifferentiated heavy lifting of racking, stacking, and powering physical servers.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-023",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Medium",
    type: "scenario",
    question:
      "Which AWS service is most closely associated with Availability Zones being connected via high-bandwidth, low-latency networking?",
    options: [
      { id: "A", text: "Amazon VPC" },
      { id: "B", text: "AWS Global Infrastructure design" },
      { id: "C", text: "Amazon S3 Transfer Acceleration" },
      { id: "D", text: "AWS Direct Connect" },
    ],
    correctAnswers: ["B"],
    explanation:
      "AWS designs its global infrastructure so that Availability Zones within a Region are connected through high-bandwidth, low-latency networking, enabling synchronous replication between AZs.",
    recommendedStudy: "AWS Global Infrastructure Overview",
  },
  {
    id: "cc-024",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the 6 R's migration strategy involves moving to a different product, often switching to a SaaS platform?",
    options: [
      { id: "A", text: "Repurchase" },
      { id: "B", text: "Rehost" },
      { id: "C", text: "Replatform" },
      { id: "D", text: "Retain" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Repurchasing means moving to a different product, commonly by switching a custom-built application to a commercial SaaS product.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-025",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which migration strategy involves making minor cloud optimizations without changing the core architecture of the application, such as moving a database to a managed RDS instance?",
    options: [
      { id: "A", text: "Refactor" },
      { id: "B", text: "Replatform" },
      { id: "C", text: "Repurchase" },
      { id: "D", text: "Retire" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Replatforming ('lift, tinker, and shift') involves making a few cloud optimizations to achieve tangible benefits without changing the core architecture, such as moving a self-managed database to Amazon RDS.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-026",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Easy",
    type: "standard",
    question:
      "How many pillars does the current AWS Well-Architected Framework include?",
    options: [
      { id: "A", text: "Four" },
      { id: "B", text: "Five" },
      { id: "C", text: "Six" },
      { id: "D", text: "Seven" },
    ],
    correctAnswers: ["C"],
    explanation:
      "The AWS Well-Architected Framework has six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
    recommendedStudy: "AWS Well-Architected Framework Whitepaper",
  },
  {
    id: "cc-027",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A retail company wants to launch a new online storefront in three new countries within the next month without building new data centers. Which cloud benefit enables this most directly?",
    options: [
      { id: "A", text: "Go global in minutes" },
      { id: "B", text: "Stop guessing capacity" },
      { id: "C", text: "Trade capital expense for variable expense" },
      { id: "D", text: "Increase speed and agility" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS's global footprint of Regions lets businesses deploy applications to multiple geographic locations around the world with just a few clicks, enabling low-latency access for a global user base in minutes.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-028",
    domain: "Cloud Concepts",
    topic: "Cloud Computing Models",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A development team wants to deploy code without provisioning or managing any servers, and only wants to pay per request/execution. Which cloud computing model and matching AWS service best fits?",
    options: [
      { id: "A", text: "IaaS with Amazon EC2" },
      { id: "B", text: "Serverless computing with AWS Lambda" },
      { id: "C", text: "SaaS with Amazon Chime" },
      { id: "D", text: "PaaS with Amazon RDS" },
    ],
    correctAnswers: ["B"],
    hint: "Look for the model where you are billed based on function invocations rather than provisioned servers.",
    explanation:
      "Serverless computing (e.g., AWS Lambda) allows developers to build and run applications without provisioning or managing servers, billing based on the number of requests and compute time consumed rather than pre-allocated capacity.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 3: AWS Lambda",
  },
  {
    id: "cc-029",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which statement about AWS Availability Zones is correct?",
    options: [
      {
        id: "A",
        text: "Each Availability Zone consists of one or more discrete data centers with redundant power and networking",
      },
      { id: "B", text: "An Availability Zone spans multiple Regions" },
      { id: "C", text: "There is only one Availability Zone per Region" },
      { id: "D", text: "Availability Zones share the same power grid to reduce cost" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Availability Zones are physically separate locations within a Region, each with independent power, cooling, and networking, to isolate faults and provide high availability.",
    recommendedStudy: "AWS Global Infrastructure Overview",
  },
  {
    id: "cc-030",
    domain: "Cloud Concepts",
    topic: "Cloud Adoption Framework",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS CAF perspective is primarily concerned with using cloud technologies to improve delivery and support of applications?",
    options: [
      { id: "A", text: "Governance Perspective" },
      { id: "B", text: "Platform Perspective" },
      { id: "C", text: "Security Perspective" },
      { id: "D", text: "People Perspective" },
    ],
    correctAnswers: ["B"],
    explanation:
      "The Platform Perspective helps technology leaders design, implement, and optimize architectures on AWS, including modernizing existing applications and implementing new cloud-native solutions.",
    recommendedStudy: "AWS Cloud Adoption Framework Whitepaper",
  },
  {
    id: "cc-031",
    domain: "Cloud Concepts",
    topic: "Elasticity and Scalability",
    difficulty: "Easy",
    type: "standard",
    question:
      "What is the difference between scalability and elasticity in cloud computing?",
    options: [
      {
        id: "A",
        text: "Scalability is the ability to increase capacity; elasticity includes both scaling up and automatically scaling down",
      },
      { id: "B", text: "They are the exact same concept with no difference" },
      { id: "C", text: "Elasticity only applies to storage, scalability only to compute" },
      { id: "D", text: "Scalability requires manual intervention only" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Scalability refers to the ability to increase or decrease resources as needed to meet demand, while elasticity emphasizes the automatic, dynamic acquisition and release of resources in response to real-time demand.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-032",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A financial services firm currently over-provisions servers by 300% to handle rare peak loads during month-end reporting. Which combination of cloud benefits would most reduce wasted spend while maintaining performance during peaks?",
    options: [
      { id: "A", text: "Elasticity and pay-as-you-go pricing" },
      { id: "B", text: "Fixed long-term contracts and dedicated hardware" },
      { id: "C", text: "Increasing the number of on-premises servers" },
      { id: "D", text: "Manually provisioning servers once per year" },
    ],
    correctAnswers: ["A"],
    hint: "Consider the benefit that automatically matches provisioned capacity to real-time demand and how billing is structured.",
    explanation:
      "Elasticity allows the firm to automatically scale up compute capacity only during month-end peaks and scale back down afterward, and pay-as-you-go pricing ensures they only pay for what they use, eliminating the cost of maintaining permanently over-provisioned hardware.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-033",
    domain: "Cloud Concepts",
    topic: "Global Infrastructure",
    difficulty: "Easy",
    type: "standard",
    question:
      "As of recent years, AWS Regions are composed of a minimum of how many Availability Zones?",
    options: [
      { id: "A", text: "One" },
      { id: "B", text: "Two" },
      { id: "C", text: "Three" },
      { id: "D", text: "Five" },
    ],
    correctAnswers: ["C"],
    explanation:
      "AWS Regions are designed to contain a minimum of three Availability Zones, helping ensure high availability and fault tolerance for workloads deployed across multiple AZs.",
    recommendedStudy: "AWS Global Infrastructure Overview",
  },
  {
    id: "cc-034",
    domain: "Cloud Concepts",
    topic: "Well-Architected Framework",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A team wants to evaluate their workload's architecture against AWS best practices using a free, structured self-service tool. Which tool should they use?",
    options: [
      { id: "A", text: "AWS Trusted Advisor only" },
      { id: "B", text: "AWS Well-Architected Tool" },
      { id: "C", text: "AWS Config" },
      { id: "D", text: "AWS Budgets" },
    ],
    correctAnswers: ["B"],
    explanation:
      "The AWS Well-Architected Tool is a free service that reviews the state of workloads against the six pillars of the Well-Architected Framework and provides recommendations for improvement.",
    recommendedStudy: "AWS Well-Architected Tool Documentation",
  },
  {
    id: "cc-035",
    domain: "Cloud Concepts",
    topic: "Cloud Deployment Models",
    difficulty: "Medium",
    type: "standard",
    question:
      "A company that must keep certain regulated workloads on-premises but wants to burst additional compute capacity to AWS during peak periods should use which deployment model?",
    options: [
      { id: "A", text: "All-in cloud" },
      { id: "B", text: "Hybrid deployment" },
      { id: "C", text: "SaaS-only deployment" },
      { id: "D", text: "Single Availability Zone deployment" },
    ],
    correctAnswers: ["B"],
    explanation:
      "A hybrid deployment model connects on-premises infrastructure with cloud resources, which is well suited for organizations with regulatory constraints who still want to take advantage of elastic cloud capacity for bursting workloads.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-036",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS Cloud Practitioner Essentials concept best describes 'increased speed and agility'?",
    options: [
      {
        id: "A",
        text: "New resources are available in minutes, lowering the cost of experimentation and innovation",
      },
      { id: "B", text: "Only large enterprises can afford compute resources" },
      { id: "C", text: "Resources take weeks to provision" },
      { id: "D", text: "Development teams must request hardware from procurement" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Because new IT resources are only a click away, organizations can reduce the time to make those resources available from weeks to minutes, dramatically increasing agility and lowering the cost of experimentation.",
    recommendedStudy: "AWS Cloud Practitioner Essentials - Module 1: Cloud Concepts",
  },
  {
    id: "cc-037",
    domain: "Cloud Concepts",
    topic: "Migration Strategies",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company determines that a legacy internal tool is no longer used by any employees and simply plans to shut it down rather than migrate it. Which 6 R's strategy is this?",
    options: [
      { id: "A", text: "Retire" },
      { id: "B", text: "Retain" },
      { id: "C", text: "Rehost" },
      { id: "D", text: "Repurchase" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Retiring means identifying assets that are no longer useful and can simply be turned off, which also reduces the overall migration scope and ongoing licensing/support costs.",
    recommendedStudy: "AWS Cloud Adoption Framework - Migration Strategies (6 R's)",
  },
  {
    id: "cc-038",
    domain: "Cloud Concepts",
    topic: "Cloud Value Proposition",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the following best distinguishes capital expenditure (CapEx) from operational expenditure (OpEx) in the context of cloud economics?",
    options: [
      {
        id: "A",
        text: "CapEx is upfront investment in physical assets, while OpEx is ongoing pay-as-you-go spending",
      },
      { id: "B", text: "CapEx and OpEx are interchangeable accounting terms" },
      { id: "C", text: "OpEx always requires a large upfront payment" },
      { id: "D", text: "CapEx refers only to cloud subscription fees" },
    ],
    correctAnswers: ["A"],
    explanation:
      "CapEx refers to upfront investments such as purchasing physical servers, whereas OpEx refers to ongoing, variable costs such as the pay-as-you-go fees charged for cloud resource consumption.",
    recommendedStudy: "AWS Pricing Overview - CapEx vs OpEx",
  },
];
