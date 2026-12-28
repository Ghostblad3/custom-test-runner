import { Button } from '@mui/material';

export interface DenseCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseCopyButton({ label = 'DenseCopyButton', onAction }: DenseCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
