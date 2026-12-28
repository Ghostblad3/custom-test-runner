import { Button } from '@mui/material';

export interface FloatingCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingCopyButton({ label = 'FloatingCopyButton', onAction }: FloatingCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
