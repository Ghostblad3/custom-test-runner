import { Button } from '@mui/material';
import { Heavy0748 } from '../barrel-components';

export interface SoftDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftDeleteButton({ label = 'SoftDeleteButton', onAction }: SoftDeleteButtonProps) {
  return (
    <>
      <Heavy0748 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
