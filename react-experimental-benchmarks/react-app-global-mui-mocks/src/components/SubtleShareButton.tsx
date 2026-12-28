import { Button } from '@mui/material';

export interface SubtleShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleShareButton({ label = 'SubtleShareButton', onAction }: SubtleShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
