import { Button } from '@mui/material';
import { Heavy0788 } from '../barrel-components';

export interface LargeUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeUploadButton({ label = 'LargeUploadButton', onAction }: LargeUploadButtonProps) {
  return (
    <>
      <Heavy0788 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
