import test from 'node:test';
import assert from 'node:assert/strict';
import {portfolioData} from '../data/portfolio';
import {
  collectProjectTutorials,
  countCapabilitiesByCategory,
  countProjectsByCategory,
  countTutorialsByPlatform,
  filterCapabilities,
  filterCertifications,
  filterExperiences,
  filterProjects,
  filterTutorials,
  resolveActiveSection,
  resolvePublicAssetUrl,
} from './portfolioFilters';

test('filterProjects filters accurately by category, stack, and attached tutorial titles', () => {
  const all = filterProjects(portfolioData.projects, 'All');
  assert.equal(all.length, portfolioData.projects.length);

  const networking = filterProjects(portfolioData.projects, 'Networking');
  assert.ok(networking.length >= 2);
  assert.ok(networking.every((item) => item.category === 'Networking'));

  const zeroTierSearch = filterProjects(portfolioData.projects, 'All', 'ZeroTier');
  assert.ok(zeroTierSearch.length >= 1);
  assert.ok(zeroTierSearch.some((item) => item.id === 'multi-site-backbone'));

  const eigrpSearch = filterProjects(portfolioData.projects, 'All', 'EIGRP');
  assert.ok(eigrpSearch.some((item) => item.id === 'cisco-mikrotik-lab-suite'));
  assert.equal(
    portfolioData.projects.some((item) => item.id === 'campus-digital-portal'),
    false,
    'campus-digital-portal should be removed',
  );

  const emptyResult = filterProjects(portfolioData.projects, 'Education', 'ZeroTier');
  assert.equal(emptyResult.length, 0);
});

test('collectProjectTutorials includes all 17 YouTube tutorials and excludes vlogs', () => {
  const tutorials = collectProjectTutorials(portfolioData.projects);
  assert.equal(tutorials.length, 17);

  const ids = new Set(tutorials.map((video) => video.id));
  assert.equal(ids.size, 17);

  for (const video of tutorials) {
    const lower = video.title.toLowerCase();
    assert.equal(lower.includes('vlog'), false, `Vlog should be excluded: ${video.title}`);
    assert.equal(lower.includes('daily activity'), false, `Vlog activity should be excluded: ${video.title}`);
    assert.ok(video.url.startsWith('https://www.youtube.com/watch?v='));
  }

  const counts = countTutorialsByPlatform(tutorials);
  assert.equal(counts.All, 17);
  assert.equal(counts['Cisco Packet Tracer'], 9);
  assert.equal(counts['BGP & PnetLab'], 6);
  assert.equal(counts['MikroTik & AWS'], 2);

  const pnetFiltered = filterTutorials(tutorials, 'BGP & PnetLab', 'Mikrotik');
  assert.equal(pnetFiltered.length, 2);
});

test('countProjectsByCategory tallies every project bucket accurately', () => {
  const counts = countProjectsByCategory(portfolioData.projects);
  assert.equal(counts.All, portfolioData.projects.length);
  assert.equal(
    counts.Networking + counts['Systems & Web'] + counts.Education,
    counts.All,
  );
});

test('filterExperiences separates Engineering & IT from Teaching & Leadership', () => {
  const engineering = filterExperiences(portfolioData.experiences, 'Engineering & IT');
  assert.ok(engineering.length >= 3);
  assert.ok(engineering.every((item) => item.category === 'Engineering & IT'));

  const teaching = filterExperiences(portfolioData.experiences, 'Teaching & Leadership');
  assert.ok(teaching.length >= 4);
  assert.ok(teaching.every((item) => item.category === 'Teaching & Leadership'));
});

