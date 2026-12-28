import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SearchBoxProps {
  onSearch?: (query: string) => void;
}

export function SearchBox({ onSearch }: SearchBoxProps) {
  const [query, setQuery] = useState('');

  return (
    <TextField
      label="Search"
      type="search"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        onSearch?.(e.target.value);
      }}
    />
  );
}
