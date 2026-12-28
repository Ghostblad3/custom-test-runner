import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0426 } from '../barrel-components';

export interface SearchBoxProps {
  onSearch?: (query: string) => void;
}

export function SearchBox({ onSearch }: SearchBoxProps) {
  const [query, setQuery] = useState('');

  return (
    <>
      <Heavy0426 />
      {(
    <TextField
      label="Search"
      type="search"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        onSearch?.(e.target.value);
      }}
    />
  )}
    </>
  );
}
