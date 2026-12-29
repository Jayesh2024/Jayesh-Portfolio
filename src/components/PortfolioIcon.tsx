import type { IconType } from 'react-icons';
import { FaYoutube } from 'react-icons/fa6';
import {
  LuArrowLeftRight,
  LuBoxes,
  LuCode,
  LuContainer,
  LuGitCommitHorizontal,
  LuGlobe,
  LuHammer,
  LuHardDrive,
  LuKeyRound,
  LuLockKeyhole,
  LuPackage,
  LuRocket,
  LuShieldCheck,
  LuWorkflow,
  LuZap,
} from 'react-icons/lu';
import { MdEmail } from 'react-icons/md';
import {
  SiJfrog,
  SiJinja,
  SiKeycloak,
  SiNginx,
  SiSpringsecurity,
  SiSubstack,
  SiTrivy,
} from 'react-icons/si';

import awsSvg from 'devicon/icons/amazonwebservices/amazonwebservices-plain.svg';
import bashSvg from 'devicon/icons/bash/bash-original.svg';
import bitbucketSvg from 'devicon/icons/bitbucket/bitbucket-original.svg';
import consulSvg from 'devicon/icons/consul/consul-original.svg';
import dbeaverSvg from 'devicon/icons/dbeaver/dbeaver-original.svg';
import dockerSvg from 'devicon/icons/docker/docker-original.svg';
import eclipseSvg from 'devicon/icons/eclipse/eclipse-original.svg';
import elasticsearchSvg from 'devicon/icons/elasticsearch/elasticsearch-original.svg';
import gitSvg from 'devicon/icons/git/git-original.svg';
import githubSvg from 'devicon/icons/github/github-original.svg';
import githubActionsSvg from 'devicon/icons/githubactions/githubactions-original.svg';
import gradleSvg from 'devicon/icons/gradle/gradle-original.svg';
import grafanaSvg from 'devicon/icons/grafana/grafana-original.svg';
import helmSvg from 'devicon/icons/helm/helm-original.svg';
import intellijSvg from 'devicon/icons/intellij/intellij-original.svg';
import javaSvg from 'devicon/icons/java/java-original.svg';
import jenkinsSvg from 'devicon/icons/jenkins/jenkins-original.svg';
import jiraSvg from 'devicon/icons/jira/jira-original.svg';
import kubernetesSvg from 'devicon/icons/kubernetes/kubernetes-original.svg';
import linkedinSvg from 'devicon/icons/linkedin/linkedin-original.svg';
import linuxSvg from 'devicon/icons/linux/linux-original.svg';
import mavenSvg from 'devicon/icons/maven/maven-original.svg';
import mysqlSvg from 'devicon/icons/mysql/mysql-original.svg';
import postgresqlSvg from 'devicon/icons/postgresql/postgresql-original.svg';
import prometheusSvg from 'devicon/icons/prometheus/prometheus-original.svg';
import redisSvg from 'devicon/icons/redis/redis-original.svg';
import sonarqubeSvg from 'devicon/icons/sonarqube/sonarqube-original.svg';
import sourcetreeSvg from 'devicon/icons/sourcetree/sourcetree-original.svg';
import springSvg from 'devicon/icons/spring/spring-original.svg';
import vscodeSvg from 'devicon/icons/vscode/vscode-original.svg';

interface DeviconAsset {
  src: string;
  toneClass?: string;
}

const DEVICON_ASSETS: Record<string, DeviconAsset> = {
  // Links
  github: { src: githubSvg, toneClass: 'dark:invert' },
  linkedin: { src: linkedinSvg },

  // Skills & IDEs
  java: { src: javaSvg },
  springboot: { src: springSvg },
  'spring-boot': { src: springSvg },
  consul: { src: consulSvg },
  docker: { src: dockerSvg },
  jenkins: { src: jenkinsSvg },
  bash: { src: bashSvg, toneClass: 'dark:invert dark:hue-rotate-180' },
  gnubash: { src: bashSvg, toneClass: 'dark:invert dark:hue-rotate-180' },
  shell: { src: bashSvg, toneClass: 'dark:invert dark:hue-rotate-180' },
  aws: { src: awsSvg },
  'aws-ecr': { src: awsSvg },
  'aws-eks': { src: awsSvg },
  mysql: { src: mysqlSvg, toneClass: 'dark:brightness-150' },
  postgresql: { src: postgresqlSvg, toneClass: 'dark:brightness-125' },
  postgres: { src: postgresqlSvg, toneClass: 'dark:brightness-125' },
  redis: { src: redisSvg },
  gradle: { src: gradleSvg, toneClass: 'dark:invert dark:hue-rotate-180' },
  maven: { src: mavenSvg },
  apachemaven: { src: mavenSvg },
  vscode: { src: vscodeSvg },
  'vs-code': { src: vscodeSvg },
  intellij: { src: intellijSvg },
  intellijidea: { src: intellijSvg },
  eclipse: { src: eclipseSvg },
  eclipseide: { src: eclipseSvg },
  sts: { src: springSvg },
  dbeaver: { src: dbeaverSvg },

  // Additional DevOps / Version Control / Monitoring / Tools icons
  githubactions: { src: githubActionsSvg },
  'github-actions': { src: githubActionsSvg },
  git: { src: gitSvg },
  bitbucket: { src: bitbucketSvg },
  sourcetree: { src: sourcetreeSvg, toneClass: 'dark:brightness-[1.8]' },
  elasticsearch: { src: elasticsearchSvg, toneClass: 'dark:brightness-125' },
  jira: { src: jiraSvg },
  sonarqube: { src: sonarqubeSvg },
  prometheus: { src: prometheusSvg },
  grafana: { src: grafanaSvg },
  kubernetes: { src: kubernetesSvg },
  kubectl: { src: kubernetesSvg },
  helm: { src: helmSvg, toneClass: 'dark:invert dark:hue-rotate-180' },
  linux: { src: linuxSvg },
};

