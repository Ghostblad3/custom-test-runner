import { Button } from '@mui/material';

export interface SubtleCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleCancelButton({ label = 'SubtleCancelButton', onAction }: SubtleCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
