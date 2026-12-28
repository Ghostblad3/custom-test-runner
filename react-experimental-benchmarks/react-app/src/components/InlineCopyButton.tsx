import { Button } from '@mui/material';

export interface InlineCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineCopyButton({ label = 'InlineCopyButton', onAction }: InlineCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
