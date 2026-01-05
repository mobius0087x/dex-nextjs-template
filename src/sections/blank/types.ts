// ----------------------------------------------------------------------

export interface ColorItemData {
  id: string;
  label: string;
  subtitle: string;
  value: string;
}

export interface ThemeConfigData {
  primaryColors?: ColorItemData[];
  statusColors?: ColorItemData[];
  baseColors?: ColorItemData[];
  tradingColors?: ColorItemData[];
  fillColors?: ColorItemData[];
  fonts?: Record<string, unknown>;
  radius?: Record<string, unknown>;
  spacing?: Record<string, unknown>;
  tradingView?: Record<string, unknown>;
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
};

