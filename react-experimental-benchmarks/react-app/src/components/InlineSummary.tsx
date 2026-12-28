import { Typography } from '@mui/material';

export interface InlineSummaryProps {
  text?: string;
}

export function InlineSummary({ text = 'InlineSummary' }: InlineSummaryProps) {
  return <Typography>{text}</Typography>;
}
