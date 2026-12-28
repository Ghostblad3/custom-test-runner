import { Button } from '@mui/material';

export interface DenseUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseUploadButton({ label = 'DenseUploadButton', onAction }: DenseUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
