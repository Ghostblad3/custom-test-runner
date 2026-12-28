import { Button } from '@mui/material';
import { Heavy0424 } from '../barrel-components';

export interface SubtleShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleShareButton({ label = 'SubtleShareButton', onAction }: SubtleShareButtonProps) {
  return (
    <>
      <Heavy0424 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
