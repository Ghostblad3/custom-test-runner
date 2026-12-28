import { Button } from '@mui/material';

export interface DenseShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseShareButton({ label = 'DenseShareButton', onAction }: DenseShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