interface BrandReactIcon {
  Component: IconType;
  colorClass: string;
}

const BRAND_REACT_ICONS: Record<string, BrandReactIcon> = {
  // Links not present in devicon
  email: {
    Component: MdEmail,
    colorClass: 'text-[#0F766E] dark:text-[#22D3EE]',
  },
  mail: {
    Component: MdEmail,
    colorClass: 'text-[#0F766E] dark:text-[#22D3EE]',
  },
  substack: {
    Component: SiSubstack,
    colorClass: 'text-[#FF6719]',
  },
  youtube: {
    Component: FaYoutube,
    colorClass: 'text-[#FF0000] dark:text-[#FF3333]',
  },

  // Skills not present in devicon, rendered in official brand colors
  springsecurity: {
    Component: SiSpringsecurity,
    colorClass: 'text-[#6DB33F]',
  },
  'spring-security': {
    Component: SiSpringsecurity,
    colorClass: 'text-[#6DB33F]',
  },
  trivy: {
    Component: SiTrivy,
    colorClass: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  jfrog: {
    Component: SiJfrog,
    colorClass: 'text-[#40BE46]',
  },
  'jfrog-artifactory': {
    Component: SiJfrog,
    colorClass: 'text-[#40BE46]',
  },
  jinja: {
    Component: SiJinja,
    colorClass: 'text-[#B41717] dark:text-[#F87171]',
  },
  nginx: {
    Component: SiNginx,
    colorClass: 'text-[#009639] dark:text-[#22C55E]',
  },
  keycloak: {
    Component: SiKeycloak,
    colorClass: 'text-[#008AAA] dark:text-[#00B8E3]',
  },
};

const CONCEPT_OUTLINE_ICONS: Record<string, IconType> = {
  oauth: LuKeyRound,
  'oauth-2': LuKeyRound,
  oauth2: LuKeyRound,
  microservices: LuBoxes,
  feign: LuArrowLeftRight,
  cicd: LuWorkflow,
  'ci-cd': LuWorkflow,
  hazelcast: LuZap,
  eks: LuContainer,
  ecr: LuPackage,
  codepipeline: LuWorkflow,
  codebuild: LuHammer,
  codedeploy: LuRocket,
  codecommit: LuGitCommitHorizontal,
  iam: LuShieldCheck,
  s3: LuHardDrive,
  secretsmanager: LuLockKeyhole,
  'secrets-manager': LuLockKeyhole,
};

/**
 * Returns true only when `iconKey` maps to an official Devicon or brand React Icon
 * (used to filter the sliding skill logo strip).
 */
export function hasOfficialLogo(iconKey?: string): boolean {
  const normalized = iconKey?.trim().toLowerCase() ?? '';
  if (!normalized) return false;
  return Boolean(DEVICON_ASSETS[normalized] || BRAND_REACT_ICONS[normalized]);
}

interface PortfolioIconProps {
  iconKey?: string;
  variant?: 'skill' | 'link';
  className?: string;
}

export function PortfolioIcon({
  iconKey,
  variant = 'skill',
  className = 'h-4 w-4 shrink-0',
}: PortfolioIconProps) {
  const normalized = iconKey?.trim().toLowerCase() ?? '';

  const devicon = normalized ? DEVICON_ASSETS[normalized] : undefined;
  if (devicon) {
    return (
      <img
        src={devicon.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${className} object-contain ${devicon.toneClass ?? ''}`.trim()}
      />
    );
  }

  const brandIcon = normalized ? BRAND_REACT_ICONS[normalized] : undefined;
  if (brandIcon) {
    const BrandComponent = brandIcon.Component;
    return (
      <BrandComponent
        className={`${className} ${brandIcon.colorClass}`.trim()}
        aria-hidden="true"
      />
    );
  }

  const conceptIcon = normalized ? CONCEPT_OUTLINE_ICONS[normalized] : undefined;
  if (conceptIcon) {
    const ConceptComponent = conceptIcon;
    return (
      <ConceptComponent
        className={`${className} text-[#0F766E] dark:text-[#22D3EE]`.trim()}
        aria-hidden="true"
      />
    );
  }

  const FallbackIcon = variant === 'link' ? LuGlobe : LuCode;
  return (
    <FallbackIcon
      className={`${className} text-slate-500 dark:text-slate-400`.trim()}
      aria-hidden="true"
    />
  );
}
