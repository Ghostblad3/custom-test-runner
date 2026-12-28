import { Typography } from '@mui/material';

export interface CompactLeadProps {
  text?: string;
}

export function CompactLead({ text = 'CompactLead' }: CompactLeadProps) {
  return <Typography>{text}</Typography>;
}
