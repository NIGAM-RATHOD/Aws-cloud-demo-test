import { Question } from "@/lib/types";

export const securityQuestions: Question[] = [
  {
    id: "sec-001",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Easy",
    type: "standard",
    question:
      "Under the AWS Shared Responsibility Model, who is responsible for security 'of' the cloud?",
    options: [
      { id: "A", text: "The customer" },
      { id: "B", text: "AWS" },
      { id: "C", text: "A third-party auditor" },
      { id: "D", text: "Both equally with no distinction" },
    ],
    correctAnswers: ["B"],
    explanation:
      "AWS is responsible for security 'of' the cloud, meaning protecting the infrastructure that runs all AWS services, including hardware, software, networking, and facilities.",
    recommendedStudy: "AWS Shared Responsibility Model Documentation",
  },
  {
    id: "sec-002",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Easy",
    type: "standard",
    question:
      "Under the AWS Shared Responsibility Model, which of the following is always the customer's responsibility?",
    options: [
      { id: "A", text: "Maintaining the physical data center" },
      { id: "B", text: "Configuring security groups and IAM permissions" },
      { id: "C", text: "Patching the underlying hypervisor" },
      { id: "D", text: "Decommissioning old hardware" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Customers are responsible for security 'in' the cloud, which includes configuring security groups, managing IAM users and permissions, and protecting data — collectively known as customer OS, network, and firewall configuration.",
    recommendedStudy: "AWS Shared Responsibility Model Documentation",
  },
  {
    id: "sec-003",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company runs a managed database using Amazon RDS. Who is responsible for patching the underlying database engine software?",
    options: [
      { id: "A", text: "AWS" },
      { id: "B", text: "The customer" },
      { id: "C", text: "A third-party vendor" },
      { id: "D", text: "No one; patching is not required" },
    ],
    correctAnswers: ["A"],
    explanation:
      "For managed services like Amazon RDS, AWS takes on more of the operational burden, including patching the underlying operating system and database engine, shifting the responsibility line compared to unmanaged EC2-hosted databases.",
    recommendedStudy: "AWS Shared Responsibility Model - Managed Services",
  },
  {
    id: "sec-004",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Easy",
    type: "standard",
    question: "What is the primary purpose of the AWS Identity and Access Management (IAM) service?",
    options: [
      { id: "A", text: "To encrypt data at rest" },
      { id: "B", text: "To securely control access to AWS services and resources" },
      { id: "C", text: "To monitor network traffic for threats" },
      { id: "D", text: "To provide DNS resolution" },
    ],
    correctAnswers: ["B"],
    explanation:
      "IAM enables you to manage access to AWS services and resources securely by creating and managing users, groups, roles, and permission policies.",
    recommendedStudy: "AWS IAM Documentation - Introduction",
  },
  {
    id: "sec-005",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS best practice recommends NOT using the root user for everyday tasks?",
    options: [
      { id: "A", text: "It is recommended to lock away root user credentials and use IAM users/roles instead" },
      { id: "B", text: "The root user should be shared among all employees" },
      { id: "C", text: "The root user has fewer permissions than IAM users" },
      { id: "D", text: "There is no difference between root and IAM users" },
    ],
    correctAnswers: ["A"],
    explanation:
      "The root user has unrestricted access to all resources in the account. AWS best practice is to secure the root user with MFA, lock away its credentials, and create individual IAM users with least-privilege permissions for daily tasks.",
    recommendedStudy: "AWS IAM Best Practices - Root User",
  },
  {
    id: "sec-006",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company needs to grant temporary access to an external auditor without creating a permanent IAM user. Which IAM feature is best suited for this?",
    options: [
      { id: "A", text: "IAM Groups" },
      { id: "B", text: "IAM Roles with temporary credentials via AWS STS" },
      { id: "C", text: "Root user credentials" },
      { id: "D", text: "Long-term access keys" },
    ],
    correctAnswers: ["B"],
    explanation:
      "IAM roles, combined with AWS Security Token Service (STS), provide temporary security credentials, which is the recommended approach for granting short-term, limited-duration access such as to auditors or federated users.",
    recommendedStudy: "AWS IAM Documentation - Roles & STS",
  },
  {
    id: "sec-007",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company needs an EC2 instance to access an S3 bucket without hardcoding any credentials on the instance. What is the best-practice solution?",
    options: [
      { id: "A", text: "Store the root user access keys in the instance's user data" },
      { id: "B", text: "Attach an IAM role with the required S3 permissions to the EC2 instance" },
      { id: "C", text: "Embed an IAM user's access key and secret key in the application code" },
      { id: "D", text: "Disable IAM entirely and make the bucket public" },
    ],
    correctAnswers: ["B"],
    hint: "Think about the IAM feature designed specifically to grant AWS resources permissions without embedding long-term credentials.",
    explanation:
      "Attaching an IAM role to an EC2 instance allows the instance to obtain temporary security credentials automatically, avoiding the security risk of hardcoding long-term access keys.",
    recommendedStudy: "AWS IAM Documentation - Roles for EC2",
  },
  {
    id: "sec-008",
    domain: "Security and Compliance",
    topic: "MFA",
    difficulty: "Easy",
    type: "standard",
    question: "What does Multi-Factor Authentication (MFA) add to the sign-in process?",
    options: [
      { id: "A", text: "An additional layer of security beyond username and password" },
      { id: "B", text: "Automatic encryption of all S3 buckets" },
      { id: "C", text: "Unlimited access to all AWS Regions" },
      { id: "D", text: "A reduction in AWS service costs" },
    ],
    correctAnswers: ["A"],
    explanation:
      "MFA requires a second authentication factor, such as a one-time code from a hardware or virtual device, in addition to the username and password, significantly increasing account security.",
    recommendedStudy: "AWS IAM - Multi-Factor Authentication",
  },
  {
    id: "sec-009",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service or resource provides on-demand access to AWS security and compliance reports and select online agreements?",
    options: [
      { id: "A", text: "AWS Artifact" },
      { id: "B", text: "AWS Config" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "Amazon Macie" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Artifact is a self-service portal that provides on-demand access to AWS compliance reports (such as SOC and PCI reports) and allows customers to review and accept agreements such as the Business Associate Addendum.",
    recommendedStudy: "AWS Artifact Documentation",
  },
  {
    id: "sec-010",
    domain: "Security and Compliance",
    topic: "Data Encryption",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service is primarily used to create and control encryption keys used to encrypt data across AWS services?",
    options: [
      { id: "A", text: "AWS Key Management Service (KMS)" },
      { id: "B", text: "AWS Shield" },
      { id: "C", text: "Amazon Inspector" },
      { id: "D", text: "AWS IAM Access Analyzer" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS KMS is a managed service that makes it easy to create and control the cryptographic keys used to encrypt data across a wide range of AWS services and in your own applications.",
    recommendedStudy: "AWS KMS Documentation",
  },
  {
    id: "sec-011",
    domain: "Security and Compliance",
    topic: "Threat Detection",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service uses machine learning to continuously monitor for malicious activity and unauthorized behavior in an AWS account?",
    options: [
      { id: "A", text: "Amazon GuardDuty" },
      { id: "B", text: "AWS Config" },
      { id: "C", text: "AWS CloudTrail" },
      { id: "D", text: "AWS Organizations" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior using machine learning, anomaly detection, and integrated threat intelligence.",
    recommendedStudy: "Amazon GuardDuty Documentation",
  },
  {
    id: "sec-012",
    domain: "Security and Compliance",
    topic: "Data Privacy",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to automatically discover and protect sensitive data such as personally identifiable information (PII) stored in Amazon S3. Which service should they use?",
    options: [
      { id: "A", text: "Amazon Macie" },
      { id: "B", text: "AWS Shield" },
      { id: "C", text: "Amazon Inspector" },
      { id: "D", text: "AWS Firewall Manager" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Macie is a data security service that uses machine learning and pattern matching to discover and help protect sensitive data, such as PII, stored in Amazon S3.",
    recommendedStudy: "Amazon Macie Documentation",
  },
  {
    id: "sec-013",
    domain: "Security and Compliance",
    topic: "Vulnerability Management",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which service automatically assesses applications for vulnerabilities and deviations from best practices on EC2 instances and container images?",
    options: [
      { id: "A", text: "Amazon Inspector" },
      { id: "B", text: "AWS WAF" },
      { id: "C", text: "AWS Shield" },
      { id: "D", text: "AWS Secrets Manager" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Amazon Inspector automatically assesses applications for exposure, vulnerabilities, and deviations from best practices across EC2 instances, container images, and Lambda functions.",
    recommendedStudy: "Amazon Inspector Documentation",
  },
  {
    id: "sec-014",
    domain: "Security and Compliance",
    topic: "Network Security",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to protect its web application from common web exploits such as SQL injection and cross-site scripting. Which service should be used?",
    options: [
      { id: "A", text: "AWS WAF (Web Application Firewall)" },
      { id: "B", text: "AWS Direct Connect" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "AWS Snowball" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS WAF is a web application firewall that helps protect web applications from common web exploits like SQL injection and cross-site scripting that could affect availability or compromise security.",
    recommendedStudy: "AWS WAF Documentation",
  },
  {
    id: "sec-015",
    domain: "Security and Compliance",
    topic: "Network Security",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service is a managed Distributed Denial of Service (DDoS) protection service?",
    options: [
      { id: "A", text: "AWS Shield" },
      { id: "B", text: "AWS WAF" },
      { id: "C", text: "AWS IAM" },
      { id: "D", text: "AWS Config" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Shield is a managed DDoS protection service that safeguards applications running on AWS. AWS Shield Standard is automatically included at no extra cost, while Shield Advanced provides enhanced protections for a fee.",
    recommendedStudy: "AWS Shield Documentation",
  },
  {
    id: "sec-016",
    domain: "Security and Compliance",
    topic: "Security Groups vs NACLs",
    difficulty: "Hard",
    type: "scenario",
    question:
      "Which statement correctly distinguishes a security group from a network ACL (NACL) in Amazon VPC?",
    options: [
      { id: "A", text: "Security groups are stateless; NACLs are stateful" },
      {
        id: "B",
        text: "Security groups operate at the instance level and are stateful; NACLs operate at the subnet level and are stateless",
      },
      { id: "C", text: "Both operate identically at the subnet level" },
      { id: "D", text: "NACLs only support allow rules, never deny rules" },
    ],
    correctAnswers: ["B"],
    hint: "Consider which one remembers whether a request was previously allowed (stateful) and which layer of the network each operates at.",
    explanation:
      "Security groups act as a virtual firewall at the instance (ENI) level and are stateful, meaning return traffic is automatically allowed. Network ACLs operate at the subnet level and are stateless, requiring explicit rules for both inbound and outbound traffic, and they support both allow and deny rules.",
    recommendedStudy: "Amazon VPC Documentation - Security Groups and NACLs",
  },
  {
    id: "sec-017",
    domain: "Security and Compliance",
    topic: "Organizations & SCPs",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service allows a company to centrally manage and govern multiple AWS accounts using Service Control Policies (SCPs)?",
    options: [
      { id: "A", text: "AWS Organizations" },
      { id: "B", text: "AWS IAM Identity Center" },
      { id: "C", text: "Amazon CloudWatch" },
      { id: "D", text: "AWS Config" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Organizations enables centralized management of multiple AWS accounts, including using Service Control Policies (SCPs) to set permission guardrails across accounts within an organizational unit.",
    recommendedStudy: "AWS Organizations Documentation",
  },
  {
    id: "sec-018",
    domain: "Security and Compliance",
    topic: "Organizations & SCPs",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company applies a Service Control Policy (SCP) that denies access to a specific AWS service across an entire organizational unit. An IAM user in one of the accounts has an identity-based policy that explicitly allows that same service. What is the result?",
    options: [
      { id: "A", text: "The IAM policy overrides the SCP, so access is allowed" },
      { id: "B", text: "Access is denied because SCPs set the maximum permissions and act as a guardrail" },
      { id: "C", text: "Access is allowed only in the root account" },
      { id: "D", text: "SCPs and IAM policies cannot be used together" },
    ],
    correctAnswers: ["B"],
    hint: "Remember that SCPs define the outer boundary of what is possible in an account, regardless of identity-based permissions.",
    explanation:
      "SCPs act as guardrails that define the maximum available permissions for accounts in an organization. Even if an identity-based IAM policy allows an action, an SCP that denies it will still block the action, because permissions must be allowed by both the SCP and the identity policy.",
    recommendedStudy: "AWS Organizations Documentation - Service Control Policies",
  },
  {
    id: "sec-019",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company using AWS Lambda (a serverless service) wants to understand which security tasks shift more toward AWS versus tasks using EC2. Which statement is accurate?",
    options: [
      {
        id: "A",
        text: "With Lambda, AWS manages the underlying servers and OS patching, while the customer remains responsible for the function code and IAM permissions",
      },
      { id: "B", text: "With Lambda, the customer must patch the operating system" },
      { id: "C", text: "With Lambda, AWS is responsible for the customer's application code security" },
      { id: "D", text: "There is no shared responsibility model for serverless services" },
    ],
    correctAnswers: ["A"],
    hint: "Think about how the responsibility line shifts as services become more abstracted/managed.",
    explanation:
      "For abstracted services like Lambda, AWS operates the underlying infrastructure, operating systems, and platforms, while the customer is still responsible for setting appropriate IAM permissions and securing their function code and data.",
    recommendedStudy: "AWS Shared Responsibility Model - Abstracted Services",
  },
  {
    id: "sec-020",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which term describes the concept of AWS undergoing independent audits to validate its adherence to global compliance frameworks such as ISO 27001, PCI DSS, and SOC?",
    options: [
      { id: "A", text: "AWS Compliance Programs" },
      { id: "B", text: "AWS Trusted Advisor checks" },
      { id: "C", text: "AWS Personal Health Dashboard" },
      { id: "D", text: "AWS Service Health Dashboard" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Compliance Programs cover the various assurance frameworks and independent third-party audits (ISO 27001, PCI DSS, SOC 1/2/3, etc.) that validate AWS's implementation of security controls.",
    recommendedStudy: "AWS Compliance Programs Overview",
  },
  {
    id: "sec-021",
    domain: "Security and Compliance",
    topic: "Data Encryption",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which of the following describes encryption 'in transit'?",
    options: [
      { id: "A", text: "Protecting data as it moves between systems, e.g., using TLS/SSL" },
      { id: "B", text: "Protecting data only while stored on disk" },
      { id: "C", text: "A method of compressing data to save storage" },
      { id: "D", text: "A billing feature for reducing data transfer costs" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Encryption in transit protects data as it travels across networks, typically implemented using protocols like TLS/SSL, as opposed to encryption at rest which protects stored data.",
    recommendedStudy: "AWS Security - Encryption in Transit and at Rest",
  },
  {
    id: "sec-022",
    domain: "Security and Compliance",
    topic: "Audit Logging",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS service records account activity and API calls made within an AWS account for auditing purposes?",
    options: [
      { id: "A", text: "AWS CloudTrail" },
      { id: "B", text: "Amazon CloudWatch" },
      { id: "C", text: "AWS Config" },
      { id: "D", text: "AWS X-Ray" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS CloudTrail records account activity and API calls across AWS services, providing an audit trail for security analysis, compliance, and operational troubleshooting.",
    recommendedStudy: "AWS CloudTrail Documentation",
  },
  {
    id: "sec-023",
    domain: "Security and Compliance",
    topic: "Configuration Management",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to continuously assess, audit, and evaluate the configurations of its AWS resources against desired configurations. Which service should they use?",
    options: [
      { id: "A", text: "AWS Config" },
      { id: "B", text: "AWS CloudTrail" },
      { id: "C", text: "Amazon GuardDuty" },
      { id: "D", text: "AWS Trusted Advisor" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Config continuously monitors and records AWS resource configurations, allowing you to automate the evaluation of recorded configurations against desired configurations and compliance rules.",
    recommendedStudy: "AWS Config Documentation",
  },
  {
    id: "sec-024",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which IAM principle states that users and roles should be granted only the permissions required to perform their tasks?",
    options: [
      { id: "A", text: "Least privilege" },
      { id: "B", text: "Full access by default" },
      { id: "C", text: "Public access by default" },
      { id: "D", text: "Root access delegation" },
    ],
    correctAnswers: ["A"],
    explanation:
      "The principle of least privilege recommends granting only the minimum permissions necessary for a user, role, or service to perform its required tasks, reducing the potential blast radius of a compromised credential.",
    recommendedStudy: "AWS IAM Best Practices - Least Privilege",
  },
  {
    id: "sec-025",
    domain: "Security and Compliance",
    topic: "Secrets Management",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to securely store, rotate, and retrieve database credentials used by an application without hardcoding them. Which service is purpose-built for this?",
    options: [
      { id: "A", text: "AWS Secrets Manager" },
      { id: "B", text: "Amazon S3" },
      { id: "C", text: "AWS CloudFormation" },
      { id: "D", text: "Amazon SNS" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Secrets Manager helps securely store, retrieve, and automatically rotate secrets such as database credentials, API keys, and other sensitive information.",
    recommendedStudy: "AWS Secrets Manager Documentation",
  },
  {
    id: "sec-026",
    domain: "Security and Compliance",
    topic: "DDoS Protection",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A financial services company needs advanced, near real-time visibility into DDoS attacks along with 24/7 access to the AWS DDoS Response Team (DRT) and cost protection during attacks. Which service tier meets this need?",
    options: [
      { id: "A", text: "AWS Shield Standard" },
      { id: "B", text: "AWS Shield Advanced" },
      { id: "C", text: "AWS WAF only" },
      { id: "D", text: "Amazon GuardDuty" },
    ],
    correctAnswers: ["B"],
    hint: "Consider which tier is a paid, opt-in service offering enhanced protections and dedicated support.",
    explanation:
      "AWS Shield Advanced is a paid service offering enhanced DDoS attack detection and mitigation, near real-time visibility, access to the AWS DDoS Response Team, and cost protection against scaling charges incurred during attacks — beyond what Shield Standard provides for free.",
    recommendedStudy: "AWS Shield Documentation - Standard vs Advanced",
  },
  {
    id: "sec-027",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Easy",
    type: "standard",
    question:
      "What is an IAM policy?",
    options: [
      { id: "A", text: "A JSON document that defines permissions for an identity or resource" },
      { id: "B", text: "A physical firewall appliance" },
      { id: "C", text: "A billing report" },
      { id: "D", text: "A type of EC2 instance" },
    ],
    correctAnswers: ["A"],
    explanation:
      "An IAM policy is a JSON document attached to a user, group, or role (or a resource) that explicitly defines what actions are allowed or denied on which AWS resources.",
    recommendedStudy: "AWS IAM Documentation - Policies",
  },
  {
    id: "sec-028",
    domain: "Security and Compliance",
    topic: "Data Privacy",
    difficulty: "Easy",
    type: "standard",
    question:
      "Who owns customer data stored in AWS according to AWS's data privacy commitments?",
    options: [
      { id: "A", text: "AWS owns all data uploaded by customers" },
      { id: "B", text: "The customer retains ownership and control of their content" },
      { id: "C", text: "Ownership transfers to AWS after one year" },
      { id: "D", text: "Data ownership is shared equally and cannot be controlled by either party" },
    ],
    correctAnswers: ["B"],
    explanation:
      "AWS customers always retain ownership and control of their content; AWS acts as a custodian and does not access or use customer content except as necessary to provide the requested services.",
    recommendedStudy: "AWS Data Privacy Overview",
  },
  {
    id: "sec-029",
    domain: "Security and Compliance",
    topic: "Network Security",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the following best describes a VPC security group's default behavior for inbound traffic on a newly created security group?",
    options: [
      { id: "A", text: "All inbound traffic is denied by default" },
      { id: "B", text: "All inbound traffic is allowed by default" },
      { id: "C", text: "Only HTTPS traffic is allowed by default" },
      { id: "D", text: "Only traffic from the root user is allowed" },
    ],
    correctAnswers: ["A"],
    explanation:
      "By default, a newly created security group denies all inbound traffic until explicit allow rules are added, while all outbound traffic is allowed by default.",
    recommendedStudy: "Amazon VPC Documentation - Security Groups",
  },
  {
    id: "sec-030",
    domain: "Security and Compliance",
    topic: "Resource Access Management",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants a centralized way to analyze IAM policies across accounts to identify resources that are shared with an external entity. Which service should they use?",
    options: [
      { id: "A", text: "IAM Access Analyzer" },
      { id: "B", text: "AWS Budgets" },
      { id: "C", text: "AWS Direct Connect" },
      { id: "D", text: "Amazon Route 53" },
    ],
    correctAnswers: ["A"],
    explanation:
      "IAM Access Analyzer helps identify resources in your organization and accounts, such as S3 buckets or IAM roles, that are shared with an external entity, helping identify unintended access.",
    recommendedStudy: "AWS IAM Access Analyzer Documentation",
  },
  {
    id: "sec-031",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A healthcare company needs to process Protected Health Information (PHI) on AWS in a manner compliant with HIPAA. What must the company do regarding AWS?",
    options: [
      { id: "A", text: "Nothing; AWS is automatically HIPAA compliant for all services with no customer action" },
      {
        id: "B",
        text: "Sign a Business Associate Addendum (BAA) with AWS and use only HIPAA-eligible services appropriately configured",
      },
      { id: "C", text: "Only use AWS in the us-east-1 Region" },
      { id: "D", text: "HIPAA compliance is not possible on any public cloud" },
    ],
    correctAnswers: ["B"],
    hint: "Consider the agreement available via AWS Artifact that enables regulated healthcare workloads.",
    explanation:
      "To process PHI in a HIPAA-compliant manner, a customer must sign an AWS Business Associate Addendum (available through AWS Artifact) and use only HIPAA-eligible services, configured according to AWS's HIPAA guidance.",
    recommendedStudy: "AWS Compliance - HIPAA Overview",
  },
  {
    id: "sec-032",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Medium",
    type: "standard",
    question:
      "What is the recommended way to grant the same set of permissions to multiple IAM users performing the same job function?",
    options: [
      { id: "A", text: "Copy the same password to every user" },
      { id: "B", text: "Create an IAM group with the required policy and add the users to it" },
      { id: "C", text: "Share one IAM user's credentials with everyone" },
      { id: "D", text: "Grant every user root access" },
    ],
    correctAnswers: ["B"],
    explanation:
      "IAM groups let you attach policies once and add multiple users to the group, simplifying permission management for users with the same job function, rather than assigning policies individually.",
    recommendedStudy: "AWS IAM Documentation - Groups",
  },
  {
    id: "sec-033",
    domain: "Security and Compliance",
    topic: "Firewall Management",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company manages dozens of AWS accounts within AWS Organizations and wants to centrally configure and manage AWS WAF rules and security groups across all accounts consistently. Which service is designed for this?",
    options: [
      { id: "A", text: "AWS Firewall Manager" },
      { id: "B", text: "Amazon Macie" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "AWS Config Rules only" },
    ],
    correctAnswers: ["A"],
    hint: "This service integrates with AWS Organizations to apply firewall rules across many accounts from a single place.",
    explanation:
      "AWS Firewall Manager simplifies security management across multiple accounts and resources by allowing centralized configuration and management of firewall rules, such as AWS WAF rules, security groups, and Shield Advanced protections.",
    recommendedStudy: "AWS Firewall Manager Documentation",
  },
  {
    id: "sec-034",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Easy",
    type: "standard",
    question:
      "In the AWS Shared Responsibility Model, which of the following is always AWS's responsibility, regardless of which services a customer uses?",
    options: [
      { id: "A", text: "Physical security of AWS data centers" },
      { id: "B", text: "Configuring customer IAM policies" },
      { id: "C", text: "Managing the customer's application-level encryption keys" },
      { id: "D", text: "Setting customer firewall rules" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS is always responsible for the security 'of' the cloud, which includes protecting the physical infrastructure, facilities, hardware, and global network that runs all AWS services.",
    recommendedStudy: "AWS Shared Responsibility Model Documentation",
  },
  {
    id: "sec-035",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which IAM entity would you use to allow a mobile application to temporarily access AWS resources on behalf of an end user who signs in with a social identity provider like Google?",
    options: [
      { id: "A", text: "IAM User" },
      { id: "B", text: "IAM Role for identity federation" },
      { id: "C", text: "Root user" },
      { id: "D", text: "IAM Group" },
    ],
    correctAnswers: ["B"],
    explanation:
      "IAM roles support identity federation, allowing users authenticated by an external identity provider (such as Google, Facebook, or a corporate directory) to assume a role and receive temporary AWS credentials.",
    recommendedStudy: "AWS IAM Documentation - Identity Federation",
  },
  {
    id: "sec-036",
    domain: "Security and Compliance",
    topic: "Data Encryption",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company must ensure that encryption keys used for their data never leave a dedicated, single-tenant hardware security module (HSM) under their exclusive control, to meet strict compliance requirements. Which service should they use?",
    options: [
      { id: "A", text: "AWS CloudHSM" },
      { id: "B", text: "AWS KMS with AWS-managed keys" },
      { id: "C", text: "Amazon S3 server-side encryption with S3-managed keys (SSE-S3)" },
      { id: "D", text: "AWS Certificate Manager" },
    ],
    correctAnswers: ["A"],
    hint: "Look for the service offering dedicated, single-tenant hardware for key storage rather than a shared managed key service.",
    explanation:
      "AWS CloudHSM provides dedicated, single-tenant hardware security modules that give the customer exclusive control over encryption keys, meeting compliance requirements that mandate keys never be accessible outside dedicated HSM hardware, unlike the shared infrastructure used by AWS KMS.",
    recommendedStudy: "AWS CloudHSM Documentation",
  },
  {
    id: "sec-037",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which resource would a customer consult to find AWS's ISO 27001 certification or SOC 2 report?",
    options: [
      { id: "A", text: "AWS Artifact" },
      { id: "B", text: "AWS Personal Health Dashboard" },
      { id: "C", text: "Amazon CloudWatch Logs" },
      { id: "D", text: "AWS Trusted Advisor" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Artifact provides self-service access to AWS's compliance reports, including ISO certifications and SOC reports, at no additional cost.",
    recommendedStudy: "AWS Artifact Documentation",
  },
  {
    id: "sec-038",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A developer needs read-only access to a specific S3 bucket but should not be able to delete any objects. What is the best-practice approach?",
    options: [
      { id: "A", text: "Grant AdministratorAccess and trust the developer" },
      { id: "B", text: "Attach a custom IAM policy granting only s3:GetObject and s3:ListBucket on that bucket" },
      { id: "C", text: "Share the root user password" },
      { id: "D", text: "Make the bucket fully public" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Following least privilege, a scoped IAM policy that grants only the specific read actions needed (like s3:GetObject and s3:ListBucket) on the specific bucket resource is the correct approach.",
    recommendedStudy: "AWS IAM Best Practices - Least Privilege",
  },
  {
    id: "sec-039",
    domain: "Security and Compliance",
    topic: "Penetration Testing",
    difficulty: "Hard",
    type: "standard",
    question:
      "Which statement about penetration testing on AWS is accurate?",
    options: [
      {
        id: "A",
        text: "Customers can perform security testing against their own resources for many services without prior approval, subject to the AWS penetration testing policy",
      },
      { id: "B", text: "Penetration testing is completely prohibited on AWS under all circumstances" },
      { id: "C", text: "Only AWS employees are permitted to test customer resources" },
      { id: "D", text: "Penetration testing requires a signed BAA regardless of workload" },
    ],
    correctAnswers: ["A"],
    hint: "AWS publishes a specific policy listing permitted testing activities and services that still require prior authorization.",
    explanation:
      "AWS allows customers to conduct security testing against their own AWS infrastructure for a list of permitted services without prior approval, as outlined in the AWS Customer Support Policy for Penetration Testing, though certain services and activities (like DDoS simulation) still require authorization.",
    recommendedStudy: "AWS Penetration Testing Policy",
  },
  {
    id: "sec-040",
    domain: "Security and Compliance",
    topic: "Network Security",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which VPC feature allows you to filter traffic by explicitly allowing or denying rules at the subnet level, evaluated in numerical order?",
    options: [
      { id: "A", text: "Security groups" },
      { id: "B", text: "Network ACLs (NACLs)" },
      { id: "C", text: "Route tables" },
      { id: "D", text: "Internet gateways" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Network ACLs act as a stateless firewall at the subnet level, with numbered rules evaluated in order, supporting both allow and deny statements for inbound and outbound traffic.",
    recommendedStudy: "Amazon VPC Documentation - Network ACLs",
  },
  {
    id: "sec-041",
    domain: "Security and Compliance",
    topic: "Shared Responsibility Model",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A retail company stores customer credit card data in an Amazon S3 bucket that is accidentally left publicly accessible due to a misconfigured bucket policy. Under the Shared Responsibility Model, who is responsible for this exposure?",
    options: [
      { id: "A", text: "AWS, because it hosts the storage service" },
      { id: "B", text: "The customer, because bucket policy configuration is a customer responsibility" },
      { id: "C", text: "Neither party is responsible" },
      { id: "D", text: "The end users whose data was exposed" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Configuring resource permissions, such as S3 bucket policies, falls under the customer's responsibility for security 'in' the cloud. Misconfigurations of customer-controlled settings are the customer's responsibility.",
    recommendedStudy: "AWS Shared Responsibility Model Documentation",
  },
  {
    id: "sec-042",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which of the following is a benefit of AWS's compliance certifications for customers operating in regulated industries?",
    options: [
      {
        id: "A",
        text: "Customers can leverage AWS's certifications as part of their own compliance efforts, reducing audit scope",
      },
      { id: "B", text: "Customers no longer need to configure any security controls" },
      { id: "C", text: "Compliance certifications guarantee application-level security automatically" },
      { id: "D", text: "Certifications only apply to AWS's internal operations and provide no customer benefit" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS's compliance certifications validate the security of the underlying infrastructure, which customers can leverage as evidence for their own audits, reducing the scope of what customers must independently validate.",
    recommendedStudy: "AWS Compliance Programs Overview",
  },
  {
    id: "sec-043",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Hard",
    type: "scenario",
    question:
      "An organization wants employees to sign in once using their existing corporate Active Directory credentials and access multiple AWS accounts and business applications without separate AWS passwords. Which AWS service enables this centrally?",
    options: [
      { id: "A", text: "AWS IAM Identity Center (successor to AWS SSO)" },
      { id: "B", text: "Amazon Cognito user pools only" },
      { id: "C", text: "IAM Access Analyzer" },
      { id: "D", text: "AWS Directory Service alone, with no other integration" },
    ],
    correctAnswers: ["A"],
    hint: "Think about the service designed for centralized workforce single sign-on across multiple AWS accounts.",
    explanation:
      "AWS IAM Identity Center provides centralized single sign-on access to multiple AWS accounts and business applications, and can integrate with existing identity providers such as Microsoft Active Directory.",
    recommendedStudy: "AWS IAM Identity Center Documentation",
  },
  {
    id: "sec-044",
    domain: "Security and Compliance",
    topic: "Data Encryption",
    difficulty: "Easy",
    type: "standard",
    question:
      "What does 'encryption at rest' protect?",
    options: [
      { id: "A", text: "Data stored on disk or in a database" },
      { id: "B", text: "Data only while it is being transmitted over a network" },
      { id: "C", text: "Only data stored in memory during processing" },
      { id: "D", text: "Nothing; it is a marketing term with no technical meaning" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Encryption at rest protects data that is stored, such as on EBS volumes, in S3 objects, or in database tables, ensuring the data remains unreadable without the correct decryption key even if underlying storage media is compromised.",
    recommendedStudy: "AWS Security - Encryption at Rest",
  },
  {
    id: "sec-045",
    domain: "Security and Compliance",
    topic: "Incident Response",
    difficulty: "Medium",
    type: "scenario",
    question:
      "Which resource provides real-time information about the health of AWS services relevant to a specific customer's account and resources?",
    options: [
      { id: "A", text: "AWS Personal Health Dashboard" },
      { id: "B", text: "AWS Service Health Dashboard (public)" },
      { id: "C", text: "AWS Artifact" },
      { id: "D", text: "AWS Trusted Advisor" },
    ],
    correctAnswers: ["A"],
    explanation:
      "The AWS Personal Health Dashboard provides a personalized view of the performance and availability of AWS services relevant to the specific resources in a customer's account, alerting them to events that may affect them directly.",
    recommendedStudy: "AWS Personal Health Dashboard Documentation",
  },
  {
    id: "sec-046",
    domain: "Security and Compliance",
    topic: "IAM",
    difficulty: "Medium",
    type: "standard",
    question:
      "What type of policy can be attached directly to an S3 bucket to control access, independent of the requester's IAM identity policy?",
    options: [
      { id: "A", text: "A resource-based policy (bucket policy)" },
      { id: "B", text: "An IAM group policy" },
      { id: "C", text: "A service control policy only" },
      { id: "D", text: "A root user policy" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Resource-based policies, such as S3 bucket policies, are attached directly to the resource and specify who can access it and what actions they can perform, complementing identity-based IAM policies.",
    recommendedStudy: "AWS IAM Documentation - Resource-Based Policies",
  },
  {
    id: "sec-047",
    domain: "Security and Compliance",
    topic: "Compliance Programs",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which of the following best describes the 'right to audit' element of the AWS Shared Responsibility Model for compliance?",
    options: [
      {
        id: "A",
        text: "Customers inherit controls validated by independent auditors of AWS's infrastructure, reducing the need to audit that layer themselves",
      },
      { id: "B", text: "Customers must physically inspect every AWS data center themselves" },
      { id: "C", text: "AWS audits customer application code automatically" },
      { id: "D", text: "Compliance auditing is not possible in cloud environments" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Because AWS undergoes regular independent audits of its infrastructure, customers can inherit those controls as part of their compliance program instead of needing to audit the underlying infrastructure themselves.",
    recommendedStudy: "AWS Compliance Programs Overview - Shared Controls",
  },
  {
    id: "sec-048",
    domain: "Security and Compliance",
    topic: "Network Security",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS networking resource acts as a virtual firewall that controls inbound and outbound traffic at the instance level?",
    options: [
      { id: "A", text: "Security group" },
      { id: "B", text: "Route table" },
      { id: "C", text: "Internet gateway" },
      { id: "D", text: "NAT gateway" },
    ],
    correctAnswers: ["A"],
    explanation:
      "A security group acts as a virtual firewall for an EC2 instance (or ENI), controlling inbound and outbound traffic based on rules you define.",
    recommendedStudy: "Amazon VPC Documentation - Security Groups",
  },
];
