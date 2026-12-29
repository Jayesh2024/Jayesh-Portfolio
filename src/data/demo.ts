import {
  ExperienceCompany,
  ProjectItem,
  SkillGroup,
  WritingVideoItem,
} from './portfolio';

/**
 * Sample / Demo Entries for Layout Stress-Testing
 * -----------------------------------------------
 * Kept completely separate from your real portfolio data in `src/data/portfolio.ts`.
 * Toggle `showDemoData` in `src/data/portfolio.ts` to preview these entries.
 */

export interface DemoPortfolioData {
  resumePath: string;
  experience: ExperienceCompany[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  writingAndVideos: WritingVideoItem[];
}

export const demoData: DemoPortfolioData = {
  resumePath: '/demo-resume.pdf',
  experience: [
    {
      company: 'Demo — Acme Ledger Systems',
      period: 'Jan 2023 – Apr 2024',
      roleSummary: 'Backend Engineer (Demo Entry)',
      engagements: [
        {
          project: 'Demo Settlement Core',
          domain: 'Real-time clearing & reconciliation',
          period: 'Jun 2023 – Apr 2024',
          highlights: [
            'Designed idempotent Java and Spring Boot event ingestion workers handling retry queues and dead-letter recovery without duplicating ledger entries',
            'Automated container image builds with multi-stage Dockerfiles, Jenkins pipelines, and Trivy vulnerability gates before pushing signed artifacts',
          ],
          stack: ['Java', 'Spring Boot', 'Docker', 'Jenkins', 'Trivy', 'MySQL'],
        },
      ],
    },
    {
      company: 'Demo — Northstar Cloud & Distributed Platform Engineering Group',
      period: 'Jul 2022 – Dec 2022',
      roleSummary:
        'Demo Platform Intern working across multi-cluster Kubernetes observability, automated release orchestration, and zero-downtime Spring Boot gateway migrations',
      engagements: [
        {
          project:
            'Demo Multi-Region Service Mesh & Automated Container Compliance Verification Pipeline',
          domain:
            'Very long text layout test for enterprise infrastructure tooling and continuous delivery governance across distributed cloud environments',
          period: 'Jul 2022 – Dec 2022',
          highlights: [
            'Built repeatable Bash and Jenkins automation scripts to validate Maven artifacts, run static dependency checks, package lightweight runtime containers, and roll out canary deployments across isolated EKS namespaces using kubectl',
            'Documented runbooks for incident triage, OAuth 2.0 token rotation, and Redis failover verification so on-call engineers could diagnose degraded downstream dependencies quickly',
          ],
          stack: ['Java', 'Spring Security', 'OAuth 2.0', 'Redis', 'AWS EKS', 'kubectl', 'Bash'],
        },
      ],
    },
  ],

  projects: [
    {
      id: 'demo-kafka-outbox-relay',
      title: 'Demo — Transactional Outbox Relay',
      summary:
        'Spring Boot service polling an outbox table in MySQL to publish consistent domain events across containers.',
      stack: ['Java', 'Spring Boot', 'MySQL', 'Docker Compose'],
      url: 'https://github.com/example/demo-outbox-relay',
      architectureNotes: [
        'Persists business state and outbox events inside a single local database transaction',
        'Uses a scheduled worker to forward pending events and mark records processed',
      ],
    },
    {
      id: 'demo-eks-blue-green-deployer',
      title: 'Demo — Kubernetes Blue-Green Rollout CLI',
      summary:
        'Shell and kubectl helper scripts for shifting service selectors between blue and green deployments.',
      stack: ['Bash', 'Docker', 'kubectl', 'AWS ECR', 'AWS EKS'],
      // Intentionally has no architectureNotes to verify the expand button hides automatically
    },
    {
      id: 'demo-very-long-distributed-gateway-resilience-workbench',
      title:
        'Demo — Very Long Project Title for Distributed Spring Boot Rate-Limiting, Circuit-Breaking, and Multi-Node Container Failover Testing',
      summary:
        'This is an intentionally long demo project description designed to verify how multi-line summaries, long unbreakable technical identifiers, and dense stack metadata wrap inside responsive two-column cards without overflowing horizontally or clipping adjacent buttons on mobile or desktop viewports.',
      stack: [
        'Java',
        'Spring Boot',
        'Feign',
        'Consul',
        'Redis',
        'Hazelcast',
        'Docker Compose',
        'Jenkins',
        'Trivy',
      ],
      url: 'https://github.com/example/demo-distributed-gateway-resilience-workbench',
      architectureNotes: [
        'Exercises long multi-clause architecture notes inside the collapsible drawer to confirm clean line-height, bullet alignment, and vertical spacing across narrow mobile screens as well as wide desktop monitors',
        'Routes service-to-service Feign calls through Consul service discovery while isolating Redis rate-limiter state per tenant',
      ],
    },
  ],

  skills: [
    {
      group: 'Demo — Observability & Ops',
      items: [
        { name: 'Prometheus', icon: 'prometheus' },
        { name: 'Grafana', icon: 'grafana' },
        { name: 'kubectl', icon: 'kubernetes' },
        { name: 'Helm', icon: 'helm' },
        { name: 'Linux CLI', icon: 'linux' },
      ],
    },
    {
      group: 'Demo — Messaging & Resilience Patterns (Long Group Label Test)',
      items: [
        { name: 'Circuit Breakers' },
        { name: 'Rate Limiting', icon: 'unknown-icon-key' },
        { name: 'Idempotency Keys' },
        { name: 'Read-Write Routing' },
        { name: 'Zero-Downtime Rollouts' },
      ],
    },
  ],

  writingAndVideos: [
    {
      title: 'Demo — Containerizing Spring Boot Services with Trivy Scans in Jenkins',
      platform: 'Newsletter • Substack',
      url: 'https://substack.com/@example',
    },
    {
      title: 'Demo — Setting Up MySQL GTID Primary/Replica Replication in Docker',
      platform: 'YouTube',
      url: 'https://www.youtube.com/watch?v=demo',
    },
    {
      title:
        'Demo — Very Long Article Headline: Lessons from Moving Hazelcast from Embedded Mode to Client-Server Clusters Across Multiple Spring Boot Microservices',
      platform: 'Other',
      url: 'https://example.com/demo-hazelcast-client-server-architecture',
    },
  ],
};
