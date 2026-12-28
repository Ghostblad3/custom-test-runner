import { Button } from '@mui/material';

export interface InlineCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineCancelButton({ label = 'InlineCancelButton', onAction }: InlineCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
