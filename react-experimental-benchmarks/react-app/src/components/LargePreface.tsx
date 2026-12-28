import { Typography } from '@mui/material';

export interface LargePrefaceProps {
  text?: string;
}

export function LargePreface({ text = 'LargePreface' }: LargePrefaceProps) {
  return <Typography>{text}</Typography>;
}
