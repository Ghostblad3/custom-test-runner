import { Typography } from '@mui/material';

export interface StackedLeadProps {
  text?: string;
}

export function StackedLead({ text = 'StackedLead' }: StackedLeadProps) {
  return <Typography>{text}</Typography>;
}
