// ----------------------------------------------------------------------

export type FormData = {
  projectName: string;
  typeSelection?: string;
  [key: string]: unknown;
};

// ----------------------------------------------------------------------

export type StepComponentProps = {
  formData?: FormData;
  onFormDataChange?: (data: Partial<FormData>) => void;
  onValidationChange?: (isValid: boolean) => void;
};

