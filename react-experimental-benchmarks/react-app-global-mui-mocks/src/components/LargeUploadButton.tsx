import { Button } from '@mui/material';

export interface LargeUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeUploadButton({ label = 'LargeUploadButton', onAction }: LargeUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
