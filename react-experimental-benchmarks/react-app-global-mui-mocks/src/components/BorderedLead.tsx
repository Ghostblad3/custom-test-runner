import { Typography } from '@mui/material';

export interface BorderedLeadProps {
  text?: string;
}

export function BorderedLead({ text = 'BorderedLead' }: BorderedLeadProps) {
  return <Typography>{text}</Typography>;
}
