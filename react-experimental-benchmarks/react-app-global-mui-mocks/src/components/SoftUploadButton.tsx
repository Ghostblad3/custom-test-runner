import { Button } from '@mui/material';

export interface SoftUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftUploadButton({ label = 'SoftUploadButton', onAction }: SoftUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
