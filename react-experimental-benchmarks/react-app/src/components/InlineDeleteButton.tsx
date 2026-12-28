import { Button } from '@mui/material';

export interface InlineDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineDeleteButton({ label = 'InlineDeleteButton', onAction }: InlineDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
