import { Button } from '@mui/material';
import { Heavy0438 } from '../barrel-components';

export interface FloatingDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingDownloadButton({ label = 'FloatingDownloadButton', onAction }: FloatingDownloadButtonProps) {
  return (
    <>
      <Heavy0438 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
