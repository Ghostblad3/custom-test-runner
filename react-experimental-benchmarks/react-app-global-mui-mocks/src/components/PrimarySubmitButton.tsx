import { Button } from '@mui/material';

export interface PrimarySubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimarySubmitButton({ label = 'PrimarySubmitButton', onAction }: PrimarySubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
