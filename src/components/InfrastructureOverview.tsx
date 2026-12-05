import React from 'react';
import { Cloud, Code, Rocket, Boxes } from 'lucide-react';

export const InfrastructureOverview: React.FC = () => {
  const cards = [
    {
      title: 'AWS Cloud Platform',
      icon: Cloud,
      status: 'SANDBOX VERIFIED',
      statusType: 'static',
      statusColor: 'text-tertiary bg-tertiary/10 border-tertiary/30',
      metric: 'Multi-AZ',
      description: 'VPC, ALB, EC2 Auto Scaling, RDS, CloudFront, WAF, Route 53'
    },
    {
      title: 'IaC Terraform',
      icon: Code,
      status: 'IN CI',
      statusType: 'static',
      statusColor: 'text-secondary bg-secondary/10 border-secondary/30',
      metric: 'Terraform',
      description: 'fmt, validate and tfsec on every PR; S3 state with native locking'
    },
    {
      title: 'Automated CI/CD',
      icon: Rocket,
      status: 'LIVE',
      statusType: 'static',
      statusColor: 'text-tertiary bg-tertiary/10 border-tertiary/30',
      metric: 'OIDC',
      description: 'GitHub Actions deploys this site to AWS with no stored keys'
    },
    {
      title: 'Docker & K8s',
      icon: Boxes,
      status: 'NOT DEPLOYED',
      statusType: 'static',
      statusColor: 'text-primary bg-primary/10 border-primary/30',
      metric: 'EKS + Helm',
      description: 'Hardened containers, digest-pinned Helm chart, Argo CD definitions'
    },
  ];

  return (
    <section
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      aria-label="Infrastructure Telemetry Overview"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(card => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-lg bg-surface-container-low border border-cardBorder p-5 hover:bg-surface-container hover:border-outline-variant transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-outline" />
                    <span className="font-mono text-xs text-on-surface-variant">
                      {card.title}
                    </span>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-[10px] font-medium border ${card.statusColor}`}
                  >
                    {card.statusType === 'pulse' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>
                    )}
                    <span>{card.status}</span>
                  </span>
                </div>
                <div className="text-xl sm:text-2xl text-on-surface font-semibold font-sans mb-1.5">
                  {card.metric}
                </div>
              </div>

              <div className="text-xs text-on-surface-variant leading-relaxed">
                {card.description}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
