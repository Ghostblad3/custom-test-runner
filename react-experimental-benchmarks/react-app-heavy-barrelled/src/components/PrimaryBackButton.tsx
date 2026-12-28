import { Button } from '@mui/material';
import { Heavy0984 } from '../barrel-components';

export interface PrimaryBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryBackButton({ label = 'PrimaryBackButton', onAction }: PrimaryBackButtonProps) {
  return (
    <>
      <Heavy0984 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
