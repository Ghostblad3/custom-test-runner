import { Button } from '@mui/material';
import { Heavy0568 } from '../barrel-components';

export interface InlineRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineRefreshButton({ label = 'InlineRefreshButton', onAction }: InlineRefreshButtonProps) {
  return (
    <>
      <Heavy0568 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
