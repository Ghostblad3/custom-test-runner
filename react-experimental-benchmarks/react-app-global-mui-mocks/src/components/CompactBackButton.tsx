import { Button } from '@mui/material';

export interface CompactBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactBackButton({ label = 'CompactBackButton', onAction }: CompactBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
