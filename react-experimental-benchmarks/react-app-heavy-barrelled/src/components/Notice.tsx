import { useState } from 'react';
import { Alert } from '@mui/material';
import type { AlertColor } from '@mui/material';
import { Heavy0588 } from '../barrel-components';

export interface NoticeProps {
  message: string;
  severity?: AlertColor;
}

export function Notice({ message, severity = 'info' }: NoticeProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <>
      <Heavy0588 />
      {(
    <Alert severity={severity} onClose={() => setOpen(false)}>
      {message}
    </Alert>
  )}
    </>
  );
}
