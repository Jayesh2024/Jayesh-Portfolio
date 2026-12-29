/**
 * Central Portfolio Data Store
 * ----------------------------
 * Edit, add, remove, or reorder any entry in this file to update the entire site.
 *
 * Rules built into the UI:
 * 1. Empty strings ("") or placeholder strings wrapped in [brackets] are hidden automatically.
 * 2. If a section has no visible entries, both the section and its navigation link are hidden.
 * 3. If a project has no architectureNotes, its expand button is hidden.
 * 4. If resumePath is empty or wrapped in [brackets], the "Download Resume" button is hidden.
 * 5. Toggle `showDemoData` below to `true` to preview sample layout entries from `src/data/demo.ts`.
 * 6. Each skill and link accepts an optional `icon` key. Missing or unknown keys show a neutral generic icon.
 *    Supported `icon` keys: email, github, linkedin, substack, youtube, java, springboot, springsecurity,
 *    oauth, microservices, keycloak, feign, consul, docker, kubernetes, kubectl, jenkins, githubactions, cicd,
 *    trivy, sonarqube, jfrog, jinja, nginx, bash, aws, eks, ecr, codepipeline, codebuild, codedeploy,
 *    codecommit, iam, s3, secretsmanager, mysql, postgresql, redis, hazelcast, git, bitbucket, sourcetree,
 *    gradle, maven, prometheus, grafana, elasticsearch, vscode, intellij, eclipse, sts, dbeaver, jira, helm, linux.
 */

// Flip to `true` to preview sample experience, projects, skills, and articles from `src/data/demo.ts`.
// Keep `false` to show only your real data.
export const showDemoData: boolean = false;

export type WritingPlatform = 'Newsletter • Substack' | 'YouTube' | (string & {});

export type TelemetryStatusTone = 'passed' | 'live' | 'fast';

export interface TelemetryRow {
  id: string;
  label: string;
  stack: string;
  status: string;
  tone: TelemetryStatusTone;
  progress: number;
  hoverDetail: string;
}

export interface SystemTelemetryData {
  headerLeft: string;
  statusBadge: string;
  rows: TelemetryRow[];
  footerLeft: string;
  footerRight: string;
}

