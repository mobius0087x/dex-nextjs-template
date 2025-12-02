// ----------------------------------------------------------------------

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
  [key: string]: unknown;
};

// ----------------------------------------------------------------------

export type StepComponentProps = {
  formData?: FormData;
  onFormDataChange?: (data: Partial<FormData>) => void;
  onValidationChange?: (isValid: boolean) => void;
};

