import { Button } from '@mui/material';

export interface SoftSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftSubmitButton({ label = 'SoftSubmitButton', onAction }: SoftSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
