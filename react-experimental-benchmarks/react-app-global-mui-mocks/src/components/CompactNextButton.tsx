import { Button } from '@mui/material';

export interface CompactNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactNextButton({ label = 'CompactNextButton', onAction }: CompactNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
