import { Button } from '@mui/material';

export interface SoftNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftNextButton({ label = 'SoftNextButton', onAction }: SoftNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
