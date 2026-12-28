import { Button } from '@mui/material';
import { Heavy0625 } from '../barrel-components';

export interface FloatingUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingUploadButton({ label = 'FloatingUploadButton', onAction }: FloatingUploadButtonProps) {
  return (
    <>
      <Heavy0625 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
