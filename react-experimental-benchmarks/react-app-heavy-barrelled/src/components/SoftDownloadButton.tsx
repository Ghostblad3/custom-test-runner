import { Button } from '@mui/material';
import { Heavy0868 } from '../barrel-components';

export interface SoftDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftDownloadButton({ label = 'SoftDownloadButton', onAction }: SoftDownloadButtonProps) {
  return (
    <>
      <Heavy0868 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
