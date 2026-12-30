// Traditional Chinese: every catalog in src/locales/zh-Hant, as one chunk loaded when the language is chosen.
export default import.meta.glob('../../locales/zh-Hant/*.json', { eager: true, import: 'default' });
