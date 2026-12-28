import { Button } from '@mui/material';
import { Heavy0208 } from '../barrel-components';

export interface CompactShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactShareButton({ label = 'CompactShareButton', onAction }: CompactShareButtonProps) {
  return (
    <>
      <Heavy0208 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
