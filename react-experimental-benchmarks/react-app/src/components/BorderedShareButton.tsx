import { Button } from '@mui/material';

export interface BorderedShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedShareButton({ label = 'BorderedShareButton', onAction }: BorderedShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
