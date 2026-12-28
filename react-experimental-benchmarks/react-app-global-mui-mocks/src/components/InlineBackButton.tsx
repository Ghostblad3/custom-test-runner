import { Button } from '@mui/material';

export interface InlineBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineBackButton({ label = 'InlineBackButton', onAction }: InlineBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
