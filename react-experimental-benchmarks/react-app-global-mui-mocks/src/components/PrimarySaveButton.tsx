import { Button } from '@mui/material';

export interface PrimarySaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimarySaveButton({ label = 'PrimarySaveButton', onAction }: PrimarySaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
