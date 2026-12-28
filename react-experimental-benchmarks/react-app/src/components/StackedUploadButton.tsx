import { Button } from '@mui/material';

export interface StackedUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedUploadButton({ label = 'StackedUploadButton', onAction }: StackedUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
