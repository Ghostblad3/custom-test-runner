import { Typography } from '@mui/material';

export interface PrimaryLeadProps {
  text?: string;
}

export function PrimaryLead({ text = 'PrimaryLead' }: PrimaryLeadProps) {
  return <Typography>{text}</Typography>;
}
