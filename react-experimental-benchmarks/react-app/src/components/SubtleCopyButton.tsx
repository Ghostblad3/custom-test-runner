import { Button } from '@mui/material';

export interface SubtleCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleCopyButton({ label = 'SubtleCopyButton', onAction }: SubtleCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
