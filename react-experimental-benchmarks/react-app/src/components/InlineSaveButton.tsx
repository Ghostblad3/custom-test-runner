import { Button } from '@mui/material';

export interface InlineSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineSaveButton({ label = 'InlineSaveButton', onAction }: InlineSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
