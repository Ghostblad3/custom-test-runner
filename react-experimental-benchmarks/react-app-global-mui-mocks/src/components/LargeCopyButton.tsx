import { Button } from '@mui/material';

export interface LargeCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeCopyButton({ label = 'LargeCopyButton', onAction }: LargeCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
