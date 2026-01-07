import { sortHeroesByHealth } from '../src/heroes';

test('sorts heroes by health descending', () => {
  const heroes = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 }
  ];

  const result = sortHeroesByHealth(heroes);

  expect(result).toEqual([
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 }
  ]);
});

test('does not mutate original array', () => {
  const heroes = [
    { name: 'маг', health: 100 },
    { name: 'мечник', health: 10 }
  ];

  const result = sortHeroesByHealth(heroes);

  expect(result).not.toBe(heroes);
});
