import { Button } from '@mui/material';

export interface SoftCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftCopyButton({ label = 'SoftCopyButton', onAction }: SoftCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
