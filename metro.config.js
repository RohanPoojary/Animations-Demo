// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);


config.resolver.assetExts.push('glb', 'gltf', 'mtl', 'obj', 'png', 'jpg', 'db', 'ttf');
config.resolver.assetExts.push('lottie', 'riv', 'json');
config.resolver.sourceExts.push('cjs', 'mjs', 'ts', 'tsx', 'json');

module.exports = config;
