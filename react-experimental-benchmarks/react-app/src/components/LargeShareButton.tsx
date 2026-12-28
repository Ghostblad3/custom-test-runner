import { Button } from '@mui/material';

export interface LargeShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeShareButton({ label = 'LargeShareButton', onAction }: LargeShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
