module.exports = {
  presets: ['@react-native/babel-preset'],
  env: {
    test: {
      presets: [
        '@react-native/babel-preset',
        ['@babel/preset-env', { targets: { node: 'current' } }],
        '@babel/preset-react'
      ]
    }
  }
};