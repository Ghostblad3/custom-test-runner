import { Button } from '@mui/material';

export interface InlineNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineNextButton({ label = 'InlineNextButton', onAction }: InlineNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
