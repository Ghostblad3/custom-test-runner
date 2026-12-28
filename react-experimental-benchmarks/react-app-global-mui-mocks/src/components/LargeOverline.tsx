import { Typography } from '@mui/material';

export interface LargeOverlineProps {
  text?: string;
}

export function LargeOverline({ text = 'LargeOverline' }: LargeOverlineProps) {
  return <Typography>{text}</Typography>;
}
