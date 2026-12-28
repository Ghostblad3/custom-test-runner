import { Button } from '@mui/material';
import { Heavy0833 } from '../barrel-components';

export interface CompactBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactBackButton({ label = 'CompactBackButton', onAction }: CompactBackButtonProps) {
  return (
    <>
      <Heavy0833 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
