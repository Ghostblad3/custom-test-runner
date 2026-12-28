import { Button } from '@mui/material';

export interface CompactShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactShareButton({ label = 'CompactShareButton', onAction }: CompactShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
