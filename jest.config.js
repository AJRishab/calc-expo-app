module.exports = {
	preset: 'jest-expo',
	testMatch: ['**/__tests__/**/*.js?(x)', '**/?(*.)+(spec|test).js?(x)'],
	transform: {
		'^.+\\.(js|jsx)$': 'babel-jest',
	},
	transformIgnorePatterns: [
		'node_modules/(?!(?:jest-)?react-native|@react-native|react-clone-referenced-element|@react-navigation|expo(nent)?|expo-modules-core|expo-.*|@expo/.*)'
	],
};

