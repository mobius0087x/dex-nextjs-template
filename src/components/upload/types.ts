import type { DropzoneOptions } from 'react-dropzone';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export type FileUploadType = File | string | null;

export type SingleFilePreviewProps = {
  file: File | string;
};

export type UploadProps = DropzoneOptions & {
  error?: boolean;
  sx?: SxProps<Theme>;
  onDelete?: () => void;
  helperText?: React.ReactNode;
  placeholder?: React.ReactNode;
  value?: FileUploadType;
};
