import { Button } from '@mui/material';

export interface CompactCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactCopyButton({ label = 'CompactCopyButton', onAction }: CompactCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
