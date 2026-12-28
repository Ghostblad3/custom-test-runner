import { useState } from 'react';
import { Container, Divider, Stack, Typography } from '@mui/material';
import { Counter } from './components/Counter';
import { Greeting } from './components/Greeting';
import { SearchBox } from './components/SearchBox';
import { ToggleSwitch } from './components/ToggleSwitch';
import { TodoList } from './components/TodoList';
import { Notice } from './components/Notice';
import { RatingInput } from './components/RatingInput';
import { TabbedPanel } from './components/TabbedPanel';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ProgressBar } from './components/ProgressBar';

export function App() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4">Components</Typography>
        <Greeting name="World" />
        <Counter />
        <SearchBox />
        <ToggleSwitch label="Dark mode" />
        <TodoList initialItems={['Write tests']} />
        <Notice message="Components loaded" severity="success" />
        <RatingInput label="Rate this" />
        <TabbedPanel
          tabs={[
            { label: 'Overview', content: 'A set of small, tested components.' },
            { label: 'Details', content: 'Built with React, MUI and Vitest.' },
          ]}
        />
        <ProgressBar value={60} />
        <Divider />
        <button onClick={() => setConfirmOpen(true)}>Open confirm dialog</button>
        <ConfirmDialog
          open={confirmOpen}
          title="Confirm action"
          message="Are you sure?"
          onConfirm={() => setConfirmOpen(false)}
          onCancel={() => setConfirmOpen(false)}
        />
      </Stack>
    </Container>
  );
}