export interface ProfileData {
  name: string;
  logoPath: string;
  rolePrefix: string;
  roles: string[];
  location: string;
  summary: string;
  resumePath: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutData {
  sectionTitle: string;
  navLabel: string;
  paragraphs: string[];
  facts: AboutFact[];
}

export interface ExperienceEngagement {
  project: string;
  domain: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceCompany {
  company: string;
  period: string;
  roleSummary: string;
  engagements: ExperienceEngagement[];
}

export interface ExperienceData {
  sectionTitle: string;
  navLabel: string;
  items: ExperienceCompany[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  url?: string;
  architectureNotes?: string[];
}

export interface ProjectsData {
  sectionTitle: string;
  navLabel: string;
  intro?: string;
  expandNotesLabel: string;
  collapseNotesLabel: string;
  viewLinkLabel: string;
  items: ProjectItem[];
}

export interface SkillEntry {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  group: string;
  items: Array<string | SkillEntry>;
}

export interface SkillsData {
  sectionTitle: string;
  navLabel: string;
  items: SkillGroup[];
}

export interface EducationItem {
  kind: string;
  title: string;
  institution: string;
  period: string;
  url?: string;
}

export interface EducationData {
  sectionTitle: string;
  navLabel: string;
  viewCertificateLabel: string;
  items: EducationItem[];
}

export interface WritingVideoItem {
  title: string;
  platform: WritingPlatform;
  description?: string;
  ctaLabel?: string;
  url: string;
}

export interface WritingVideosData {
  sectionTitle: string;
  titleWhenNoVideos?: string;
  navLabel: string;
  intro?: string;
  openLinkLabel: string;
  items: WritingVideoItem[];
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  icon?: string;
}

export interface ContactData {
  sectionTitle: string;
  navLabel: string;
  prompt: string;
  emailLabel: string;
  copyEmailLabel: string;
  copiedEmailLabel: string;
  sendEmailLabel: string;
  linksLabel: string;
}

export interface LinksData {
  email: string;
  emailIcon?: string;
  socials: SocialLinkItem[];
}

export interface UiCopy {
  heroSectionLabel: string;
  heroLinksLabel: string;
  viewProjectsLabel: string;
  getInTouchLabel: string;
  downloadResumeLabel: string;
  lightModeLabel: string;
  darkModeLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  skipToContentLabel: string;
}

export interface FooterData {
  ownerName: string;
  rightsText: string;
  builtWithText: string;
  backToTopLabel: string;
  linksAriaLabel: string;
}

export interface PortfolioConfig {
  profile: ProfileData;
  ui: UiCopy;
  systemTelemetry: SystemTelemetryData;
  about: AboutData;
  experience: ExperienceData;
  projects: ProjectsData;
  skills: SkillsData;
  education: EducationData;
  writingAndVideos: WritingVideosData;
  links: LinksData;
  contact: ContactData;
  footer: FooterData;
}

/**
 * Returns true only when a value is non-empty and NOT a [bracketed] placeholder.
 */
export function isFilled(value?: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/^\[.*\]$/.test(trimmed);
}

export const portfolioData: PortfolioConfig = {
  profile: {
    name: 'Jayesh Savle',
    logoPath: '/logo.svg',
    rolePrefix: 'I am a',
    roles: [
      'Software Developer',
      'DevOps Engineer',
      'Java Backend Developer',
    ],
    location: 'Pune, India',
    summary:
      'I build resilient Java and Spring Boot microservices-and engineer the automated pipelines that package, secure, and deploy them to the cloud.',
    // Replace with e.g. '/Jayesh_Savle_Resume.pdf' after placing your PDF in /public
    resumePath: '[path/to/resume.pdf]',
  },

  ui: {
    heroSectionLabel: 'Introduction',
    heroLinksLabel: 'Profile links',
    viewProjectsLabel: 'View Projects',
    getInTouchLabel: 'Get in touch',
    downloadResumeLabel: 'Download Resume',
    lightModeLabel: 'Light',
    darkModeLabel: 'Dark',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    skipToContentLabel: 'Skip to main content',
  },

  // Hero System & Pipeline Telemetry card
  // To add, remove, or edit a row, modify the `rows` array below.
  systemTelemetry: {
    headerLeft: 'SYSTEM TELEMETRY · PROD',
    statusBadge: 'ALL SYSTEMS HEALTHY',
    rows: [
      {
        id: 'cicd',
        label: 'CI/CD Build',
        stack: 'AWS CodeBuild',
        status: 'Passed (1m 42s)',
        tone: 'passed',
        progress: 100,
        hoverDetail: 'Multi-stage Docker builds, artifact packaging & image push to AWS ECR.',
      },
      {
        id: 'security',
        label: 'Security Scan',
        stack: 'Trivy · SonarQube',
        status: '0 Critical CVEs · Quality Gate A',
        tone: 'passed',
        progress: 100,
        hoverDetail: 'Automated container vulnerability scanning and static code quality gates.',
      },
      {
        id: 'orchestration',
        label: 'Orchestration',
        stack: 'AWS EKS · ECR',
        status: '4/4 Pods Running · K8s v1.31',
        tone: 'live',
        progress: 100,
        hoverDetail: 'Zero-downtime deployments via kubectl with health checks & RBAC.',
      },
      {
        id: 'data',
        label: 'Data & Cache',
        stack: 'Redis TTL · MySQL · S3',
        status: '99.4% Cache Hit · Primary/Replica Synced',
        tone: 'fast',
        progress: 99,
        hoverDetail: 'Read-write splitting with GTID replication, TTL OTP caching & S3 storage.',
      },
    ],
    footerLeft: 'Experience: 2.5+ Yrs',
    footerRight: 'Java · Spring Boot · AWS',
  },

  about: {
    sectionTitle: 'About',
    navLabel: 'About',
    paragraphs: [
      'I work on both sides of a service: building reliable microservices in Java and Spring Boot, and automating how they’re containerized, security-scanned, and shipped to the cloud.',
    ],
    facts: [
      { label: 'Role', value: 'Software Engineer · BNT SOFT' },
      { label: 'Location', value: 'Pune, India' },
      { label: 'Focus', value: 'Java Backend, Cloud & DevOps' },
      { label: 'Experience', value: '2.5+ Years' },
    ],
  },

  experience: {
    sectionTitle: 'Experience',
    navLabel: 'Experience',
    // To add a new company, append an object to `items`.
    // To add an engagement under an existing company, append to its `engagements` array.
    items: [
      {
        company: 'BNT SOFT',
        period: 'May 2024 – present',
        roleSummary:
          'Joined May 2024 as Java Consultant · Promoted to Software Engineer in Apr 2025',
        engagements: [
          {
            project: 'Cenovate',
            domain: 'Enterprise microservices platform',
            period: 'Jan 2025 – present',
            highlights: [
              'Developed and maintained the CSM and Dataclient Spring Boot microservices handling core business workflows and REST APIs',
              'Wrote production Dockerfiles and worked on CI/CD pipelines-initially with Jenkins and Trivy scans, later migrating builds to AWS CodeBuild to cut server and CI infrastructure costs',
              'Deployed containerized services from AWS ECR to EKS using kubectl',
              'Implemented Keycloak role-based access control (RBAC) across the Admin Portal',
            ],
            stack: [
              'Java',
              'Spring Boot',
              'Docker',
              'AWS CodeBuild',
              'Jenkins',
              'Trivy',
              'AWS ECR',
              'EKS',
              'kubectl',
              'Keycloak',
            ],
          },
          {
            project: 'ZorroFi',
            domain: 'Customer onboarding platform',
            period: 'May – Dec 2024',
            highlights: [
              'Built the Banker Service in Java and Spring Boot to power customer onboarding workflows',
              'Integrated AWS S3 blob storage to securely store user-uploaded images and documents during onboarding',
              'Configured Consul for service discovery and distributed configuration, using OpenFeign for inter-service communication',
              'Secured APIs with Spring Security and OAuth 2.0, and used Redis with TTL expiration to cache temporary OTPs and transient data—reducing primary database load',
            ],
            stack: [
              'Java',
              'Spring Boot',
              'AWS S3',
              'Consul',
              'Feign',
              'Spring Security',
              'OAuth 2.0',
              'Redis',
            ],
          },
        ],
      },
    ],
  },

  projects: {
    sectionTitle: 'Projects',
    navLabel: 'Projects',
    intro:
      'Hands-on backend architecture setups exploring distributed caching, database replication, and multi-node containerized topologies.',
    expandNotesLabel: 'Architecture notes',
    collapseNotesLabel: 'Hide notes',
    viewLinkLabel: 'Repository',
    // To add a new project:
    // {
    //   id: 'unique-slug',
    //   title: 'Project Name',
    //   summary: 'Short 1-2 sentence overview.',
    //   stack: ['Java', 'Spring Boot'],
    //   url: 'https://github.com/Jayesh2024/your-repo', // optional; omit or leave [in brackets] to hide
    //   architectureNotes: ['Point 1', 'Point 2'],        // optional; omit or leave [] to hide expand button
    // }
    items: [
      {
        id: 'hazelcast-caching-demo',
        title: 'Distributed Hazelcast Caching',
        summary:
          'Embedded to client-server mode with MapStore, two Spring Boot apps, multi-node Docker Compose',
        stack: ['Java', 'Spring Boot', 'Hazelcast', 'Docker Compose'],
        // Replace with your specific project repository URL when ready
        url: 'https://github.com/Jayesh2024',
        architectureNotes: [
          'Moved Hazelcast setup from embedded mode to client-server mode',
          'Added MapStore integration',
          'Connected two Spring Boot applications',
          'Ran multi-node topology with Docker Compose',
        ],
      },
      {
        id: 'mysql-read-write-splitting',
        title: 'MySQL read-write splitting',
        summary:
          'Primary/replica replication in Docker with GTID, with Spring Boot routing read-only transactions to the replica',
        stack: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'GTID'],
        // Replace with your specific project repository URL when ready
        url: 'https://github.com/Jayesh2024',
        architectureNotes: [
          'Configured primary/replica MySQL replication in Docker with GTID',
          'Configured Spring Boot to route read-only transactions to the replica',
          'Implemented dynamic data source routing in Spring Boot based on @Transactional(readOnly = true)',
          'Verified replication consistency and query routing across containerized primary and replica nodes',
        ],
      },
    ],
  },

