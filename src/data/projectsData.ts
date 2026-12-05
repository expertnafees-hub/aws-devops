import { ProjectCaseStudy } from '../types';

// Every claim below is checked against the linked repository.
// Status lines say plainly what has been deployed and what has not.
export const projectsData: ProjectCaseStudy[] = [
  {
    id: 'three-tier-architecture',
    projectNumber: 'PROJECT_01',
    tag: 'SANDBOX DEPLOY VERIFIED',
    tagColor: 'tertiary',
    title: 'AWS Three-Tier Reference Infrastructure',
    summary: 'Multi-AZ Terraform foundation: public ALB, private auto-scaled EC2 with no SSH, isolated RDS MySQL with an RDS-managed password, and CloudWatch alarms to SNS. Deployed and verified in a sandbox AWS account on 2026-10-15.',
    fullDescription: 'A reference build for moving a small team off a single public EC2 instance. Traffic enters through an internet-facing ALB in two public subnets. The app tier runs Amazon Linux 2023 instances in an Auto Scaling Group in private subnets, with IMDSv2 required, encrypted gp3 volumes, ELB health-check replacement and rolling instance refresh. Operators connect through SSM Session Manager; there is no key pair and no port 22 rule. RDS MySQL sits in isolated subnets with no internet route, and its master password is generated and stored by RDS in Secrets Manager, so it never appears in Terraform code or state. RDS is Single-AZ by default with a Multi-AZ toggle. The app is a static Nginx page that does not query the database: the repository is about the infrastructure.',
    metadata: [
      { icon: 'shield', label: 'No SSH (SSM only)', highlightColor: 'primary' },
      { icon: 'lock', label: 'Optional TLS 1.3 policy', highlightColor: 'secondary' },
      { icon: 'activity', label: '4 CloudWatch alarms', highlightColor: 'tertiary' },
      { icon: 'fact_check', label: 'tfsec on every PR', highlightColor: 'primary' },
    ],
    architectureOverview: [
      'Network: VPC 10.0.0.0/16 with public, app and data subnets in two AZs, and one NAT Gateway per AZ.',
      'Compute: private ASG (min 2, max 4) with IMDSv2, encrypted gp3 root volumes, ELB health checks and instance refresh at 50% minimum healthy.',
      'Access: SSM Session Manager instead of SSH; no key pair and no port 22 anywhere.',
      'Data: RDS MySQL 8.0 in isolated subnets, encrypted storage, 7-day backups, RDS-managed master password in Secrets Manager.',
      'Alerting: CloudWatch alarms on target 5xx, p95 latency over 1s, unhealthy hosts and ASG CPU over 80%, sent to SNS.',
      'Optional: Route 53 alias and ACM certificate with an HTTPS listener (ELBSecurityPolicy-TLS13-1-2-2021-06) and HTTP 301 redirect.'
    ],
    techStack: ['Terraform', 'AWS VPC', 'ALB', 'EC2 Auto Scaling', 'AWS SSM', 'RDS MySQL', 'Secrets Manager', 'CloudWatch', 'Amazon SNS', 'Route 53', 'ACM'],
    iacSnippet: {
      filename: 'database.tf',
      language: 'hcl',
      code: `resource "aws_db_instance" "rds" {
  engine            = "mysql"
  engine_version    = "8.0"
  instance_class    = "db.t3.micro"

  # RDS generates and stores the password in Secrets Manager.
  # Terraform never receives it.
  manage_master_user_password = true

  publicly_accessible     = false
  storage_encrypted       = true
  backup_retention_period = 7
  multi_az                = var.db_multi_az
}`
    },
    metrics: [
      { label: 'Inbound SSH', value: 'None' },
      { label: 'Availability Zones', value: '2' },
      { label: 'Alarms', value: '4 to SNS' },
      { label: 'Sandbox deploy', value: '2026-10-15' }
    ],
    githubUrl: 'https://github.com/expertnafees-hub/aws-three-tier-architecture'
  },
  {
    id: 'cloudfront-oidc-platform',
    projectNumber: 'PROJECT_02',
    tag: 'LIVE',
    tagColor: 'secondary',
    title: 'This Site: CloudFront, WAF and Keyless Deploys',
    summary: 'The page you are reading. Private S3 origin behind CloudFront with Origin Access Control and AWS WAF, deployed on every push to main by GitHub Actions through OIDC, with no AWS keys stored in GitHub.',
    fullDescription: 'Static assets live in a private, encrypted S3 bucket that only CloudFront can read through Origin Access Control. AWS WAF sits in front with a rate-limit rule and the AWS managed common rule set. On every push to main, GitHub Actions type-checks and builds the site, runs a Terraform policy gate and a Trivy scan that fails on high or critical findings, then assumes an IAM role through GitHub OIDC. That role can only sync one bucket and invalidate one distribution, and its trust policy only accepts tokens from the main branch of this repository. Hashed assets are cached for a year; HTML is revalidated on every request, so only three paths need invalidating per deploy.',
    metadata: [
      { icon: 'vpn_key', label: 'OIDC, no stored keys', highlightColor: 'secondary' },
      { icon: 'shield', label: 'AWS WAF', highlightColor: 'primary' },
      { icon: 'lock', label: 'Private S3 + OAC', highlightColor: 'tertiary' },
      { icon: 'rocket', label: 'Deploy on push', highlightColor: 'secondary' },
    ],
    architectureOverview: [
      'Origin: private S3 bucket, public access fully blocked, readable only by CloudFront through Origin Access Control.',
      'Edge: CloudFront with AWS WAF (rate limiting and the AWS common rule set).',
      'CI: type-check, build, Terraform policy gate, and a Trivy scan that blocks on high or critical findings.',
      'Deploy: GitHub OIDC role scoped to repo:expertnafees-hub/aws-devops:ref:refs/heads/main, allowed only to sync one bucket and invalidate one distribution.',
      'Caching: hashed assets cached for one year; index.html, robots.txt and sitemap.xml revalidated and invalidated on each deploy.'
    ],
    techStack: ['React', 'TypeScript', 'Amazon S3', 'CloudFront', 'AWS WAF', 'GitHub Actions', 'AWS OIDC', 'CloudFormation', 'Trivy'],
    iacSnippet: {
      filename: '.github/workflows/deploy.yml',
      language: 'yaml',
      code: `permissions:
  id-token: write
  contents: read

- name: Configure AWS credentials (OIDC)
  uses: aws-actions/configure-aws-credentials@v4
  with:
    role-to-assume: \${{ secrets.AWS_OIDC_ROLE_ARN }}
    aws-region: us-east-1
    audience: sts.amazonaws.com`
    },
    metrics: [
      { label: 'AWS keys in CI', value: '0' },
      { label: 'Role scope', value: '1 bucket, 1 CDN' },
      { label: 'Asset cache', value: '1 year' },
      { label: 'Invalidated paths', value: '3' }
    ],
    githubUrl: 'https://github.com/expertnafees-hub/aws-devops'
  },
  {
    id: 'eks-terraform-platform',
    projectNumber: 'PROJECT_03',
    tag: 'VALIDATED IN CI, NOT DEPLOYED',
    tagColor: 'primary',
    title: 'Modular EKS Platform with Terraform',
    summary: 'Five Terraform modules for a private EKS cluster with IRSA, Traefik behind an NLB, and cert-manager TLS via Route 53 DNS-01. Separate state per environment and layer. Code is validated in CI; it has not been applied to an AWS account.',
    fullDescription: 'Local modules own the VPC, IAM, security groups, the EKS cluster and the Kubernetes add-ons. Worker nodes run in private subnets and the EKS API endpoint is private only, so operators need a connected network. The cluster foundation and the add-ons are separate Terraform roots with their own state, repeated for dev, staging and production. State lives in S3 with encryption and S3-native locking. CI checks formatting and validates every root. No plan or apply against AWS has been run yet, so no uptime, scaling or recovery results are claimed.',
    metadata: [
      { icon: 'hub', label: 'Private EKS API', highlightColor: 'primary' },
      { icon: 'vpn_key', label: 'IRSA', highlightColor: 'secondary' },
      { icon: 'call_split', label: 'Traefik + NLB', highlightColor: 'tertiary' },
      { icon: 'lock', label: 'S3 native locking', highlightColor: 'primary' },
    ],
    architectureOverview: [
      'Modules: vpc, iam, security, eks and addons, consumed by per-environment roots.',
      'Cluster: private worker nodes and a private-only API endpoint.',
      'Identity: IAM Roles for Service Accounts for the VPC CNI and add-ons.',
      'Ingress: internet-facing NLB in front of Traefik, which terminates TLS.',
      'Certificates: cert-manager with Route 53 DNS-01 validation.',
      'State: separate foundation and add-on state for dev, staging and production, in S3 with use_lockfile.'
    ],
    techStack: ['Terraform', 'Amazon EKS', 'Kubernetes', 'Helm', 'IRSA', 'Traefik', 'cert-manager', 'Route 53'],
    iacSnippet: {
      filename: 'environments/production/foundation/backend.hcl.example',
      language: 'hcl',
      code: `bucket       = "<state-bucket>"
key          = "eks/production/foundation/terraform.tfstate"
region       = "ap-south-1"
encrypt      = true
use_lockfile = true`
    },
    metrics: [
      { label: 'Environments', value: '3' },
      { label: 'Terraform modules', value: '5' },
      { label: 'EKS API', value: 'Private only' },
      { label: 'Status', value: 'Not deployed' }
    ],
    githubUrl: 'https://github.com/expertnafees-hub/aws-eks-terraform-platform'
  },
  {
    id: 'gitops-delivery',
    projectNumber: 'PROJECT_04',
    tag: 'NOT YET SYNCED TO A CLUSTER',
    tagColor: 'tertiary',
    title: 'GitOps Delivery: Build Once, Promote by Digest',
    summary: 'A tested Python service with a hardened container and a Trivy gate, plus a Helm chart that refuses anything but a sha256 image digest. Releases are promoted between environments through reviewed pull requests for Argo CD to sync.',
    fullDescription: 'Two repositories with separate jobs. gitops-core-api holds the service, its tests, the Dockerfile and the release workflow, which tests, builds, scans and publishes one image to ECR, then opens a promotion pull request. gitops-platform-config holds the Helm chart, per-environment values and Argo CD definitions. The chart fails to render unless the image is a full sha256 digest, so what is in Git is exactly what runs. Pods run as a non-root user with a read-only root filesystem and all capabilities dropped. The Argo CD project only accepts this repository and a fixed list of namespaces and resource kinds. The pipeline has not yet been run against ECR, EKS or Argo CD.',
    metadata: [
      { icon: 'inventory_2', label: 'Digest-only images', highlightColor: 'primary' },
      { icon: 'fact_check', label: 'Trivy gate', highlightColor: 'secondary' },
      { icon: 'shield', label: 'Non-root, read-only FS', highlightColor: 'tertiary' },
      { icon: 'play_arrow', label: 'Promotion by PR', highlightColor: 'primary' },
    ],
    architectureOverview: [
      'Build once: test, build, scan and publish a single image, then resolve its digest.',
      'Promote by PR: the digest moves through dev, staging and production via reviewed changes to environment values.',
      'Guardrail: the Helm chart rejects tags such as latest and renders only sha256 digests.',
      'Runtime: UID 10001, read-only root filesystem, capabilities dropped, no service account token, RuntimeDefault seccomp.',
      'Rollout: maxUnavailable 0, startup, readiness and liveness probes, and a PodDisruptionBudget.'
    ],
    techStack: ['Python', 'Docker', 'GitHub Actions', 'Trivy', 'Amazon ECR', 'Helm', 'Argo CD', 'Kubernetes'],
    iacSnippet: {
      filename: 'charts/core-api/templates/deployment.yaml',
      language: 'yaml',
      code: `{{- $digest := required "image.digest is required" .Values.image.digest -}}
{{- if not (regexMatch "^sha256:[a-f0-9]{64}$" $digest) -}}
{{- fail "image.digest must be an immutable sha256 digest" -}}
{{- end }}`
    },
    metrics: [
      { label: 'Image reference', value: 'sha256 only' },
      { label: 'Pod user', value: 'Non-root' },
      { label: 'Root filesystem', value: 'Read-only' },
      { label: 'Status', value: 'Not synced yet' }
    ],
    githubUrl: 'https://github.com/expertnafees-hub/gitops-platform-config'
  }
];
