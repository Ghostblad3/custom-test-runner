import { Typography } from '@mui/material';

export interface PrimaryOverlineProps {
  text?: string;
}

export function PrimaryOverline({ text = 'PrimaryOverline' }: PrimaryOverlineProps) {
  return <Typography>{text}</Typography>;
}