  skills: {
    sectionTitle: 'Skills',
    navLabel: 'Skills',
    // To add a skill, use `{ name: 'Tool', icon: 'key' }`.
    // Omit `icon` (or use any unknown key) to show the neutral generic icon.
    // Any item whose name is wrapped in [brackets] is hidden automatically until replaced.
    items: [
      {
        group: 'Backend & Security',
        items: [
          { name: 'Java', icon: 'java' },
          { name: 'Spring Boot', icon: 'springboot' },
          { name: 'Microservices', icon: 'microservices' },
          { name: 'Spring Security', icon: 'springsecurity' },
          { name: 'OAuth 2.0', icon: 'oauth' },
          { name: 'Keycloak', icon: 'keycloak' },
          { name: 'Feign', icon: 'feign' },
          { name: 'Consul', icon: 'consul' },
        ],
      },
      {
        group: 'Cloud (AWS)',
        items: [
          { name: 'AWS', icon: 'aws' },
          { name: 'EKS', icon: 'eks' },
          { name: 'ECR', icon: 'ecr' },
          { name: 'CodePipeline', icon: 'codepipeline' },
          { name: 'CodeBuild', icon: 'codebuild' },
          { name: 'CodeDeploy', icon: 'codedeploy' },
          { name: 'CodeCommit', icon: 'codecommit' },
          { name: 'IAM', icon: 'iam' },
          { name: 'S3', icon: 's3' },
          { name: 'Secrets Manager', icon: 'secretsmanager' },
        ],
      },
      {
        group: 'Containers & Orchestration',
        items: [
          { name: 'Docker', icon: 'docker' },
          { name: 'Kubernetes', icon: 'kubernetes' },
          { name: 'kubectl', icon: 'kubectl' },
          { name: 'Nginx', icon: 'nginx' },
        ],
      },
      {
        group: 'CI/CD & Code Quality',
        items: [
          { name: 'Jenkins', icon: 'jenkins' },
          { name: 'GitHub Actions', icon: 'githubactions' },
          { name: 'CI/CD', icon: 'cicd' },
          { name: 'Trivy', icon: 'trivy' },
          { name: 'SonarQube', icon: 'sonarqube' },
          { name: 'JFrog Artifactory', icon: 'jfrog' },
          { name: 'Bash/Shell scripting', icon: 'bash' },
          { name: 'Jinja', icon: 'jinja' },
        ],
      },
      {
        group: 'Databases & Caching',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'Redis', icon: 'redis' },
          { name: 'Hazelcast', icon: 'hazelcast' },
        ],
      },
      {
        group: 'Build & Version Control',
        items: [
          { name: 'Maven', icon: 'maven' },
          { name: 'Gradle', icon: 'gradle' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'Bitbucket', icon: 'bitbucket' },
          { name: 'Sourcetree', icon: 'sourcetree' },
        ],
      },
      {
        group: 'Observability',
        items: [
          { name: 'Prometheus', icon: 'prometheus' },
          { name: 'Grafana', icon: 'grafana' },
          { name: 'Elasticsearch', icon: 'elasticsearch' },
        ],
      },
      {
        group: 'IDEs & Collaboration',
        items: [
          { name: 'IntelliJ IDEA', icon: 'intellij' },
          { name: 'VS Code', icon: 'vscode' },
          { name: 'Eclipse', icon: 'eclipse' },
          { name: 'STS', icon: 'sts' },
          { name: 'DBeaver', icon: 'dbeaver' },
          { name: 'Jira', icon: 'jira' },
        ],
      },
    ],
  },

