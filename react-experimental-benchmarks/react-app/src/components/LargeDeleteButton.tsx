import { Button } from '@mui/material';

export interface LargeDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeDeleteButton({ label = 'LargeDeleteButton', onAction }: LargeDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
