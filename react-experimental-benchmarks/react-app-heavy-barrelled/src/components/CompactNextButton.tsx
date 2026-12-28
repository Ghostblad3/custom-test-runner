import { Button } from '@mui/material';
import { Heavy0043 } from '../barrel-components';

export interface CompactNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactNextButton({ label = 'CompactNextButton', onAction }: CompactNextButtonProps) {
  return (
    <>
      <Heavy0043 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