  education: {
    sectionTitle: 'Education & Certification',
    navLabel: 'Education',
    viewCertificateLabel: 'View certificate',
    // To add a degree or certification, append an object to `items` (with optional `url`).
    items: [
      {
        kind: 'Education',
        title: 'B.Tech in Computer Science',
        institution: 'R. C. Patel Institute of Technology',
        period: '2019–2023',
      },
      {
        kind: 'Certification',
        title: 'AWS Certified Cloud Practitioner',
        institution: 'AWS',
        period: 'Apr 2026',
        // Replace with your Credly / AWS certificate verification URL
        url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
      },
    ],
  },

  writingAndVideos: {
    sectionTitle: 'Writing & Videos',
    titleWhenNoVideos: 'Writing',
    navLabel: 'Writing',
    intro:
      'Beyond building backend systems, I write about software engineering, artificial intelligence, developer workflows, and practical lessons learned from shipping real-world products.',
    openLinkLabel: 'Open',
    // To add an article or video card:
    // {
    //   title: 'Your article or video title',
    //   platform: 'Newsletter • Substack',
    //   description: 'Short summary.',
    //   ctaLabel: 'Read & Subscribe on Substack',
    //   url: 'https://...',
    // }
    items: [
      {
        title: 'Substack - @jayeshsavle',
        platform: 'Newsletter • Substack',
        description:
          'Articles, deep-dives, and thoughts on AI, software engineering, system design, developer tools, and building in tech.',
        ctaLabel: 'Read & Subscribe on Substack',
        url: 'https://substack.com/@jayeshsavle',
      },
      {
        title: 'YouTube - @TheCopperRabbit',
        platform: 'YouTube',
        url: '',
      },
    ],
  },

