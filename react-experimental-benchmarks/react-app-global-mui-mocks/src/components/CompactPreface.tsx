import { Typography } from '@mui/material';

export interface CompactPrefaceProps {
  text?: string;
}

export function CompactPreface({ text = 'CompactPreface' }: CompactPrefaceProps) {
  return <Typography>{text}</Typography>;
}
