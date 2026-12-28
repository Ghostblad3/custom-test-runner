import { Button } from '@mui/material';
import { Heavy0866 } from '../barrel-components';

export interface SoftRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftRefreshButton({ label = 'SoftRefreshButton', onAction }: SoftRefreshButtonProps) {
  return (
    <>
      <Heavy0866 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
