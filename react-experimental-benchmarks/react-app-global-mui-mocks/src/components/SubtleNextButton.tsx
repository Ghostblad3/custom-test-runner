import { Button } from '@mui/material';

export interface SubtleNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleNextButton({ label = 'SubtleNextButton', onAction }: SubtleNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
