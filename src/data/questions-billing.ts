import { Question } from "@/lib/types";

export const billingQuestions: Question[] = [
  {
    id: "bill-001",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS Support Plan is the minimum tier that includes access to a Technical Account Manager (TAM)?",
    options: [
      { id: "A", text: "Basic Support" },
      { id: "B", text: "Developer Support" },
      { id: "C", text: "Business Support" },
      { id: "D", text: "Enterprise Support" },
    ],
    correctAnswers: ["D"],
    explanation:
      "A Technical Account Manager (TAM) is provided starting with the Enterprise Support plan (and Enterprise On-Ramp), offering proactive guidance and a designated point of contact, which is not included in Basic, Developer, or Business plans.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
  {
    id: "bill-002",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A startup needs 24/7 access to Cloud Support Engineers via chat and email for general guidance, but does not require phone support or a 1-hour response time for business-critical issues. Which support plan best fits?",
    options: [
      { id: "A", text: "Basic Support" },
      { id: "B", text: "Developer Support" },
      { id: "C", text: "Business Support" },
      { id: "D", text: "Enterprise Support" },
    ],
    correctAnswers: ["B"],
    explanation:
      "Developer Support provides business-hours access to Cloud Support Engineers via email/web ticket (general guidance response times, not 24/7 chat with 1-hour urgent SLAs), suited for those experimenting or testing on AWS without production-critical needs; note actual response times vary by severity, but Developer sits between Basic and Business in scope and cost.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
  {
    id: "bill-003",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company running production workloads needs a 1-hour response time for business-critical system down issues and 24/7 phone, chat, and email access to Cloud Support Engineers. Which is the minimum support plan that meets this?",
    options: [
      { id: "A", text: "Basic Support" },
      { id: "B", text: "Developer Support" },
      { id: "C", text: "Business Support" },
      { id: "D", text: "Enterprise Support only" },
    ],
    correctAnswers: ["C"],
    explanation:
      "Business Support provides 24/7 access to Cloud Support Engineers via phone, chat, and email, along with a 1-hour response time for business-critical system down issues, making it the minimum tier for production workloads with this requirement.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
  {
    id: "bill-004",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which AWS Support Plan is included automatically and free of charge for every AWS account?",
    options: [
      { id: "A", text: "Basic Support" },
      { id: "B", text: "Developer Support" },
      { id: "C", text: "Business Support" },
      { id: "D", text: "Enterprise Support" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Basic Support is included free of charge for all AWS customers and provides access to customer service, documentation, whitepapers, and support forums, along with some Trusted Advisor checks.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
  {
    id: "bill-005",
    domain: "Billing and Pricing",
    topic: "Pricing Tools",
    difficulty: "Medium",
    type: "scenario",
    question:
      "Before migrating to AWS, a company wants to estimate the monthly cost of a proposed architecture involving EC2, RDS, and S3. Which tool should they use?",
    options: [
      { id: "A", text: "AWS Pricing Calculator" },
      { id: "B", text: "AWS Cost Explorer" },
      { id: "C", text: "AWS Budgets" },
      { id: "D", text: "AWS Cost and Usage Report" },
    ],
    correctAnswers: ["A"],
    explanation:
      "The AWS Pricing Calculator lets you estimate the cost of AWS services for a planned architecture before deploying it, helping with budgeting and planning prior to migration.",
    recommendedStudy: "AWS Pricing Calculator Documentation",
  },
  {
    id: "bill-006",
    domain: "Billing and Pricing",
    topic: "Cost Management Tools",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to visualize and analyze its AWS spending patterns over the past 12 months and forecast future costs based on historical usage. Which tool should they use?",
    options: [
      { id: "A", text: "AWS Cost Explorer" },
      { id: "B", text: "AWS Pricing Calculator" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "AWS Artifact" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Cost Explorer provides visualizations and reports of historical AWS spending and usage patterns, and includes a forecasting feature to help predict future costs based on past trends.",
    recommendedStudy: "AWS Cost Explorer Documentation",
  },
  {
    id: "bill-007",
    domain: "Billing and Pricing",
    topic: "Cost Management Tools",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants to receive an automatic alert when its monthly AWS spending is forecasted to exceed a defined threshold. Which service should they configure?",
    options: [
      { id: "A", text: "AWS Budgets" },
      { id: "B", text: "AWS Cost Explorer alone" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "AWS Organizations" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Budgets lets you set custom cost and usage budgets that alert you via email or SNS notification when actual or forecasted costs exceed your defined thresholds.",
    recommendedStudy: "AWS Budgets Documentation",
  },
  {
    id: "bill-008",
    domain: "Billing and Pricing",
    topic: "Cost Management Tools",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company wants the most granular, itemized breakdown of its AWS costs and usage, including data at the resource level, to feed into its own internal financial reporting system. Which resource provides this?",
    options: [
      { id: "A", text: "AWS Cost and Usage Report (CUR)" },
      { id: "B", text: "AWS Budgets" },
      { id: "C", text: "AWS Trusted Advisor" },
      { id: "D", text: "AWS Personal Health Dashboard" },
    ],
    correctAnswers: ["A"],
    hint: "Think about the most detailed, downloadable, line-item report of billing data available, often delivered to an S3 bucket.",
    explanation:
      "The AWS Cost and Usage Report (CUR) provides the most comprehensive and granular set of cost and usage data available, including hourly, resource-level line items, which can be delivered to an S3 bucket for further analysis or integration with internal systems.",
    recommendedStudy: "AWS Cost and Usage Report Documentation",
  },
  {
    id: "bill-009",
    domain: "Billing and Pricing",
    topic: "Consolidated Billing",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company with 15 separate AWS accounts across different departments wants to combine usage across all accounts to take advantage of volume pricing discounts and receive one bill. What should they set up?",
    options: [
      { id: "A", text: "Consolidated billing through AWS Organizations" },
      { id: "B", text: "15 separate Business Support plans" },
      { id: "C", text: "AWS Budgets in each account individually" },
      { id: "D", text: "A single shared IAM user across all accounts" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Consolidated billing, a feature of AWS Organizations, combines usage from all member accounts, which can result in volume pricing discounts, and provides a single bill for all accounts under the management/payer account.",
    recommendedStudy: "AWS Organizations Documentation - Consolidated Billing",
  },
  {
    id: "bill-010",
    domain: "Billing and Pricing",
    topic: "Free Tier",
    difficulty: "Easy",
    type: "standard",
    question:
      "What does the AWS Free Tier offer to new customers?",
    options: [
      {
        id: "A",
        text: "A combination of always-free, 12-months-free, and short-term trial offers across select services",
      },
      { id: "B", text: "Unlimited free usage of all AWS services forever" },
      { id: "C", text: "Free usage only for Enterprise Support customers" },
      { id: "D", text: "A one-time credit with no service restrictions" },
    ],
    correctAnswers: ["A"],
    explanation:
      "The AWS Free Tier includes three types of offers: always-free offers available to all customers, 12-months-free offers starting from account creation, and short-term trials for specific services, each with defined usage limits.",
    recommendedStudy: "AWS Free Tier Overview",
  },
  {
    id: "bill-011",
    domain: "Billing and Pricing",
    topic: "Pricing Models",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants flexible compute discounts similar to Reserved Instances but without committing to a specific instance family, size, or Region, applying automatically to usage across EC2, Fargate, and Lambda. Which pricing model fits?",
    options: [
      { id: "A", text: "Savings Plans" },
      { id: "B", text: "Spot Instances" },
      { id: "C", text: "Dedicated Hosts" },
      { id: "D", text: "On-Demand only" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Savings Plans offer significant discounts (similar to Reserved Instances) in exchange for a commitment to a consistent amount of usage (measured in $/hour) for a 1- or 3-year term, and automatically apply across EC2, Fargate, and Lambda usage regardless of instance family, size, or Region (for Compute Savings Plans).",
    recommendedStudy: "AWS Savings Plans Documentation",
  },
  {
    id: "bill-012",
    domain: "Billing and Pricing",
    topic: "Total Cost of Ownership",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which tool helps organizations compare the cost of running workloads on-premises versus migrating them to AWS?",
    options: [
      { id: "A", text: "AWS Migration Evaluator (formerly TSO Logic)" },
      { id: "B", text: "AWS Budgets" },
      { id: "C", text: "AWS Config" },
      { id: "D", text: "AWS Trusted Advisor" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Migration Evaluator helps build a data-driven business case for AWS by analyzing on-premises infrastructure and estimating the total cost of ownership (TCO) comparison between on-premises and AWS.",
    recommendedStudy: "AWS Migration Evaluator Documentation",
  },
  {
    id: "bill-013",
    domain: "Billing and Pricing",
    topic: "Trusted Advisor",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company wants automated recommendations across cost optimization, security, fault tolerance, performance, and service limits for their AWS account. Which service provides this?",
    options: [
      { id: "A", text: "AWS Trusted Advisor" },
      { id: "B", text: "AWS Budgets" },
      { id: "C", text: "AWS Cost Explorer" },
      { id: "D", text: "AWS Artifact" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS Trusted Advisor inspects your AWS environment and provides real-time recommendations across five categories: cost optimization, performance, security, fault tolerance, and service limits.",
    recommendedStudy: "AWS Trusted Advisor Documentation",
  },
  {
    id: "bill-014",
    domain: "Billing and Pricing",
    topic: "Trusted Advisor",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company on the Basic Support plan wants access to the full set of Trusted Advisor checks across all categories, not just the limited core checks. What must they do?",
    options: [
      { id: "A", text: "Upgrade to at least Business Support (or higher)" },
      { id: "B", text: "Nothing; Basic Support already includes all checks" },
      { id: "C", text: "Contact AWS sales for a one-time exception" },
      { id: "D", text: "Enable AWS Organizations" },
    ],
    correctAnswers: ["A"],
    hint: "Full Trusted Advisor checks across all categories require a paid support tier at or above a specific level.",
    explanation:
      "Basic and Developer Support plans only provide access to a limited set of core security and service limit checks in Trusted Advisor. Full access to all Trusted Advisor checks requires Business, Enterprise On-Ramp, or Enterprise Support.",
    recommendedStudy: "AWS Trusted Advisor Documentation - Support Plan Requirements",
  },
  {
    id: "bill-015",
    domain: "Billing and Pricing",
    topic: "Billing Alarms",
    difficulty: "Medium",
    type: "scenario",
    question:
      "Which combination of services can be used to trigger a CloudWatch alarm when estimated AWS charges exceed a specified threshold?",
    options: [
      { id: "A", text: "Amazon CloudWatch billing alarms (based on billing metric data)" },
      { id: "B", text: "AWS Artifact and IAM" },
      { id: "C", text: "Amazon GuardDuty and Macie" },
      { id: "D", text: "AWS Direct Connect and VPN" },
    ],
    correctAnswers: ["A"],
    explanation:
      "You can enable billing alerts and use Amazon CloudWatch to create billing alarms that notify you (e.g., via SNS) when estimated charges exceed a threshold you define.",
    recommendedStudy: "AWS Billing Documentation - CloudWatch Billing Alarms",
  },
  {
    id: "bill-016",
    domain: "Billing and Pricing",
    topic: "Pricing Models",
    difficulty: "Easy",
    type: "standard",
    question:
      "Which of the following is a core factor that AWS pricing is generally based on for most services?",
    options: [
      { id: "A", text: "Compute, storage, and outbound data transfer" },
      { id: "B", text: "Number of employees at the company" },
      { id: "C", text: "The customer's physical location only" },
      { id: "D", text: "A single flat fee for all services combined" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS pricing for most services is fundamentally driven by three factors: compute used, storage used, and data transferred out of AWS (inbound data transfer is generally free).",
    recommendedStudy: "AWS Pricing Overview - Fundamental Drivers",
  },
  {
    id: "bill-017",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Medium",
    type: "standard",
    question:
      "Which AWS Support feature is available starting with the Business Support plan that provides architectural guidance for specific use cases?",
    options: [
      { id: "A", text: "Access to Infrastructure Event Management and general architectural guidance" },
      { id: "B", text: "A dedicated Technical Account Manager" },
      { id: "C", text: "Concierge support team" },
      { id: "D", text: "None; this is only available with Basic Support" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Business Support provides general architectural guidance in the context of specific use cases, along with optional access to Infrastructure Event Management for an additional fee, whereas dedicated TAMs and Concierge support are Enterprise-tier features.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
  {
    id: "bill-018",
    domain: "Billing and Pricing",
    topic: "Data Transfer Costs",
    difficulty: "Medium",
    type: "scenario",
    question:
      "A company transfers a large volume of data from an EC2 instance to the internet. How is this typically billed compared to data transferred into AWS from the internet?",
    options: [
      {
        id: "A",
        text: "Outbound data transfer to the internet is typically charged, while inbound data transfer is typically free",
      },
      { id: "B", text: "Both inbound and outbound data transfer are always free" },
      { id: "C", text: "Both inbound and outbound data transfer are always charged equally" },
      { id: "D", text: "Only inbound data transfer is charged" },
    ],
    correctAnswers: ["A"],
    explanation:
      "AWS generally charges for data transferred out of AWS to the internet, while data transferred into AWS from the internet is typically free, an important consideration in the cost of an architecture.",
    recommendedStudy: "AWS Pricing Overview - Data Transfer",
  },
  {
    id: "bill-019",
    domain: "Billing and Pricing",
    topic: "Reserved Instance Payment Options",
    difficulty: "Hard",
    type: "scenario",
    question:
      "A company wants to purchase a 3-year Reserved Instance and maximize its discount, and is willing to pay the entire cost upfront. Which Reserved Instance payment option should they choose?",
    options: [
      { id: "A", text: "All Upfront" },
      { id: "B", text: "No Upfront" },
      { id: "C", text: "Partial Upfront" },
      { id: "D", text: "Monthly installments with no commitment" },
    ],
    correctAnswers: ["A"],
    hint: "Among the three RI payment options, one requires the full commitment paid at the start and yields the greatest discount.",
    explanation:
      "The All Upfront payment option for Reserved Instances requires paying for the entire term in advance and provides the largest discount of the three payment options (All Upfront, Partial Upfront, No Upfront).",
    recommendedStudy: "Amazon EC2 Pricing - Reserved Instance Payment Options",
  },
  {
    id: "bill-020",
    domain: "Billing and Pricing",
    topic: "Consolidated Billing",
    difficulty: "Medium",
    type: "standard",
    question:
      "In an AWS Organizations consolidated billing setup, which account receives and pays the single combined bill?",
    options: [
      { id: "A", text: "The management (payer) account" },
      { id: "B", text: "Each member account individually" },
      { id: "C", text: "A randomly selected member account each month" },
      { id: "D", text: "AWS Support directly bills each department" },
    ],
    correctAnswers: ["A"],
    explanation:
      "In consolidated billing, the management account (formerly called the master/payer account) receives and is responsible for paying the single bill covering usage from all member accounts in the organization.",
    recommendedStudy: "AWS Organizations Documentation - Consolidated Billing",
  },
  {
    id: "bill-021",
    domain: "Billing and Pricing",
    topic: "Support Plans",
    difficulty: "Easy",
    type: "standard",
    question:
      "A solo developer building a personal side project wants free access to documentation, whitepapers, and community support forums with no paid support commitment. Which support plan meets this need?",
    options: [
      { id: "A", text: "Basic Support" },
      { id: "B", text: "Developer Support" },
      { id: "C", text: "Business Support" },
      { id: "D", text: "Enterprise Support" },
    ],
    correctAnswers: ["A"],
    explanation:
      "Basic Support is free for all AWS accounts and provides access to customer service, documentation, whitepapers, and support forums — sufficient for a solo developer's personal, non-critical project.",
    recommendedStudy: "AWS Support Plans Comparison",
  },
];
