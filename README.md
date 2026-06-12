This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).


## Purpose

This was created to display an module resolution error for [sonner-native](https://github.com/gunnartorfis/sonner-native-toasts) 

### Environment
- `react-native-reanimated`: 4.4.1
- `react-native-worklets`: 0.9.2


### Steps to reproduce
- git clone
- npm install
- npm install sonner-native

At this point, you will encounter the following module resolution error
```
npm error code ERESOLVE
npm error ERESOLVE unable to resolve dependency tree
npm error
npm error While resolving: SonnerNativeInstall@0.0.1
npm error Found: react-native-worklets@0.9.2
npm error node_modules/react-native-worklets
npm error   react-native-worklets@"^0.9.2" from the root project
npm error   peer react-native-worklets@"0.9.x" from react-native-reanimated@4.4.1
npm error   node_modules/react-native-reanimated
npm error     react-native-reanimated@"^4.4.1" from the root project
npm error     peer react-native-reanimated@"^4.1.1" from sonner-native@0.26.1
npm error     node_modules/sonner-native
npm error       sonner-native@"*" from the root project
npm error
npm error Could not resolve dependency:
npm error peer react-native-worklets@"^0.6.1 || ^0.7.0 || ^0.8.0" from sonner-native@0.26.1
npm error node_modules/sonner-native
npm error   sonner-native@"*" from the root project
npm error
npm error Fix the upstream dependency conflict, or retry
npm error this command with --force or --legacy-peer-deps
npm error to accept an incorrect (and potentially broken) dependency resolution.
npm error
npm error
```