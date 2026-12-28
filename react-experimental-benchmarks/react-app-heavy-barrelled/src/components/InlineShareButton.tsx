import { Button } from '@mui/material';
import { Heavy0514 } from '../barrel-components';

export interface InlineShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineShareButton({ label = 'InlineShareButton', onAction }: InlineShareButtonProps) {
  return (
    <>
      <Heavy0514 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
