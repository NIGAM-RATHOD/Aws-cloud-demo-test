import { Question } from "@/lib/types";

export const technologyQuestions: Question[] = [
  {
    id: "tech-001",
    domain: "Technology",
    topic: "EC2",
    difficulty: "Easy",
    type: "standard",
    question: "What is Amazon EC2?",
    options: [
      { id: "A", text: "A resizable compute capacity service in the cloud" },
      { id: "B", text: "A managed relational database service" },
      { id: "C", text: "An object storage service" },
      { id: "D", text: "A DNS web service" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon EC2 (Elastic Compute Cloud) provides resizable, secure compute capacity in the cloud in the form of virtual servers called instances.",
    recommendedStudy: "Amazon EC2 Documentation - Overview",
  },
  {
    id: "tech-002",
    domain: "Technology",
    topic: "EC2 Pricing Models",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company runs a batch processing job that is fault-tolerant and can be interrupted at any time. Which EC2 purchasing option offers the greatest cost savings for this workload?",
    options: [
      { id: "A", text: "On-Demand Instances" },
      { id: "B", text: "Spot Instances" },
      { id: "C", text: "Reserved Instances" },
      { id: "D", text: "Dedicated Hosts" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Spot Instances let you use spare EC2 capacity at up to a 90% discount compared to On-Demand prices, making them ideal for fault-tolerant, flexible workloads that can handle interruption, such as batch jobs.",
    recommendedStudy: "Amazon EC2 Pricing - Spot Instances",
  },
  {
    id: "tech-003",
    domain: "Technology",
    topic: "EC2 Pricing Models",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company has a steady-state database workload that will run continuously for the next three years. Which pricing option offers the best cost savings?",
    options: [
      { id: "A", text: "On-Demand Instances" },
      { id: "B", text: "Spot Instances" },
      { id: "C", text: "Reserved Instances" },
      { id: "D", text: "Free Tier only" },
    ],
    correctAnswers: ["C"],
    explanation:
      "Reserved Instances provide a significant discount (up to 72%) compared to On-Demand pricing in exchange for a commitment to a consistent instance configuration for a 1- or 3-year term, ideal for steady-state workloads.",
    recommendedStudy: "Amazon EC2 Pricing - Reserved Instances",
  },
  {
    id: "tech-004",
    domain: "Technology",
    topic: "EC2 Pricing Models",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which EC2 pricing model allows you to pay for compute capacity by the second/hour with no long-term commitments?",
    options: [
      { id: "A", text: "On-Demand Instances" },
      { id: "B", text: "Reserved Instances" },
      { id: "C", text: "Savings Plans" },
      { id: "D", text: "Dedicated Hosts" },
    ],
    correctAnswers: ["A"],
    explanation:
      "On-Demand Instances let you pay for compute capacity by the hour or second with no long-term commitments, ideal for unpredictable workloads or short-term needs.",
    recommendedStudy: "Amazon EC2 Pricing - On-Demand",
  },
  {
    id: "tech-005",
    domain: "Technology",
    topic: "Amazon S3",
    difficulty: "Easy",
    type: "standard",
    question: "What type of storage does Amazon S3 provide?",
    options: [
      { id: "A", text: "Block storage" },
      { id: "B", text: "Object storage" },
      { id: "C", text: "File storage only" },
      { id: "D", text: "In-memory storage" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Amazon S3 is an object storage service that stores data as objects within buckets, ideal for unstructured data such as images, videos, backups, and static website files.",
    recommendedStudy: "Amazon S3 Documentation - Overview",
  },
  {
    id: "tech-006",
    domain: "Technology",
    topic: "S3 Storage Classes",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company has log files that are accessed frequently for the first 30 days and then rarely accessed afterward, but must be retrievable within milliseconds if needed. Which S3 storage class is most cost-effective for the archival phase?",
    options: [
      { id: "A", text: "S3 Standard" },
      { id: "B", text: "S3 Standard-Infrequent Access (S3 Standard-IA)" },
      { id: "C", text: "S3 Glacier Deep Archive" },
      { id: "D", text: "S3 Intelligent-Tiering only" },
    ],
    correctAnswers: ["B"],
    explanation:
      "S3 Standard-IA is designed for data that is accessed less frequently but requires rapid, millisecond access when needed, at a lower storage cost than S3 Standard, with a retrieval fee.",
    recommendedStudy: "Amazon S3 Storage Classes",
  },
  {
    id: "tech-007",
    domain: "Technology",
    topic: "S3 Storage Classes",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A media company needs to retain regulatory compliance archives for 10 years, accessed maybe once a year, and retrieval time of 12 hours is acceptable. Which storage class minimizes cost?",
    options: [
      { id: "A", text: "S3 Glacier Deep Archive" },
      { id: "B", text: "S3 Standard" },
      { id: "C", text: "S3 One Zone-IA" },
      { id: "D", text: "S3 Standard-IA" },
    ],
    correctAnswers: ["A"],
    explanation:
      "S3 Glacier Deep Archive offers the lowest-cost storage class, designed for long-term retention of data accessed rarely (once or twice a year), with retrieval times of within 12 hours or more.",
    recommendedStudy: "Amazon S3 Storage Classes - S3 Glacier Deep Archive",
  },
  {
    id: "tech-008",
    domain: "Technology",
    topic: "S3 Storage Classes",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company has data with unpredictable and changing access patterns and wants AWS to automatically move objects between access tiers to optimize cost without performance impact or operational overhead. Which storage class should they use?",
    options: [
      { id: "A", text: "S3 Intelligent-Tiering" },
      { id: "B", text: "S3 One Zone-IA" },
      { id: "C", text: "S3 Standard" },
      { id: "D", text: "S3 Glacier Instant Retrieval" },
    ],
    correctAnswers: ["A"],
    hint: "Look for the storage class specifically designed to monitor access patterns and move objects between tiers automatically.",
    explanation:
      "S3 Intelligent-Tiering automatically moves objects between access tiers based on changing access patterns, without performance impact, operational overhead, or retrieval fees, making it ideal for unpredictable workloads.",
    recommendedStudy: "Amazon S3 Storage Classes - S3 Intelligent-Tiering",
  },
  {
    id: "tech-009",
    domain: "Technology",
    topic: "EBS vs S3 vs EFS",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company needs shared file storage that can be mounted concurrently by multiple EC2 instances across multiple Availability Zones. Which service should they use?",
    options: [
      { id: "A", text: "Amazon EBS" },
      { id: "B", text: "Amazon EFS" },
      { id: "C", text: "Amazon S3 Glacier" },
      { id: "D", text: "Instance store" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Amazon EFS (Elastic File System) is a managed, scalable file storage service that can be mounted concurrently by multiple EC2 instances across multiple Availability Zones, ideal for shared file storage.",
    recommendedStudy: "Amazon EFS Documentation",
  },
  {
    id: "tech-010",
    domain: "Technology",
    topic: "EBS vs S3 vs EFS",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS storage service provides block-level storage volumes that attach to a single EC2 instance (in most configurations)?",
    options: [
      { id: "A", text: "Amazon EBS" },
      { id: "B", text: "Amazon S3" },
      { id: "C", text: "Amazon EFS" },
      { id: "D", text: "AWS Storage Gateway" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon EBS (Elastic Block Store) provides persistent block-level storage volumes for use with EC2 instances, functioning like a virtual hard drive attached to an instance.",
    recommendedStudy: "Amazon EBS Documentation",
  },
  {
    id: "tech-011",
    domain: "Technology",
    topic: "Amazon VPC",
    difficulty: "Easy",
    type: "standard",
    question: "What is the primary purpose of Amazon VPC?",
    options: [
      { id: "A", text: "To provide a logically isolated section of the AWS Cloud for launching resources" },
      { id: "B", text: "To store objects in buckets" },
      { id: "C", text: "To send email notifications" },
      { id: "D", text: "To manage billing alerts" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon VPC lets you provision a logically isolated virtual network where you can launch AWS resources, with full control over IP address ranges, subnets, route tables, and gateways.",
    recommendedStudy: "Amazon VPC Documentation - Overview",
  },
  {
    id: "tech-012",
    domain: "Technology",
    topic: "Amazon VPC",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants EC2 instances in a private subnet to access the internet for software updates but must prevent inbound connections initiated from the internet. What should they use?",
    options: [
      { id: "A", text: "An internet gateway attached directly to the private subnet" },
      { id: "B", text: "A NAT gateway in a public subnet" },
      { id: "C", text: "A VPN connection only" },
      { id: "D", text: "Making the subnet public" },
    ],
    correctAnswers: ["B"],
    explanation:
      "A NAT gateway, placed in a public subnet, allows instances in a private subnet to initiate outbound connections to the internet (e.g., for updates) while preventing the internet from initiating inbound connections to those instances.",
    recommendedStudy: "Amazon VPC Documentation - NAT Gateways",
  },
  {
    id: "tech-013",
    domain: "Technology",
    topic: "Amazon VPC",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company wants to privately connect its VPC to Amazon S3 without traversing the public internet and without using a NAT gateway. What should it implement?",
    options: [
      { id: "A", text: "A VPC endpoint (gateway endpoint) for S3" },
      { id: "B", text: "A Direct Connect connection only" },
      { id: "C", text: "An internet gateway" },
      { id: "D", text: "A public NAT instance" },
    ],
    correctAnswers: ["A"],
    hint: "Think about the VPC feature that provides private connectivity to supported AWS services without needing an internet gateway or NAT device.",
    explanation:
      "A VPC endpoint (specifically a gateway endpoint for S3 or DynamoDB) enables private connectivity between a VPC and supported AWS services without requiring an internet gateway, NAT device, or public IP address.",
    recommendedStudy: "Amazon VPC Documentation - VPC Endpoints",
  },
  {
    id: "tech-014",
    domain: "Technology",
    topic: "Elastic Load Balancing",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is the primary function of Elastic Load Balancing (ELB)?",
    options: [
      { id: "A", text: "Automatically distribute incoming application traffic across multiple targets" },
      { id: "B", text: "Store static website files" },
      { id: "C", text: "Provide DNS resolution" },
      { id: "D", text: "Encrypt data at rest" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Elastic Load Balancing automatically distributes incoming application traffic across multiple targets, such as EC2 instances, containers, and IP addresses, improving availability and fault tolerance.",
    recommendedStudy: "Elastic Load Balancing Documentation",
  },
  {
    id: "tech-015",
    domain: "Technology",
    topic: "Auto Scaling",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A web application needs to automatically add EC2 instances during traffic spikes and remove them when traffic decreases, while maintaining a minimum number of healthy instances at all times. Which service enables this?",
    options: [
      { id: "A", text: "AWS Auto Scaling" },
      { id: "B", text: "Amazon Route 53" },
      { id: "C", text: "AWS Direct Connect" },
      { id: "D", text: "AWS Snowball" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Auto Scaling monitors applications and automatically adjusts capacity to maintain steady, predictable performance, adding or removing EC2 instances according to defined scaling policies and minimum/maximum thresholds.",
    recommendedStudy: "AWS Auto Scaling Documentation",
  },
  {
    id: "tech-016",
    domain: "Technology",
    topic: "Serverless Computing",
    difficulty: "Easy",
    type: "standard",
    question: "What is AWS Lambda?",
    options: [
      { id: "A", text: "A serverless compute service that runs code in response to events" },
      { id: "B", text: "A managed NoSQL database" },
      { id: "C", text: "A content delivery network" },
      { id: "D", text: "A virtual private network service" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Lambda lets you run code without provisioning or managing servers, automatically scaling and charging only for the compute time consumed while your code is running, in response to triggers such as API calls or file uploads.",
    recommendedStudy: "AWS Lambda Documentation - Overview",
  },
  {
    id: "tech-017",
    domain: "Technology",
    topic: "Databases",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS service is a managed relational database service supporting engines like MySQL, PostgreSQL, and SQL Server?",
    options: [
      { id: "A", text: "Amazon RDS" },
      { id: "B", text: "Amazon DynamoDB" },
      { id: "C", text: "Amazon S3" },
      { id: "D", text: "Amazon Redshift" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon RDS (Relational Database Service) is a managed service that makes it easy to set up, operate, and scale relational databases such as MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server.",
    recommendedStudy: "Amazon RDS Documentation",
  },
  {
    id: "tech-018",
    domain: "Technology",
    topic: "Databases",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company needs a database for a high-traffic gaming leaderboard requiring single-digit millisecond latency and flexible schema. Which AWS database service is best suited?",
    options: [
      { id: "A", text: "Amazon RDS" },
      { id: "B", text: "Amazon DynamoDB" },
      { id: "C", text: "Amazon Redshift" },
      { id: "D", text: "AWS Database Migration Service" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Amazon DynamoDB is a fully managed, serverless NoSQL key-value database delivering single-digit millisecond performance at any scale, well suited for use cases such as gaming leaderboards and session state.",
    recommendedStudy: "Amazon DynamoDB Documentation",
  },
  {
    id: "tech-019",
    domain: "Technology",
    topic: "Databases",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to run complex analytical queries and business intelligence reporting across petabytes of structured data using a data warehouse. Which service fits best?",
    options: [
      { id: "A", text: "Amazon Redshift" },
      { id: "B", text: "Amazon DynamoDB" },
      { id: "C", text: "Amazon ElastiCache" },
      { id: "D", text: "AWS Snowmobile" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Redshift is a fully managed, petabyte-scale data warehouse service optimized for complex analytical queries and business intelligence workloads across large datasets.",
    recommendedStudy: "Amazon Redshift Documentation",
  },
  {
    id: "tech-020",
    domain: "Technology",
    topic: "Databases",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company wants to migrate its on-premises Oracle database to Amazon Aurora with minimal downtime while continuously replicating ongoing changes during the migration window. Which service should they use?",
    options: [
      { id: "A", text: "AWS Database Migration Service (AWS DMS)" },
      { id: "B", text: "AWS Snowball" },
      { id: "C", text: "Amazon Redshift Spectrum" },
      { id: "D", text: "AWS Direct Connect" },
    ],
    correctAnswers: ["A"],
    hint: "This service is purpose-built for migrating databases with minimal downtime and can also perform continuous data replication.",
    explanation:
      "AWS Database Migration Service (AWS DMS) helps migrate databases to AWS quickly and securely, supporting continuous data replication with minimal downtime, and can also perform schema conversion in tandem with AWS Schema Conversion Tool for heterogeneous migrations.",
    recommendedStudy: "AWS Database Migration Service Documentation",
  },
  {
    id: "tech-021",
    domain: "Technology",
    topic: "Content Delivery",
    difficulty: "Easy",
    type: "standard",
    question: "What is the primary purpose of Amazon CloudFront?",
    options: [
      { id: "A", text: "A content delivery network (CDN) that caches content at edge locations" },
      { id: "B", text: "A managed relational database" },
      { id: "C", text: "An identity and access management service" },
      { id: "D", text: "A container orchestration service" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon CloudFront is a fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally with low latency by caching content at edge locations.",
    recommendedStudy: "Amazon CloudFront Documentation",
  },
  {
    id: "tech-022",
    domain: "Technology",
    topic: "DNS",
    difficulty: "Easy",
    type: "standard",
    question: "What is Amazon Route 53?",
    options: [
      { id: "A", text: "A scalable Domain Name System (DNS) web service" },
      { id: "B", text: "A container registry" },
      { id: "C", text: "A managed message queue" },
      { id: "D", text: "A monitoring and logging service" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Route 53 is a highly available and scalable DNS web service used to route end users to internet applications by translating domain names into IP addresses and providing health checks and traffic routing policies.",
    recommendedStudy: "Amazon Route 53 Documentation",
  },
  {
    id: "tech-023",
    domain: "Technology",
    topic: "Containers",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to run containerized applications without managing the underlying EC2 instances themselves. Which combination of AWS services enables this?",
    options: [
      { id: "A", text: "Amazon ECS or EKS with AWS Fargate" },
      { id: "B", text: "Amazon EC2 with no orchestration" },
      { id: "C", text: "AWS Lambda for all container workloads" },
      { id: "D", text: "Amazon S3 with static hosting" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Fargate is a serverless compute engine for containers that works with both Amazon ECS and Amazon EKS, removing the need to provision and manage the underlying EC2 servers for container workloads.",
    recommendedStudy: "AWS Fargate Documentation",
  },
  {
    id: "tech-024",
    domain: "Technology",
    topic: "Containers",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service is a fully managed Kubernetes service?",
    options: [
      { id: "A", text: "Amazon Elastic Kubernetes Service (EKS)" },
      { id: "B", text: "Amazon ECS only" },
      { id: "C", text: "AWS Batch" },
      { id: "D", text: "AWS Elastic Beanstalk" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon EKS is a fully managed service that makes it easy to run Kubernetes on AWS without needing to install and operate your own Kubernetes control plane.",
    recommendedStudy: "Amazon EKS Documentation",
  },
  {
    id: "tech-025",
    domain: "Technology",
    topic: "Infrastructure as Code",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to define its AWS infrastructure using template files that can be version-controlled and repeatedly deployed to create identical environments. Which service should they use?",
    options: [
      { id: "A", text: "AWS CloudFormation" },
      { id: "B", text: "Amazon CloudWatch" },
      { id: "C", text: "AWS Config" },
      { id: "D", text: "AWS Trusted Advisor" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS CloudFormation allows you to model and provision AWS resources using declarative template files (JSON or YAML), enabling consistent, repeatable infrastructure as code deployments.",
    recommendedStudy: "AWS CloudFormation Documentation",
  },
  {
    id: "tech-026",
    domain: "Technology",
    topic: "Monitoring",
    difficulty: "Easy",
    type: "standard",
    question: "What is the primary purpose of Amazon CloudWatch?",
    options: [
      { id: "A", text: "Monitoring AWS resources and applications, collecting metrics and logs" },
      { id: "B", text: "Managing DNS records" },
      { id: "C", text: "Provisioning virtual private networks" },
      { id: "D", text: "Storing archival backups" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon CloudWatch is a monitoring and observability service that collects metrics and logs, provides dashboards, and can trigger alarms based on thresholds for AWS resources and applications.",
    recommendedStudy: "Amazon CloudWatch Documentation",
  },
  {
    id: "tech-027",
    domain: "Technology",
    topic: "Messaging",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company needs to decouple two application components so that one component can send messages to a queue and another can process them independently at its own pace. Which service fits best?",
    options: [
      { id: "A", text: "Amazon Simple Queue Service (SQS)" },
      { id: "B", text: "Amazon Route 53" },
      { id: "C", text: "AWS Direct Connect" },
      { id: "D", text: "Amazon CloudFront" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon SQS is a fully managed message queuing service that lets you decouple and scale microservices, distributed systems, and serverless applications by buffering messages between producers and consumers.",
    recommendedStudy: "Amazon SQS Documentation",
  },
  {
    id: "tech-028",
    domain: "Technology",
    topic: "Messaging",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to send a single notification simultaneously to multiple subscribers, including email addresses, SMS numbers, and an SQS queue. Which service should they use?",
    options: [
      { id: "A", text: "Amazon Simple Notification Service (SNS)" },
      { id: "B", text: "Amazon SQS alone" },
      { id: "C", text: "AWS Step Functions" },
      { id: "D", text: "Amazon Kinesis" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon SNS is a fully managed pub/sub messaging service that enables sending a single message to multiple subscribers simultaneously, including email, SMS, mobile push, and other AWS services like SQS.",
    recommendedStudy: "Amazon SNS Documentation",
  },
  {
    id: "tech-029",
    domain: "Technology",
    topic: "EC2",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is an Amazon Machine Image (AMI)?",
    options: [
      { id: "A", text: "A template containing the software configuration needed to launch an EC2 instance" },
      { id: "B", text: "A type of load balancer" },
      { id: "C", text: "A billing report format" },
      { id: "D", text: "A VPC subnet type" },
    ],
    correctAnswers: ["A"],
    explanation:
      "An AMI provides the information required to launch an EC2 instance, including the operating system, application server, and applications, enabling repeatable, consistent instance deployment.",
    recommendedStudy: "Amazon EC2 Documentation - AMIs",
  },
  {
    id: "tech-030",
    domain: "Technology",
    topic: "Global Accelerator vs CloudFront",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A gaming company wants to improve the performance of a TCP/UDP-based application with static IP addresses by routing traffic over the AWS global network rather than caching HTTP content. Which service is most appropriate?",
    options: [
      { id: "A", text: "AWS Global Accelerator" },
      { id: "B", text: "Amazon CloudFront" },
      { id: "C", text: "Amazon Route 53 alone" },
      { id: "D", text: "AWS Direct Connect" },
    ],
    correctAnswers: ["A"],
    hint: "Distinguish this from a content-caching CDN; this service improves availability and performance for non-HTTP, TCP/UDP traffic using static anycast IPs.",
    explanation:
      "AWS Global Accelerator improves availability and performance of applications by routing traffic through the AWS global network using static anycast IP addresses, and is well suited for TCP/UDP workloads such as gaming and IoT, unlike CloudFront which is focused on HTTP(S) content caching.",
    recommendedStudy: "AWS Global Accelerator Documentation",
  },
  {
    id: "tech-031",
    domain: "Technology",
    topic: "Data Migration",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company needs to transfer 100 TB of on-premises data to AWS but has limited internet bandwidth, making an online transfer impractical. Which service should they use?",
    options: [
      { id: "A", text: "AWS Snowball" },
      { id: "B", text: "AWS Direct Connect only" },
      { id: "C", text: "Amazon S3 Transfer Acceleration" },
      { id: "D", text: "AWS DataSync only" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Snowball is a physical data transport device used to securely transfer large amounts of data into and out of AWS when network bandwidth is limited, avoiding the need to transfer that data online.",
    recommendedStudy: "AWS Snowball Documentation",
  },
  {
    id: "tech-032",
    domain: "Technology",
    topic: "Hybrid Connectivity",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants a dedicated, private network connection between its on-premises data center and AWS to achieve more consistent network performance than a standard internet connection. Which service should it use?",
    options: [
      { id: "A", text: "AWS Direct Connect" },
      { id: "B", text: "AWS Snowball" },
      { id: "C", text: "Amazon CloudFront" },
      { id: "D", text: "AWS Transit Gateway alone" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Direct Connect establishes a dedicated private network connection between an on-premises data center and AWS, providing more consistent network performance and reduced bandwidth costs compared to internet-based connections.",
    recommendedStudy: "AWS Direct Connect Documentation",
  },
  {
    id: "tech-033",
    domain: "Technology",
    topic: "Elastic Beanstalk",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service allows developers to quickly deploy and manage applications without worrying about the underlying infrastructure, while still retaining access to the underlying resources if needed?",
    options: [
      { id: "A", text: "AWS Elastic Beanstalk" },
      { id: "B", text: "AWS CloudFormation only" },
      { id: "C", text: "Amazon Macie" },
      { id: "D", text: "Amazon GuardDuty" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Elastic Beanstalk is an orchestration service that automatically handles capacity provisioning, load balancing, scaling, and application health monitoring, while still giving developers access to the underlying AWS resources such as EC2 and RDS.",
    recommendedStudy: "AWS Elastic Beanstalk Documentation",
  },
  {
    id: "tech-034",
    domain: "Technology",
    topic: "VPC Peering",
    difficulty: "Hard",
    type: "scenario",
    question:
      "Two VPCs in the same AWS Region owned by different departments of a company need to communicate privately using private IP addresses, without transitive routing to a third VPC. What should they configure?",
    options: [
      { id: "A", text: "VPC peering connection" },
      { id: "B", text: "A public internet gateway on each VPC" },
      { id: "C", text: "AWS Direct Connect" },
      { id: "D", text: "A single shared subnet across both VPCs" },
    ],
    correctAnswers: ["A"],
    hint: "This networking connection type directly links two VPCs but does not support transitive routing beyond the pair.",
    explanation:
      "VPC peering creates a direct networking connection between two VPCs using private IP addresses, but it is not transitive, meaning peered VPCs cannot route traffic through one another to reach a third VPC.",
    recommendedStudy: "Amazon VPC Documentation - VPC Peering",
  },
  {
    id: "tech-035",
    domain: "Technology",
    topic: "Global Infrastructure & Compute",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which EC2 instance family is generally optimized for compute-intensive workloads such as batch processing and high-performance web servers?",
    options: [
      { id: "A", text: "Compute Optimized (e.g., C family)" },
      { id: "B", text: "Memory Optimized (e.g., R family)" },
      { id: "C", text: "Storage Optimized (e.g., D/I family)" },
      { id: "D", text: "General Purpose (e.g., T/M family) only" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Compute Optimized instances (such as the C family) are ideal for compute-bound applications that benefit from high-performance processors, such as batch processing, media transcoding, and high-performance web servers.",
    recommendedStudy: "Amazon EC2 Instance Types Documentation",
  },
  {
    id: "tech-036",
    domain: "Technology",
    topic: "Serverless Computing",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to build an event-driven workflow orchestrating multiple Lambda functions with visual state tracking, retries, and error handling. Which service should they use?",
    options: [
      { id: "A", text: "AWS Step Functions" },
      { id: "B", text: "Amazon SQS alone" },
      { id: "C", text: "AWS CloudTrail" },
      { id: "D", text: "AWS Batch" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Step Functions lets you coordinate multiple AWS services, including Lambda functions, into serverless workflows with built-in state management, error handling, and retry logic, visualized as a state machine.",
    recommendedStudy: "AWS Step Functions Documentation",
  },
  {
    id: "tech-037",
    domain: "Technology",
    topic: "Caching",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to reduce database load by caching frequently accessed query results in memory with sub-millisecond latency. Which service should they use?",
    options: [
      { id: "A", text: "Amazon ElastiCache" },
      { id: "B", text: "Amazon S3" },
      { id: "C", text: "AWS Storage Gateway" },
      { id: "D", text: "Amazon Redshift" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon ElastiCache is a fully managed in-memory caching service (supporting Redis and Memcached) that improves application performance by retrieving data from fast, in-memory caches instead of relying entirely on slower disk-based databases.",
    recommendedStudy: "Amazon ElastiCache Documentation",
  },
  {
    id: "tech-038",
    domain: "Technology",
    topic: "Global Infrastructure",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is the benefit of deploying an Auto Scaling group across multiple Availability Zones?",
    options: [
      {
        id: "A",
        text: "It improves fault tolerance by distributing instances so the failure of one AZ doesn't take down the whole application",
      },
      { id: "B", text: "It eliminates the need for load balancing" },
      { id: "C", text: "It reduces the total number of instances needed to zero" },
      { id: "D", text: "It guarantees instances never fail" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Distributing Auto Scaling group instances across multiple Availability Zones improves fault tolerance, since an outage affecting one AZ won't take down instances running in other AZs.",
    recommendedStudy: "AWS Auto Scaling Documentation - Multi-AZ",
  },
  {
    id: "tech-039",
    domain: "Technology",
    topic: "Amazon S3",
    difficulty: "Easy",
    type: "standard",
    question:
      "What is the maximum durability commonly advertised for objects stored in Amazon S3 Standard?",
    options: [
      { id: "A", text: "99.9% durability" },
      { id: "B", text: "99.999999999% (11 nines) durability" },
      { id: "C", text: "95% durability" },
      { id: "D", text: "No specific durability is guaranteed" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Amazon S3 Standard is designed for 99.999999999% (11 nines) durability, achieved by automatically storing data redundantly across multiple devices in multiple facilities within a Region.",
    recommendedStudy: "Amazon S3 Documentation - Durability and Availability",
  },
  {
    id: "tech-040",
    domain: "Technology",
    topic: "Load Balancer Types",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company runs a modern microservices application that requires advanced request-based routing, such as routing based on URL path, and wants to load balance HTTP/HTTPS traffic across multiple target groups. Which type of load balancer should be used?",
    options: [
      { id: "A", text: "Application Load Balancer (ALB)" },
      { id: "B", text: "Network Load Balancer (NLB)" },
      { id: "C", text: "Classic Load Balancer only" },
      { id: "D", text: "Gateway Load Balancer" },
    ],
    correctAnswers: ["A"],
    hint: "Think about the load balancer type designed for Layer 7 (application-layer) routing decisions based on content such as URL path or hostname.",
    explanation:
      "An Application Load Balancer operates at Layer 7 and supports advanced request routing based on content such as URL path, hostname, or HTTP headers, ideal for modern microservices architectures with multiple target groups.",
    recommendedStudy: "Elastic Load Balancing Documentation - ALB vs NLB",
  },
  {
    id: "tech-041",
    domain: "Technology",
    topic: "Networking - Direct Connect",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the following is NOT typically a benefit of AWS Direct Connect compared to a standard internet-based VPN connection?",
    options: [
      { id: "A", text: "More consistent network performance" },
      { id: "B", text: "Potentially reduced bandwidth costs at scale" },
      { id: "C", text: "It is instantly available with zero setup lead time" },
      { id: "D", text: "A private connection that bypasses the public internet" },
    ],
    correctAnswers: ["C"],
    explanation:
      "Unlike VPN connections, which can be set up almost instantly over the internet, AWS Direct Connect typically requires physical cross-connects and provisioning lead time, even though it offers more consistent performance and can reduce bandwidth costs.",
    recommendedStudy: "AWS Direct Connect Documentation",
  },
  {
    id: "tech-042",
    domain: "Technology",
    topic: "Databases",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS database service is described as a MySQL and PostgreSQL-compatible relational database built for the cloud, offering higher performance than standard MySQL?",
    options: [
      { id: "A", text: "Amazon Aurora" },
      { id: "B", text: "Amazon DynamoDB" },
      { id: "C", text: "Amazon Neptune" },
      { id: "D", text: "Amazon Timestream" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Aurora is a MySQL- and PostgreSQL-compatible relational database engine built for the cloud, offering up to 5x the throughput of standard MySQL and 3x that of standard PostgreSQL, with high availability built in.",
    recommendedStudy: "Amazon Aurora Documentation",
  },
  {
    id: "tech-043",
    domain: "Technology",
    topic: "Elastic IP & Networking",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is an Elastic IP address in AWS?",
    options: [
      { id: "A", text: "A static, public IPv4 address that can be associated with an EC2 instance" },
      { id: "B", text: "A private DNS name only" },
      { id: "C", text: "A dynamic IP address that changes on every instance reboot" },
      { id: "D", text: "A type of security group rule" },
    ],
    correctAnswers: ["A"],
    explanation:
      "An Elastic IP address is a static, public IPv4 address designed for dynamic cloud computing, allowing you to mask the failure of an instance by rapidly remapping the address to another instance.",
    recommendedStudy: "Amazon EC2 Documentation - Elastic IP Addresses",
  },
  {
    id: "tech-044",
    domain: "Technology",
    topic: "Serverless Computing",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is the maximum execution timeout that can be configured for a single AWS Lambda function invocation (as commonly tested on the CLF-C02 exam)?",
    options: [
      { id: "A", text: "15 minutes" },
      { id: "B", text: "1 hour" },
      { id: "C", text: "Unlimited" },
      { id: "D", text: "5 minutes, non-configurable" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Lambda functions can be configured with a maximum execution timeout of 15 minutes (900 seconds), making Lambda best suited for short-running tasks rather than long-running processes.",
    recommendedStudy: "AWS Lambda Documentation - Function Configuration",
  },
  {
    id: "tech-045",
    domain: "Technology",
    topic: "Data Analytics",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to run interactive SQL queries directly against data stored in Amazon S3 without needing to load it into a separate database. Which service should they use?",
    options: [
      { id: "A", text: "Amazon Athena" },
      { id: "B", text: "Amazon RDS" },
      { id: "C", text: "Amazon DynamoDB" },
      { id: "D", text: "AWS Glue alone" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Athena is an interactive, serverless query service that lets you analyze data directly in Amazon S3 using standard SQL, with no need to load data into a separate database engine.",
    recommendedStudy: "Amazon Athena Documentation",
  },
  {
    id: "tech-046",
    domain: "Technology",
    topic: "Global Infrastructure & Resilience",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company runs a critical application in a single AWS Region across three Availability Zones behind an Application Load Balancer with an Auto Scaling group. During a rare Region-wide event, the application becomes unavailable. What architectural gap does this reveal?",
    options: [
      { id: "A", text: "Lack of multi-Region disaster recovery" },
      { id: "B", text: "Lack of a security group" },
      { id: "C", text: "Lack of an IAM policy" },
      { id: "D", text: "Lack of an S3 bucket" },
    ],
    correctAnswers: ["A"],
    hint: "Multi-AZ protects against data center failures, but consider what layer of AWS Global Infrastructure a Region-wide event would affect.",
    explanation:
      "Multi-AZ deployments protect against the failure of individual data centers, but a rare Region-wide event requires a multi-Region disaster recovery strategy (e.g., pilot light, warm standby, or active-active) to maintain availability.",
    recommendedStudy: "AWS Well-Architected Framework - Reliability Pillar (Disaster Recovery)",
  },
  {
    id: "tech-047",
    domain: "Technology",
    topic: "Amazon S3",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which S3 feature allows you to automatically transition objects between storage classes based on defined rules, such as moving objects to S3 Glacier after 90 days?",
    options: [
      { id: "A", text: "S3 Lifecycle policies" },
      { id: "B", text: "S3 Cross-Region Replication" },
      { id: "C", text: "S3 Versioning" },
      { id: "D", text: "S3 Object Lock" },
    ],
    correctAnswers: ["A"],
    explanation:
      "S3 Lifecycle policies let you define rules to automatically transition objects between storage classes or expire them after a specified period, helping to optimize storage costs over time.",
    recommendedStudy: "Amazon S3 Documentation - Lifecycle Management",
  },
  {
    id: "tech-048",
    domain: "Technology",
    topic: "Amazon S3",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which S3 feature helps protect against accidental deletion by keeping multiple variants of an object in the same bucket?",
    options: [
      { id: "A", text: "S3 Versioning" },
      { id: "B", text: "S3 Transfer Acceleration" },
      { id: "C", text: "S3 Select" },
      { id: "D", text: "S3 Requester Pays" },
    ],
    correctAnswers: ["A"],
    explanation:
      "S3 Versioning keeps multiple versions of an object in the same bucket, helping to recover from both unintended user actions and application failures, such as accidental overwrites or deletions.",
    recommendedStudy: "Amazon S3 Documentation - Versioning",
  },
  {
    id: "tech-049",
    domain: "Technology",
    topic: "Compute Options Comparison",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company runs a legacy monolithic application requiring full control over the OS and specific licensed software, expected to run continuously for years. Which compute option is the best fit?",
    options: [
      { id: "A", text: "Amazon EC2 Reserved Instances" },
      { id: "B", text: "AWS Lambda" },
      { id: "C", text: "AWS Fargate" },
      { id: "D", text: "Amazon S3 Static Website Hosting" },
    ],
    correctAnswers: ["A"],
    hint: "Consider which option gives full OS-level control and is most cost-effective for long, predictable running durations.",
    explanation:
      "EC2 Reserved Instances give full control over the operating system (needed for legacy or licensed software) and offer significant discounts for predictable, long-running workloads compared to On-Demand pricing.",
    recommendedStudy: "Amazon EC2 Documentation and Pricing Overview",
  },
  {
    id: "tech-050",
    domain: "Technology",
    topic: "VPC Subnets",
    difficulty: "Medium",
    type: "standard",
    question:
      "What determines whether a subnet within a VPC is considered 'public'?",
    options: [
      {
        id: "A",
        text: "Its route table has a route to an internet gateway",
      },
      { id: "B", text: "It contains an odd number of instances" },
      { id: "C", text: "It is located in the first Availability Zone" },
      { id: "D", text: "It uses only IPv6 addressing" },
    ],
    correctAnswers: ["A"],
    explanation:
      "A subnet is considered public when its associated route table includes a route directing internet-bound traffic (0.0.0.0/0) to an internet gateway, allowing resources within it to communicate directly with the internet.",
    recommendedStudy: "Amazon VPC Documentation - Public and Private Subnets",
  },
  {
    id: "tech-051",
    domain: "Technology",
    topic: "Machine Learning Services",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to add pre-trained image and video analysis (like object and scene detection) to its application without building or training its own machine learning models. Which service should it use?",
    options: [
      { id: "A", text: "Amazon Rekognition" },
      { id: "B", text: "Amazon SageMaker only" },
      { id: "C", text: "AWS Deep Learning AMIs" },
      { id: "D", text: "Amazon Kendra" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Rekognition is a pre-trained computer vision service that makes it easy to add image and video analysis, such as object, scene, and activity detection, to applications without any machine learning expertise.",
    recommendedStudy: "Amazon Rekognition Documentation",
  },
  {
    id: "tech-052",
    domain: "Technology",
    topic: "Machine Learning Services",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service provides a fully managed platform for developers and data scientists to build, train, and deploy custom machine learning models?",
    options: [
      { id: "A", text: "Amazon SageMaker" },
      { id: "B", text: "Amazon Polly" },
      { id: "C", text: "Amazon Transcribe" },
      { id: "D", text: "AWS Ground Truth alone" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon SageMaker is a fully managed service that provides tools to build, train, and deploy machine learning models at scale, covering the full ML lifecycle in one integrated platform.",
    recommendedStudy: "Amazon SageMaker Documentation",
  },
  {
    id: "tech-053",
    domain: "Technology",
    topic: "Global Infrastructure & High Availability",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company deploys its RDS database with a standby replica in a different Availability Zone that automatically takes over in case of failure. What RDS feature is this?",
    options: [
      { id: "A", text: "Multi-AZ deployment" },
      { id: "B", text: "Read replica" },
      { id: "C", text: "Reserved Instance" },
      { id: "D", text: "Snapshot export" },
    ],
    correctAnswers: ["A"],
    explanation:
      "RDS Multi-AZ deployments automatically provision and maintain a synchronous standby replica in a different Availability Zone, providing automatic failover in the event of an infrastructure failure, improving availability.",
    recommendedStudy: "Amazon RDS Documentation - Multi-AZ Deployments",
  },
  {
    id: "tech-054",
    domain: "Technology",
    topic: "Global Infrastructure & High Availability",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company's RDS database experiences heavy read traffic that is slowing down write performance. Which feature can help offload read traffic?",
    options: [
      { id: "A", text: "RDS Read Replicas" },
      { id: "B", text: "Multi-AZ failover" },
      { id: "C", text: "Reserved Instance purchase" },
      { id: "D", text: "Enabling encryption at rest" },
    ],
    correctAnswers: ["A"],
    explanation:
      "RDS Read Replicas allow you to create one or more read-only copies of a database instance, offloading read traffic from the primary instance and improving read scalability and performance.",
    recommendedStudy: "Amazon RDS Documentation - Read Replicas",
  },
  {
    id: "tech-055",
    domain: "Technology",
    topic: "Amazon S3",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which of the following best describes an S3 bucket?",
    options: [
      { id: "A", text: "A container used to store objects in Amazon S3" },
      { id: "B", text: "A type of EC2 instance" },
      { id: "C", text: "A virtual private network gateway" },
      { id: "D", text: "A DNS routing policy" },
    ],
    correctAnswers: ["A"],
    explanation:
      "An S3 bucket is a container for objects stored in Amazon S3, and every object is stored in a bucket, which must have a globally unique name.",
    recommendedStudy: "Amazon S3 Documentation - Buckets",
  },
];
