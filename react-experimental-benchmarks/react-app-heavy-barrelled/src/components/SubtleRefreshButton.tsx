import { Button } from '@mui/material';
import { Heavy0276 } from '../barrel-components';

export interface SubtleRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleRefreshButton({ label = 'SubtleRefreshButton', onAction }: SubtleRefreshButtonProps) {
  return (
    <>
      <Heavy0276 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
