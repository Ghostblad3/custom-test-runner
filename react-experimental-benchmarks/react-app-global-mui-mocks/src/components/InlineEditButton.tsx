import { Button } from '@mui/material';

export interface InlineEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineEditButton({ label = 'InlineEditButton', onAction }: InlineEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
