import { Typography } from '@mui/material';

export interface InlineLeadProps {
  text?: string;
}

export function InlineLead({ text = 'InlineLead' }: InlineLeadProps) {
  return <Typography>{text}</Typography>;
}
