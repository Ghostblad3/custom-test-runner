import { useState } from 'react';
import { Button, IconButton, List, ListItem, ListItemText, Stack, TextField } from '@mui/material';
import { Heavy0365 } from '../barrel-components';

export interface TodoListProps {
  initialItems?: string[];
}

export function TodoList({ initialItems = [] }: TodoListProps) {
  const [items, setItems] = useState<string[]>(initialItems);
  const [draft, setDraft] = useState('');

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    setItems((prev) => [...prev, text]);
    setDraft('');
  };

  return (
    <>
      <Heavy0365 />
      {(
    <Stack spacing={2}>
      <Stack direction="row" spacing={1}>
        <TextField
          label="New todo"
          size="small"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') add();
          }}
        />
        <Button variant="contained" onClick={add}>
          Add
        </Button>
      </Stack>
      <List dense>
        {items.map((item, index) => (
          <ListItem
            key={`${item}-${index}`}
            secondaryAction={
              <IconButton
                edge="end"
                aria-label={`delete ${item}`}
                onClick={() => setItems((prev) => prev.filter((_, i) => i !== index))}
              >
                ×
              </IconButton>
            }
          >
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Stack>
  )}
    </>
  );
}
