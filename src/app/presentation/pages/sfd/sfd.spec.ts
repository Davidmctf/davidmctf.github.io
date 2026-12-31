import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { translocoOptions } from '@infrastructure/config/translation.config';
import en from '../../../../../public/i18n/sfd/en-US.json';
import es from '../../../../../public/i18n/sfd/es-MX.json';
import { PLATFORMS } from './platforms';
import {
  AGENT_EXAMPLES,
  CONFIG_FILES,
  INSTALL_COMMANDS,
  INTRO_EXAMPLE,
  PATTERN_EXAMPLES,
  UNIVERSAL_RULES,
  UNIVERSAL_RULES_FULL,
} from './sfd-samples';
import { SFD_SECTIONS } from './sfd-sections';
import { sfdTextsResolver } from './sfd-texts';

describe('SFD page', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  beforeEach(async () => {
    // jsdom has no IntersectionObserver
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: { 'es-MX': {}, 'en-US': {}, 'sfd/es-MX': es, 'sfd/en-US': en },
          translocoConfig: translocoOptions.config,
        }),
      ],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([
          {
            path: '',
            loadComponent: () => import('./sfd').then((m) => m.Sfd),
            resolve: { texts: sfdTextsResolver },
          },
        ]),
      ],
    });
    harness = await RouterTestingHarness.create('/');
    await harness.fixture.whenStable();
    page = harness.routeNativeElement!;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const button = (section: string, label: string) =>
    [...page.querySelectorAll<HTMLButtonElement>(`${section} button`)].find(
      (item) => item.textContent?.trim() === label,
    )!;

  it('keeps the order of the original page', () => {
    const ids = [...page.querySelectorAll('.sfd-section')].map((section) => section.id);
    expect(ids).toEqual([
      'intro-example',
      'introduction',
      'analysis',
      'dictionary',
      'technical-docs',
      'universal-agent-rules',
      'agent-config',
      'agents-examples',
    ]);
    expect(SFD_SECTIONS.map(({ id }) => id)).toEqual(ids);
  });

  it('links to every section from the index', () => {
    const links = [...page.querySelectorAll<HTMLAnchorElement>('app-section-index a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      SFD_SECTIONS.map(({ id }) => `/sfd-project#${id}`),
    );
  });

  it('colors the code without changing it', () => {
    expect(page.querySelector('app-intro-example code')?.textContent).toBe(INTRO_EXAMPLE);
    expect(page.querySelector('app-intro-example .heading')?.textContent).toMatch(/^# @Agent/);
  });

  it('changes every text with the language', async () => {
    expect(page.querySelector('h1')?.textContent).toBe(es.page.title);
    expect(page.textContent).toContain(es.agents.items[2].description);

    TestBed.inject(TranslocoService).setActiveLang('en-US');
    await vi.waitFor(() => expect(page.querySelector('h1')?.textContent).toBe(en.page.title));
    await harness.fixture.whenStable();
    expect(page.textContent).toContain(en.agents.items[2].description);
    expect(page.textContent).not.toContain(es.agents.items[2].description);
  });

  it('copies the code and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    button('app-universal-rules', es.rules.copy).click();
    await vi.waitFor(() => expect(page.textContent).toContain(es.common.copied));
    expect(writeText).toHaveBeenCalledWith(UNIVERSAL_RULES_FULL);
  });

  it('copies the code of one terminal', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    page.querySelector<HTMLButtonElement>('app-intro-example app-terminal button')!.click();
    await vi.waitFor(() => expect(page.textContent).toContain(es.common.copied));
    expect(writeText).toHaveBeenCalledWith(INTRO_EXAMPLE);
  });

  it('says when the code could not be copied', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    button('app-agent-config', es.common.copy).click();
    await vi.waitFor(() => expect(page.textContent).toContain(es.common.copyFailed));
  });

  it('downloads the file with its name', () => {
    URL.createObjectURL = vi.fn(() => 'blob:test');
    URL.revokeObjectURL = vi.fn();
    let filename = '';
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      filename = this.download;
    });
    button('app-universal-rules', es.rules.download).click();
    expect(filename).toBe('universal-rules.md');
  });

  it('shows the real files of the plugin', () => {
    expect(UNIVERSAL_RULES[0]).toMatch(/^## EXECUTION WORKFLOW/);
    expect(UNIVERSAL_RULES.at(-1)).toContain('FORCED AND OBLIGATORY');
    for (const { filename, code } of AGENT_EXAMPLES) {
      expect(code).toMatch(new RegExp(`^---\\nname: ${filename.replace('.agent.md', '')}\\n`));
    }
  });

  it('has the same shape in both languages, and a text for every sample', () => {
    const paths = (value: unknown, path = ''): string[] =>
      value && typeof value === 'object'
        ? Object.entries(value).flatMap(([key, child]) => paths(child, `${path}.${key}`))
        : [path];
    expect(paths(en)).toEqual(paths(es));
    expect(es.rules.sections).toHaveLength(UNIVERSAL_RULES.length);
    expect(es.config.files).toHaveLength(CONFIG_FILES.length);
    expect(es.config.install.clients).toHaveLength(INSTALL_COMMANDS.length);
    expect(es.agents.items).toHaveLength(AGENT_EXAMPLES.length);
    expect(es.dictionary.patterns).toHaveLength(PATTERN_EXAMPLES.length);
    expect(es.analysis.platforms).toHaveLength(PLATFORMS.length);
    expect(es.index.items).toHaveLength(SFD_SECTIONS.length);
  });
});
