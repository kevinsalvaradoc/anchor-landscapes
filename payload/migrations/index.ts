import * as migration_20261128_160421_initial from './20261128_160421_initial';
import * as migration_20261128_164151_home_intro from './20261128_164151_home_intro';
import * as migration_20261128_164206_drop_hero_plan from './20261128_164206_drop_hero_plan';
import * as migration_20261205_163415_home_brief from './20261205_163415_home_brief';
import * as migration_20261205_163804_service_benefits from './20261205_163804_service_benefits';
import * as migration_20261205_164016_project_case_study from './20261205_164016_project_case_study';
import * as migration_20261207_151520_homepage_reference from './20261207_151520_homepage_reference';
import * as migration_20261210_173433_about_page from './20261210_173433_about_page';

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
    name: '20261128_164206_drop_hero_plan',
  },
  {
    up: migration_20261205_163415_home_brief.up,
    down: migration_20261205_163415_home_brief.down,
    name: '20261205_163415_home_brief',
  },
  {
    up: migration_20261205_163804_service_benefits.up,
    down: migration_20261205_163804_service_benefits.down,
    name: '20261205_163804_service_benefits',
  },
  {
    up: migration_20261205_164016_project_case_study.up,
    down: migration_20261205_164016_project_case_study.down,
    name: '20261205_164016_project_case_study',
  },
  {
    up: migration_20261207_151520_homepage_reference.up,
    down: migration_20261207_151520_homepage_reference.down,
    name: '20261207_151520_homepage_reference',
  },
  {
    up: migration_20261210_173433_about_page.up,
    down: migration_20261210_173433_about_page.down,
    name: '20261210_173433_about_page'
  },
];
