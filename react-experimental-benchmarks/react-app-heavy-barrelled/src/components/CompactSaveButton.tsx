import { Button } from '@mui/material';
import { Heavy0289 } from '../barrel-components';

export interface CompactSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactSaveButton({ label = 'CompactSaveButton', onAction }: CompactSaveButtonProps) {
  return (
    <>
      <Heavy0289 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
