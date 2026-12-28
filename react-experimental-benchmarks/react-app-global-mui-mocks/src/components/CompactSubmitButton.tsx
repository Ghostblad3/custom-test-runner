import { Button } from '@mui/material';

export interface CompactSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactSubmitButton({ label = 'CompactSubmitButton', onAction }: CompactSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
