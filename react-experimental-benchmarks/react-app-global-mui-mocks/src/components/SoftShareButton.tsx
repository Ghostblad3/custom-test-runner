import { Button } from '@mui/material';

export interface SoftShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftShareButton({ label = 'SoftShareButton', onAction }: SoftShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
