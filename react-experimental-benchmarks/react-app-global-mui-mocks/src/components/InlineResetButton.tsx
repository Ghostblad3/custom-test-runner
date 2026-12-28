import { Button } from '@mui/material';

export interface InlineResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineResetButton({ label = 'InlineResetButton', onAction }: InlineResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
