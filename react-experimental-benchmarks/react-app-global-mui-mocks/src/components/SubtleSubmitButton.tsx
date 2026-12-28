import { Button } from '@mui/material';

export interface SubtleSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleSubmitButton({ label = 'SubtleSubmitButton', onAction }: SubtleSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
