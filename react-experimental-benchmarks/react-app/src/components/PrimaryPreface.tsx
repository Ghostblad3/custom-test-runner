import { Typography } from '@mui/material';

export interface PrimaryPrefaceProps {
  text?: string;
}

export function PrimaryPreface({ text = 'PrimaryPreface' }: PrimaryPrefaceProps) {
  return <Typography>{text}</Typography>;
}
