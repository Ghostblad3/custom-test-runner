import { Typography } from '@mui/material';

export interface SoftLeadProps {
  text?: string;
}

export function SoftLead({ text = 'SoftLead' }: SoftLeadProps) {
  return <Typography>{text}</Typography>;
}
