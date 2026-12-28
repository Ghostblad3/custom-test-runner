import { Button } from '@mui/material';

export interface PrimaryUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryUploadButton({ label = 'PrimaryUploadButton', onAction }: PrimaryUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
