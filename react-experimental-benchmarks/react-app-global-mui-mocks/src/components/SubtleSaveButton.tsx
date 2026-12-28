import { Button } from '@mui/material';

export interface SubtleSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleSaveButton({ label = 'SubtleSaveButton', onAction }: SubtleSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
