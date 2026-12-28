import { useState } from 'react';
import { Alert } from '@mui/material';
import type { AlertColor } from '@mui/material';

export interface NoticeProps {
  message: string;
  severity?: AlertColor;
}

export function Notice({ message, severity = 'info' }: NoticeProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <Alert severity={severity} onClose={() => setOpen(false)}>
      {message}
    </Alert>
  );
}
