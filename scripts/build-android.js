const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const candidates = [
  process.env.ANDROID_HOME,
  process.env.ANDROID_SDK_ROOT,
  path.join(process.env.HOME || '', 'Library/Android/sdk'),
  '/tmp/android-sdk'
].filter(Boolean);

const androidSdk = candidates.find((candidate) => fs.existsSync(candidate));
const javaCandidates = [
  process.env.JAVA_HOME,
  '/tmp/deborah-jdk21/Contents/Home',
  '/Library/Java/JavaVirtualMachines/jdk-21.jdk/Contents/Home'
].filter(Boolean);
const javaHome = javaCandidates.find((candidate) => fs.existsSync(path.join(candidate, 'bin/java')));

if (!androidSdk) {
  console.error('Android SDK not found. Set ANDROID_HOME or install the Android SDK.');
  process.exit(1);
}
if (!javaHome) {
  console.error('JDK 21 not found. Set JAVA_HOME to JDK 21.');
  process.exit(1);
}

const env = {
  ...process.env,
  ANDROID_HOME: androidSdk,
  ANDROID_SDK_ROOT: androidSdk,
  JAVA_HOME: javaHome
};

const result = spawnSync(path.join(root, 'android/gradlew'), ['assembleDebug', '--no-daemon'], {
  cwd: path.join(root, 'android'),
  env,
  stdio: 'inherit'
});

process.exit(result.status === null ? 1 : result.status);