test('filterCertifications and portfolioData exclude unverified certs and erased stacks', () => {
  const netCerts = filterCertifications(
    portfolioData.certifications,
    'Network & Infrastructure',
  );
  const codes = new Set(netCerts.map((c) => c.code));
  for (const required of ['MTCNA', 'MTCRE', 'RCNA-RS']) {
    assert.ok(codes.has(required), `Missing required certification ${required}`);
  }
  assert.equal(codes.has('CCNA'), false, 'CCNA should be removed');
  assert.equal(codes.has('CCNP'), false, 'CCNP should be removed');
  assert.equal(codes.has('HUAWEI e-Kit'), false, 'HUAWEI e-Kit certification should be removed');

  const serialized = JSON.stringify(portfolioData).toLowerCase();
  for (const forbidden of [
    'ccna',
    'ccnp',
    'smb network specialist',
    'full-stack',
    'fullstack',
    'javascript',
    'next.js',
    'nextjs',
  ]) {
    assert.equal(serialized.includes(forbidden), false, `Forbidden string remaining: ${forbidden}`);
  }
  assert.equal(/\breact\b/.test(serialized), false, 'React should be removed from portfolioData');

  const devCerts = filterCertifications(
    portfolioData.certifications,
    'Cloud & Development',
  );
  assert.equal(devCerts.length, 4);
  assert.equal(
    portfolioData.certifications.some((c) => c.id === 'cert-abridgement'),
    false,
    'cert-abridgement should be erased',
  );
});

test('filterCapabilities and countCapabilitiesByCategory cover the 2 active skill pillars', () => {
  const all = filterCapabilities(portfolioData.capabilities, 'All');
  assert.equal(all.length, 2);

  const network = filterCapabilities(portfolioData.capabilities, 'Network Engineering');
  assert.equal(network.length, 1);
  assert.equal(network[0].id, 'cap-network');

  const leadership = filterCapabilities(portfolioData.capabilities, 'Leadership');
  assert.equal(leadership.length, 1);
  assert.equal(leadership[0].id, 'cap-leadership');

  const counts = countCapabilitiesByCategory(portfolioData.capabilities);
  assert.equal(counts.All, 2);
  assert.equal(counts['Network Engineering'], 1);
  assert.equal(counts.Leadership, 1);
});

test('resolveActiveSection identifies hero, visible section, and bottom contact accurately', () => {
  const sections = [
    {id: 'about', top: 760, bottom: 1360},
    {id: 'projects', top: 1360, bottom: 2600},
    {id: 'experience', top: 2600, bottom: 3500},
    {id: 'contact', top: 3500, bottom: 3900},
  ];

  assert.equal(resolveActiveSection(sections, 900, 0, 3900), null);

  assert.equal(
    resolveActiveSection(
      [
        {id: 'about', top: 80, bottom: 680},
        {id: 'projects', top: 680, bottom: 1920},
        {id: 'contact', top: 2820, bottom: 3220},
      ],
      900,
      680,
      3900,
    ),
    'about',
  );

  assert.equal(
    resolveActiveSection(
      [
        {id: 'about', top: -700, bottom: -100},
        {id: 'projects', top: -100, bottom: 1100},
        {id: 'contact', top: 2200, bottom: 2600},
      ],
      900,
      1460,
      3900,
    ),
    'projects',
  );

  assert.equal(
    resolveActiveSection(
      [
        {id: 'about', top: -2700, bottom: -2100},
        {id: 'projects', top: -2100, bottom: -860},
        {id: 'contact', top: 520, bottom: 900},
      ],
      900,
      3000,
      3900,
    ),
    'contact',
  );
});

test('GitHub URL uses hassanal99 and Medium URL points to tintadigital.medium.com', () => {
  assert.equal(portfolioData.identity.githubUrl, 'https://github.com/hassanal99');
  assert.equal(portfolioData.identity.mediumUrl, 'https://tintadigital.medium.com/');
  for (const project of portfolioData.projects) {
    if (project.githubUrl) {
      assert.equal(project.githubUrl, 'https://github.com/hassanal99');
    }
  }
});

test('resolvePublicAssetUrl normalizes base paths for GitHub Pages and local dev', () => {
  assert.equal(
    resolvePublicAssetUrl('/', 'assets/aistudio/Profile_dc2a037f.pdf'),
    '/assets/aistudio/Profile_dc2a037f.pdf',
  );
  assert.equal(
    resolvePublicAssetUrl('./', '/assets/aistudio/Profile_dc2a037f.pdf'),
    './assets/aistudio/Profile_dc2a037f.pdf',
  );
  assert.equal(
    resolvePublicAssetUrl('/portfolio', 'assets/aistudio/Profile_dc2a037f.pdf'),
    '/portfolio/assets/aistudio/Profile_dc2a037f.pdf',
  );
});
