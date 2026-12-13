const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Firebase JS SDK menggunakan berkas .cjs internal pada Metro
config.resolver.sourceExts.push('cjs');

module.exports = config;
