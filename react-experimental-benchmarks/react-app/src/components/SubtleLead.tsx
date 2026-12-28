import { Typography } from '@mui/material';

export interface SubtleLeadProps {
  text?: string;
}

export function SubtleLead({ text = 'SubtleLead' }: SubtleLeadProps) {
  return <Typography>{text}</Typography>;
}