  links: {
    email: 'learnnewskill@gmail.com',
    emailIcon: 'email',
    // To add a link, append `{ id: 'slug', label: 'Display Name', url: 'https://...', icon: 'key' }`.
    // Entries with empty or [bracketed] label/url are hidden automatically.
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/Jayesh2024',
        icon: 'github',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://in.linkedin.com/in/jayesh-savle-99437b1b3',
        icon: 'linkedin',
      },
      {
        id: 'substack',
        label: 'Substack',
        url: 'https://substack.com/@jayeshsavle',
        icon: 'substack',
      },
      {
        id: 'youtube',
        label: 'YouTube',
        url: '',
        icon: 'youtube',
      },
      {
        id: 'other',
        label: '[label]',
        url: '[URL]',
      },
    ],
  },

  contact: {
    sectionTitle: "Let's work together",
    navLabel: 'Contact',
    prompt:
      'Have a project, role, or collaboration in mind? I’m always open to discussing software engineering, backend systems, DevOps, AI, or building impactful products together.',
    emailLabel: 'Email',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied',
    sendEmailLabel: 'Send email',
    linksLabel: 'Profiles',
  },

  footer: {
    ownerName: 'Jayesh Savle',
    rightsText: 'All rights reserved.',
    builtWithText: '',
    backToTopLabel: 'Back to top',
    linksAriaLabel: 'Footer profile links',
  },
};
