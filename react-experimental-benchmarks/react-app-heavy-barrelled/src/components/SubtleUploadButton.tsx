import { Button } from '@mui/material';
import { Heavy0225 } from '../barrel-components';

export interface SubtleUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleUploadButton({ label = 'SubtleUploadButton', onAction }: SubtleUploadButtonProps) {
  return (
    <>
      <Heavy0225 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
