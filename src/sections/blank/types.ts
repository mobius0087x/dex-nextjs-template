// ----------------------------------------------------------------------

export interface ThemeConfigData {
  primary?: string;
  primaryForeground?: string;
  bullish?: string;
  bearish?: string;
}

export type FormData = {
  projectName: string;
  typeSelection?: string;
  componentsSelection?: string;
  branding?: string;
  dexDisplayName?: string;
  primaryLogo?: File | string | null;
  slogan?: string;
  networks?: string[];
  repositoryName?: string;
  themeConfig?: ThemeConfigData;
  [key: string]: unknown;
};

// ----------------------------------------------------------------------

export type StepComponentProps = {
  formData?: FormData;
  onFormDataChange?: (data: Partial<FormData>) => void;
  onValidationChange?: (isValid: boolean) => void;
  onBack?: () => void;
};

