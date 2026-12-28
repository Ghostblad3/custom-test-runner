import { Button } from '@mui/material';
import { Heavy0533 } from '../barrel-components';

export interface SubtleDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleDownloadButton({ label = 'SubtleDownloadButton', onAction }: SubtleDownloadButtonProps) {
  return (
    <>
      <Heavy0533 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
