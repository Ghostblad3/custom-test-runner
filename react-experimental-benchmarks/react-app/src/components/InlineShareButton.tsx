import { Button } from '@mui/material';

export interface InlineShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineShareButton({ label = 'InlineShareButton', onAction }: InlineShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
