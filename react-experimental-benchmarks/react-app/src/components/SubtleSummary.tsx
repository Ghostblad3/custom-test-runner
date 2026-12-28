import { Typography } from '@mui/material';

export interface SubtleSummaryProps {
  text?: string;
}

export function SubtleSummary({ text = 'SubtleSummary' }: SubtleSummaryProps) {
  return <Typography>{text}</Typography>;
}
