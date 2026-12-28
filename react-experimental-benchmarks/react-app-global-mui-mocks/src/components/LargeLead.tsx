import { Typography } from '@mui/material';

export interface LargeLeadProps {
  text?: string;
}

export function LargeLead({ text = 'LargeLead' }: LargeLeadProps) {
  return <Typography>{text}</Typography>;
}
