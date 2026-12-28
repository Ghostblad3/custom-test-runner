import { useState } from 'react';
import { Box, Tab, Tabs, Typography } from '@mui/material';

export interface TabbedPanelProps {
  tabs: { label: string; content: string }[];
}

export function TabbedPanel({ tabs }: TabbedPanelProps) {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <Box>
      <Tabs value={active} onChange={(_, next: number) => setActive(next)}>
        {tabs.map((tab) => (
          <Tab key={tab.label} label={tab.label} />
        ))}
      </Tabs>
      <Box role="tabpanel" sx={{ p: 2 }}>
        <Typography>{current?.content}</Typography>
      </Box>
    </Box>
  );
}
