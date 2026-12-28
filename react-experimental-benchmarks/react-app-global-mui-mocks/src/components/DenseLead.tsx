import { Typography } from '@mui/material';

export interface DenseLeadProps {
  text?: string;
}

export function DenseLead({ text = 'DenseLead' }: DenseLeadProps) {
  return <Typography>{text}</Typography>;
}
