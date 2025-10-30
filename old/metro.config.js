// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Extend instead of replacing

config.resolver.assetExts.push('glb', 'gltf', 'mtl', 'obj', 'png', 'jpg', 'db', 'ttf');
config.resolver.assetExts.push('lottie', 'riv', 'json');
config.resolver.sourceExts.push('cjs', 'mjs', 'ts', 'tsx', 'json');


// config.resolver.extraNodeModules = {
//   three: require.resolve('three'),
// }



module.exports = config;