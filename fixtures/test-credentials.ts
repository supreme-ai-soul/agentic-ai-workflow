export type TestCredentials = {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
};

export function generateUniqueTestCredentials(): TestCredentials {
  const suffix = Date.now();
  return {
    firstName: 'Demo',
    lastName: 'QA',
    userName: `demoqa_user_${suffix}`,
    password: 'ValidPass1!'
  };
}
