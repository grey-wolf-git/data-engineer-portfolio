export const resumeData = {
  personal: {
    name: "Abhinav Raj",
    role: "Data Engineer",
    email: "abhinavraj.scoe.eandtc@gmail.com",
    phone: "+917488799023",
    links: [
      { label: "linkedin", url: "https://linkedin.com/in/abhinavraj-de" },
      { label: "portfolio", url: "#" },
      { label: "github", url: "https://github.com/abhinav-raj-2023" }
    ]
  },
  education: [
    {
      degree: "Bachelor of Engineering (B.E.)",
      institution: "Sinhgad College of Engineering, Pune",
      period: "Graduated: 2023",
      metrics: "CGPA: 9.38/10.0"
    },
    {
      degree: "Higher Secondary (CBSE) | XII Standard",
      institution: "Holy Cross Public School",
      period: "2018",
      metrics: ""
    },
    {
      degree: "Secondary (CBSE) | X Standard",
      institution: "DAV Public School",
      period: "2016",
      metrics: ""
    }
  ],
  skills: [
    { label: "Languages", value: "Java, Python, C/C++" },
    { label: "Big Data Technologies", value: "Apache Spark, Kafka, Hudi, Hive, Kafka Connect, Debezium" },
    { label: "Frameworks & Engines", value: "Spring Boot, Trino, StarRocks, Hive Query Engine" },
    { label: "Cloud Platform (GCP)", value: "GKE, BigQuery, Dataflow, Pub/Sub, Cloud Storage, Kubernetes" },
    { label: "Fundamentals", value: "Data Structures & Algorithms, DBMS, Operating Systems, Networks" }
  ],
  experience: [
    {
      company: "NoBroker Technologies Solutions",
      location: "Bangalore",
      role: "Data Engineer",
      period: "Feb 2025 – Present",
      projects: [
        {
          title: "In-House Data Ingestion Platform",
          points: [
            "Architected self-service data ingestion platform using Java Spring Boot, enabling teams to onboard MySQL, MongoDB, Elasticsearch sources to Metabase analytics—reducing onboarding time by 70%",
            "Engineered automated pipeline orchestration with Spark Operator on Google Kubernetes Engine (GKE), using YAML configurations to schedule Apache Spark jobs for batch and streaming workflows",
            "Built real-time monitoring dashboard providing pipeline visibility, lag tracking, and ingestion status across 1,600+ tables, improving operational observability",
            "Implemented data lakehouse architecture using Apache Hudi for incremental processing, Kafka for streaming, and Hive/StarRocks for analytics and reporting",
            "Developed configurable transformation framework enabling teams to apply custom business logic via declarative config, eliminating manual code changes"
          ]
        },
        {
          title: "Triggerman Intelligent Spark Job Orchestration System",
          points: [
            "Developed Java-based job scheduler using Quartz to monitor and optimize Spark applications via Spark Operator on Kubernetes, running health checks every 15 minutes",
            "Engineered lag-aware prioritization algorithm that dynamically reschedules high-lag tables with increased resources, while grouping large-lag tables together for priority execution",
            "Implemented intelligent resource management that auto-scales Spark pod resources based on table lag severity and pauses non-critical pipelines during off-peak hours",
            "Reduced GCP operational costs by 32-38% through optimized cluster resource utilization and minimized Google Cloud Storage bucket operations across business verticals"
          ]
        },
        {
          title: "Apache Hudi Migration & Framework Enhancement",
          points: [
            "Led zero-downtime migration of 1,600+ production Spark jobs from Apache Hudi v0.13 to v1.0.2 on Kubernetes, maintaining 100% pipeline availability across enterprise data platform",
            "Enhanced Hudi core framework to handle high-volume ingestion workloads, optimizing write performance and compaction strategies for improved throughput and reduced processing latency",
            "Identified and reported critical production bugs in Hudi v1.0.2 to Apache open-source community, contributing patches that improved framework stability for enterprise deployments"
          ]
        }
      ]
    },
    {
      company: "Jio Platforms Limited",
      location: "Mumbai",
      role: "Data Engineer",
      period: "Dec 2023 – Feb 2025",
      projects: [
        {
          title: "Real-Time Network Monitoring Platform – Mahakumbh Mela 2025",
          points: [
            "Built event-driven data pipeline with Apache Airflow orchestrating PySpark applications to process FileSensor data every 15 minutes, automating network health monitoring",
            "Created robust XML parsing framework handling multi-level nested structures, extracting signal strength metrics and transforming raw sensor data into clean, analytics-ready DataFrames",
            "Designed intelligent classification system that compares sensor readings against threshold values, categorizes signal quality weak or strong, and segregates weak-signal customers into dedicated Hive table",
            "Facilitated rapid outage response by providing real-time visibility into network issues and customer impact during critical large-scale event infrastructure operations"
          ]
        }
      ]
    }
  ]
};
