import { Typography } from '@mui/material';

export interface FloatingLeadProps {
  text?: string;
}

export function FloatingLead({ text = 'FloatingLead' }: FloatingLeadProps) {
  return <Typography>{text}</Typography>;
}
