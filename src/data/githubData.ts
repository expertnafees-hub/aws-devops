import { GitRepository } from '../types';

export const githubRepositories: GitRepository[] = [
  {
    name: 'aws-three-tier-architecture',
    description: 'Multi-AZ Terraform foundation: private auto-scaled EC2 with no SSH, isolated RDS with an RDS-managed password, CloudWatch alarms. Sandbox deploy verified.',
    stars: 0,
    language: 'HCL',
    languageColor: '#ff9900',
    branch: 'main',
    updatedAt: 'Dec 2026',
    githubUrl: 'https://github.com/expertnafees-hub/aws-three-tier-architecture'
  },
  {
    name: 'aws-devops',
    description: 'This site: private S3 behind CloudFront with OAC and WAF, deployed by GitHub Actions through OIDC with no stored AWS keys.',
    stars: 0,
    language: 'TypeScript',
    languageColor: '#22d3ee',
    branch: 'main',
    updatedAt: 'Dec 2026',
    githubUrl: 'https://github.com/expertnafees-hub/aws-devops'
  },
  {
    name: 'aws-eks-terraform-platform',
    description: 'Five Terraform modules for a private EKS cluster with IRSA, Traefik and cert-manager. Validated in CI, not yet deployed.',
    stars: 0,
    language: 'HCL',
    languageColor: '#3fb950',
    branch: 'main',
    updatedAt: 'Sep 2026',
    githubUrl: 'https://github.com/expertnafees-hub/aws-eks-terraform-platform'
  },
  {
    name: 'gitops-platform-config',
    description: 'Digest-only Helm chart and Argo CD definitions for promoting one image through dev, staging and production by pull request.',
    stars: 0,
    language: 'Helm / Shell',
    languageColor: '#ffc082',
    branch: 'main',
    updatedAt: 'Dec 2026',
    githubUrl: 'https://github.com/expertnafees-hub/gitops-platform-config'
  }
];

// Generate 52 weeks x 7 days deterministic activity matrix (364 days)
export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // 0 = lowest, 4 = highest
}

export function generateContributionMatrix(): HeatmapDay[] {
  const days: HeatmapDay[] = [];
  const today = new Date();
  
  // Seeded deterministic pseudo-random sequence for consistent rendering
  let seed = 42;
  const pseudoRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const totalDays = 52 * 7;
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayOfWeek = d.getDay();
    
    // Higher probability on weekdays
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const r = pseudoRandom();
    
    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    
    if (isWeekend) {
      if (r > 0.6) {
        count = Math.floor(r * 4) + 1;
        level = (count <= 2 ? 1 : 2) as 1 | 2;
      }
    } else {
      if (r > 0.25) {
        count = Math.floor(r * 9) + 1;
        if (count <= 2) level = 1;
        else if (count <= 4) level = 2;
        else if (count <= 7) level = 3;
        else level = 4;
      }
    }

    days.push({
      date: d.toISOString().split('T')[0],
      count,
      level
    });
  }

  return days;
}

export const publicRepositories = githubRepositories;
export const generateHeatmapData = generateContributionMatrix;
