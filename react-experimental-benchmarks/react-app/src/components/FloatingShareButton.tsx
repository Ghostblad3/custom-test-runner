import { Button } from '@mui/material';

export interface FloatingShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingShareButton({ label = 'FloatingShareButton', onAction }: FloatingShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
