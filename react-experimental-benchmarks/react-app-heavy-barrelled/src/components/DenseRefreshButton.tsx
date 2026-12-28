import { Button } from '@mui/material';
import { Heavy0791 } from '../barrel-components';

export interface DenseRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseRefreshButton({ label = 'DenseRefreshButton', onAction }: DenseRefreshButtonProps) {
  return (
    <>
      <Heavy0791 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
