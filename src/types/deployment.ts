// ----------------------------------------------------------------------
// Types for deployment API responses
// Based on backend DTOs: DeploymentProgressDto, ProjectDto, ProjectTemplateDto
// ----------------------------------------------------------------------

/**
 * Response from GET /deployments/status
 * Indicates which OAuth providers are connected in the current session.
 */
export type DeploymentStatusDto = {
  github: {
    connected: boolean;
    username?: string;
    avatarUrl?: string;
  };
  gitlab: {
    connected: boolean;
    username?: string;
    avatarUrl?: string;
  };
  vercel: {
    connected: boolean;
    username?: string;
    teamId?: string;
  };
};

// ----------------------------------------------------------------------

export type ProjectDto = {
  id: string;
  name: string;
  type: string;
  avatar?: string | null;
  templateId: string;
  userId: string;
  configs?: object | null;
  createdAt: string;
  updatedAt?: string | null;
};

export type ProjectTemplateDto = {
  id: string;
  name: string;
  type: string;
  avatar?: string | null;
  description?: string | null;
  repoUrl?: string | null;
  repoOwner?: string | null;
  repoName?: string | null;
  version: string;
  configs?: object | null;
  createdAt: string;
  updatedAt?: string | null;
};

// ----------------------------------------------------------------------

/**
 * Request body for POST /deployments
 * Matches backend `DeployDto`.
 */
export type DeployDto = {
  projectTemplateId: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  logoFileName?: string | null;
  chainStream: {
    clientId: string;
    clientSecret: string;
  };
  privy: {
    appId: string;
    appSecret: string;
  };
  theme: {
    primary: string;
    primaryForeground: string;
    bullish: string;
    bearish: string;
  };
};

// ----------------------------------------------------------------------

/**
 * Frontend-facing DTO for deployment status polling.
 * Matches backend `DeploymentProgressDto`.
 */
export type DeploymentProgressDto = {
  id: string;
  projectId: string;
  status: string;
  platform: string;
  url?: string | null;
  currentStep?: number;
  totalSteps?: number;
  stepName?: string;
  error?: string;
  vercelProjectId?: string;
  vercelProjectName?: string;
  vercelProjectUrl?: string;
  githubOwner?: string;
  githubRepo?: string;
  githubRepoUrl?: string;
  vercelDeploymentId?: string;
  vercelDeploymentUrl?: string;
  project?: ProjectDto;
  projectTemplate?: ProjectTemplateDto;
  createdAt?: string;
  updatedAt?: string | null;
};
