import { Button } from '@mui/material';
import { Heavy0073 } from '../barrel-components';

export interface PrimaryShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryShareButton({ label = 'PrimaryShareButton', onAction }: PrimaryShareButtonProps) {
  return (
    <>
      <Heavy0073 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
