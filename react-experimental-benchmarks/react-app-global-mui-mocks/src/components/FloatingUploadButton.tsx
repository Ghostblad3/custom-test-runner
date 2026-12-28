import { Button } from '@mui/material';

export interface FloatingUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingUploadButton({ label = 'FloatingUploadButton', onAction }: FloatingUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
