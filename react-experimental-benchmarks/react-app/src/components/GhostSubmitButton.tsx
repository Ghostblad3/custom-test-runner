import { Button } from '@mui/material';

export interface GhostSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostSubmitButton({ label = 'GhostSubmitButton', onAction }: GhostSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
