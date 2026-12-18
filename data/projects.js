// Add/edit project entries here. Each renders as a card showing just the
// title + tagline; clicking it opens a modal with the full `facts` list.
const projects = [
  {
    title: "Cloud-to-Cloud Data Syncing",
    tagline: "Built a Kafka consumer for cloud-to-cloud data synchronization between a critical partner!",
    facts: [
      "Supported the integration of 1M+ customer accounts",
      "Utilized HTTP REST to post real-time progress updates",
      "Built across a distributed services ecosystem spanning Kafka, Redis, Kubernetes, and Helm",
      "Owned and maintained the service, including monitoring and alerting"
    ],
    tags: ["Kafka", "Redis", "Kubernetes", "Helm", "REST"],
    link: "",
    repo: "",
  },
  {
    title: "Z-Wave Real-Time Installation Updates",
    tagline: "Worker service streaming real-time installation updates for partners!",
    facts: [
      "Designed and implemented a worker service bridging Kafka event streams with internal REST APIs",
      "Project Lead Engineer for cross-team work spanning 3+ teams and multiple engineers",
      "Processed 1K+ updates daily with 99% success rate",
    ],
    tags: ["Kafka", "REST", "Z-Wave SmartStart"],
    link: "",
    repo: "",
  },
  {
    title: "Z-Wave Device Re-Initialization Modernization",
    tagline: "Modernized a legacy device re-initialization workflow!",
    facts: [
      "Re-architected the Alarm.com device re-initialization workflow",
      "Eliminated critical legacy technical debt and improved maintainability",
      "Migrated 30k+ daily transactions to the modernized service",
      "Redesigned database schemas to use GUIDs - enabled uniqueness across distributed services",
    ],
    tags: ["SQL Server", "Z-Wave"],
    link: "",
    repo: "",
  },
  {
    title: "Z-Wave Hardware Transitions and Upgrades",
    tagline: "Built out multiple phases of a feature enabling seamless hardware upgrades!",
    facts: [
      "Enabled easier dealer security panel upgrades and transitions",
      "Achieved a 95%+ production success rate",
      "Success measured and monitored through Wavefront, now Grafana dashboards",
    ],
    tags: ["C#", "Wavefront", "Grafana", "Z-Wave"],
    link: "",
    repo: "",
  },
  {
    title: "Z-Wave Device Initialization Modernization",
    tagline: "Modernized device initialization flow at multi-million scale!",
    facts: [
      "Built and maintained a new device initialization flow processing 5M+ device additions",
      "Achieved a 95%+ success rate across distributed backend services",
      "Powered by SQL Server, Kafka, and Grafana",
    ],
    tags: ["SQL Server", "Kafka", "Grafana", "Z-Wave"],
    link: "",
    repo: "",
  },
  {
    title: "Automated Ball Launcher",
    tagline: "Academic capstone: automated dog ball launcher!",
    facts: [
      "This was my academic capstone project at UVA",
      "Built a functioning automated dog ball launcher with 180-degree rotation",
      "Supported multiple launch speeds",
      "Primarily wrote embedded C code for a Texas-Instruments Microcontroller"
    ],
    tags: ["Embedded C", "TI Microcontroller"],
    link: "",
    repo: "",
  },
];
