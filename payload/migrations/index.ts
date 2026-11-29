import * as migration_20261128_160421_initial from './20261128_160421_initial';
import * as migration_20261128_164151_home_intro from './20261128_164151_home_intro';
import * as migration_20261128_164206_drop_hero_plan from './20261128_164206_drop_hero_plan';

export const migrations = [
  {
    up: migration_20261128_160421_initial.up,
    down: migration_20261128_160421_initial.down,
    name: '20261128_160421_initial',
  },
  {
    up: migration_20261128_164151_home_intro.up,
    down: migration_20261128_164151_home_intro.down,
    name: '20261128_164151_home_intro',
  },
  {
    up: migration_20261128_164206_drop_hero_plan.up,
    down: migration_20261128_164206_drop_hero_plan.down,
    name: '20261128_164206_drop_hero_plan'
  },
];
