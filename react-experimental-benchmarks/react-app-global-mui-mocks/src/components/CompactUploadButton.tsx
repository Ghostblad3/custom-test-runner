import { Button } from '@mui/material';

export interface CompactUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactUploadButton({ label = 'CompactUploadButton', onAction }: CompactUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
