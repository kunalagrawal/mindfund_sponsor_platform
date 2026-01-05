
export enum SponsorStatus {
  PENDING_IDENTITY = 'PENDING_IDENTITY',
  PENDING_CATEGORY = 'PENDING_CATEGORY',
  PENDING_CONTRACT = 'PENDING_CONTRACT',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED'
}

export enum AssetStatus {
  DRAFT = 'DRAFT',
  PENDING_REVIEW = 'PENDING_REVIEW',
  APPROVED = 'APPROVED',
  LIVE = 'LIVE',
  REJECTED = 'REJECTED'
}

export interface Sponsor {
  id: string;
  legalName: string;
  taxId: string;
  industry: string;
  status: SponsorStatus;
  contractSigned: boolean;
}

export interface UserRole {
  id: string;
  name: string;
  canInitiateCampaign: boolean;
  canApproveSpend: boolean;
  canAccessData: boolean;
  verificationStatus: 'VERIFIED' | 'UNVERIFIED';
}

export interface ContentAsset {
  id: string;
  title: string;
  type: 'IMAGE' | 'COPY' | 'VIDEO';
  status: AssetStatus;
  version: number;
  placementZone: string;
  prohibitedFlag?: string;
}

export interface DataLease {
  id: string;
  field: string;
  purpose: string;
  expiresAt: string;
  status: 'ACTIVE' | 'EXPIRED';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}
