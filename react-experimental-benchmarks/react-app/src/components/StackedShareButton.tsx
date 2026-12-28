import { Button } from '@mui/material';

export interface StackedShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedShareButton({ label = 'StackedShareButton', onAction }: StackedShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
