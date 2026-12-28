import { Typography } from '@mui/material';

export interface SoftPrefaceProps {
  text?: string;
}

export function SoftPreface({ text = 'SoftPreface' }: SoftPrefaceProps) {
  return <Typography>{text}</Typography>;
}
