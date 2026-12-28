import { Button } from '@mui/material';

export interface PrimaryShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryShareButton({ label = 'PrimaryShareButton', onAction }: PrimaryShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
