// Synthetic React component unit-test microbenchmarks. Whole run stays under 5 s (needs a built dist/).
// Each benchmark iteration collects and runs a small test file through the runner in a DOM environment.
// Usage: pnpm bench:micro [filter]
//   BENCH_ENV=jsdom|happy-dom  DOM environment (default jsdom)
//   BENCH_TOTAL_MS             total sampling budget (default 2000)
import { performance } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = (path: string) => pathToFileURL(`${root}dist/${path}`).href;
const environment = process.env.BENCH_ENV ?? 'jsdom';

const { setupEnvironment } = await import(dist('runtime/environment.js'));
await setupEnvironment({ root, environment });
// Both of these need the DOM globals to exist at import time.
const React = (await import('react')).default;
const { render, screen, fireEvent, cleanup, within: scoped } = await import('@testing-library/react');
const { withCollection } = await import(dist('runner/collection.js'));
const { runCollected } = await import(dist('runner/execution.js'));
const { test } = await import(dist('runner/test-api.js'));
const { describe, beforeEach } = await import(dist('runner/suite-api.js'));
const { expect } = await import(dist('assertion/expect.js'));
const { vi } = await import(dist('vi/api.js'));

const h = React.createElement;
const runOptions = { testTimeout: 5000, hookTimeout: 5000, restoreMocks: false, clearMocks: false };

function Counter({ label = 'Count' }: { label?: string }) {
  const [count, set] = React.useState(0);
  return h('button', { onClick: () => set(count + 1) }, `${label}: ${count}`);
}

function List({ items, onSelect }: { items: Array<{ id: number; name: string }>; onSelect: (id: number) => void }) {
  return h(
    'ul',
    null,
    items.map((item) => h('li', { key: item.id, onClick: () => onSelect(item.id) }, h('span', null, item.name))),
  );
}

function Form({ onSubmit }: { onSubmit: (data: { name: string; agree: boolean }) => void }) {
  const [name, setName] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  return h(
    'form',
    {
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit({ name, agree });
      },
    },
    h('label', null, 'Name', h('input', { value: name, onChange: (e) => setName(e.target.value) })),
    h(
      'label',
      null,
      'Agree',
      h('input', { type: 'checkbox', checked: agree, onChange: (e) => setAgree(e.target.checked) }),
    ),
    h('button', { type: 'submit', disabled: !name || !agree }, 'Send'),
  );
}

const Theme = React.createContext('light');
function Themed() {
  const theme = React.useContext(Theme);
  const [ticks, setTicks] = React.useState(0);
  React.useEffect(() => {
    setTicks((value) => value + 1);
  }, [theme]);
  return h('p', { 'data-testid': 'theme' }, `${theme}:${ticks}`);
}

const items = Array.from({ length: 200 }, (_, id) => ({ id, name: `Item ${id}` }));

/** Runs a synthetic test file and fails the benchmark if any test fails. */
async function runFile(register: () => unknown, expected: number): Promise<void> {
  const results = await withCollection(() => {
    register();
    return runCollected(runOptions);
  });
  const failed = results.filter((result: { status: string }) => result.status !== 'passed');
  if (failed.length || results.length !== expected) {
    throw new Error(`Unexpected results: ${JSON.stringify(failed.slice(0, 2))} (${results.length}/${expected})`);
  }
}

const benchmarks = {
  'counter: render + click (10 tests)': () =>
    runFile(() => {
      for (let i = 0; i < 10; i++) {
        test(`counter ${i}`, () => {
          render(h(Counter));
          const button = screen.getByRole('button', { name: 'Count: 0' });
          fireEvent.click(button);
          expect(button.textContent).toBe('Count: 1');
          cleanup();
        });
      }
    }, 10),
  'list: render 200 items + query + click': () =>
    runFile(() => {
      test('list', () => {
        const onSelect = vi.fn();
        const { container } = render(h(List, { items, onSelect }));
        expect(container.querySelectorAll('li')).toHaveLength(200);
        fireEvent.click(screen.getByText('Item 42'));
        expect(onSelect).toHaveBeenCalledWith(42);
        cleanup();
      });
    }, 1),
  'form: type, check, submit (5 tests)': () =>
    runFile(() => {
      for (let i = 0; i < 5; i++) {
        test(`form ${i}`, () => {
          const onSubmit = vi.fn();
          render(h(Form, { onSubmit }));
          const send = screen.getByRole('button', { name: 'Send' });
          expect((send as HTMLButtonElement).disabled).toBe(true);
          fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } });
          fireEvent.click(screen.getByLabelText('Agree'));
          fireEvent.click(send);
          expect(onSubmit).toHaveBeenCalledWith({ name: 'Ada', agree: true });
          cleanup();
        });
      }
    }, 5),
  'rerender + context + effects (5 tests)': () =>
    runFile(() => {
      for (let i = 0; i < 5; i++) {
        test(`theme ${i}`, () => {
          const { rerender } = render(h(Theme.Provider, { value: 'light' }, h(Themed)));
          expect(screen.getByTestId('theme').textContent).toBe('light:1');
          rerender(h(Theme.Provider, { value: 'dark' }, h(Themed)));
          expect(scoped(document.body).getByTestId('theme').textContent).toBe('dark:2');
          cleanup();
        });
      }
    }, 5),
  'describe + beforeEach + 20 render tests': () =>
    runFile(() => {
      describe('suite', () => {
        let label: string;
        beforeEach(() => {
          label = 'Total';
        });
        for (let i = 0; i < 20; i++) {
          test(`case ${i}`, () => {
            render(h(Counter, { label }));
            expect(screen.getByText('Total: 0')).toBeTruthy();
            cleanup();
          });
        }
      });
    }, 20),
};

async function measure(fn: () => unknown, budget: number): Promise<{ runs: number; median: number; min: number }> {
  for (let i = 0; i < 2; i++) {
    await fn();
  }
  const samples: number[] = [];
  const deadline = performance.now() + budget;
  while (performance.now() < deadline || samples.length < 5) {
    const start = performance.now();
    await fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  return { runs: samples.length, median: samples[samples.length >> 1], min: samples[0] };
}

const filter = process.argv[2];
const selected = Object.entries(benchmarks).filter(([name]) => !filter || name.includes(filter));
const budget = Number(process.env.BENCH_TOTAL_MS ?? 2000) / selected.length;
const rows: Array<{ benchmark: string; runs: number; 'median ms': number; 'min ms': number }> = [];
for (const [name, fn] of selected) {
  const { runs, median, min } = await measure(fn, budget);
  rows.push({ benchmark: name, runs, 'median ms': +median.toFixed(3), 'min ms': +min.toFixed(3) });
}
console.log(`${environment}, Node ${process.version}`);
console.table(rows);
process.exit(0);
