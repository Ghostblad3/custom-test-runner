import { Button } from '@mui/material';
import { Heavy0989 } from '../barrel-components';

export interface FloatingRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingRefreshButton({ label = 'FloatingRefreshButton', onAction }: FloatingRefreshButtonProps) {
  return (
    <>
      <Heavy0989 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
