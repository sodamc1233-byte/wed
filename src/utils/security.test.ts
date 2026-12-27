import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSafeDownloadFileName,
  getSafeLocalAssetUrl,
  getSafeMailtoHref,
} from './security';

test('getSafeLocalAssetUrl allows valid root-relative asset paths', () => {
  assert.equal(
    getSafeLocalAssetUrl('/assets/aistudio/logo-hus-inkythuatso-inkythuatso-01-25-16-44-07_833298c3.jpg'),
    '/assets/aistudio/logo-hus-inkythuatso-inkythuatso-01-25-16-44-07_833298c3.jpg'
  );
  assert.equal(
    getSafeLocalAssetUrl('/src/assets/images/hero_geology_strata_1798373879505.jpg'),
    '/src/assets/images/hero_geology_strata_1798373879505.jpg'
  );
});

test('getSafeLocalAssetUrl blocks unsafe schemes, traversal, and protocol-relative URLs', () => {
  assert.equal(getSafeLocalAssetUrl('javascript:alert(1)'), '');
  assert.equal(getSafeLocalAssetUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(getSafeLocalAssetUrl('//evil.example/payload.pdf'), '');
  assert.equal(getSafeLocalAssetUrl('/assets/../../etc/passwd'), '');
  assert.equal(getSafeLocalAssetUrl('/assets\\..\\secret.pdf'), '');
  assert.equal(getSafeLocalAssetUrl('https://evil.example/file.pdf'), '');
  assert.equal(getSafeLocalAssetUrl('/assets/file.pdf?x=1#y'), '');
});

test('getSafeDownloadFileName strips directory traversal and unsafe characters', () => {
  assert.equal(
    getSafeDownloadFileName('../../evil/report?.pdf'),
    'report.pdf'
  );
  assert.equal(
    getSafeDownloadFileName('baitap_26002632.pdf'),
    'baitap_26002632.pdf'
  );
  assert.equal(getSafeDownloadFileName('   '), 'document.pdf');
});

test('getSafeMailtoHref permits clean addresses and blocks header/query injection', () => {
  assert.equal(getSafeMailtoHref('26002632@hus.edu.vn'), 'mailto:26002632@hus.edu.vn');
  assert.equal(getSafeMailtoHref('26002632@hus.edu.vn?subject=hack'), '#');
  assert.equal(getSafeMailtoHref('javascript:alert(1)'), '#');
  assert.equal(getSafeMailtoHref('user@hus.edu.vn\r\nBcc:evil@x.com'), '#');
});
