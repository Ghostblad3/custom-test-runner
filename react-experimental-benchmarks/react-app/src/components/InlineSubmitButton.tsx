import { Button } from '@mui/material';

export interface InlineSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineSubmitButton({ label = 'InlineSubmitButton', onAction }: InlineSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
