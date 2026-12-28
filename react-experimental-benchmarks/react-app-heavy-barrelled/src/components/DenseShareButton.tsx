import { Button } from '@mui/material';
import { Heavy0170 } from '../barrel-components';

export interface DenseShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseShareButton({ label = 'DenseShareButton', onAction }: DenseShareButtonProps) {
  return (
    <>
      <Heavy0170 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
