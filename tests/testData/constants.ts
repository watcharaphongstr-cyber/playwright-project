//Test data
export const USERS = {
  USERNAME: 'autoTest',
  PASSWORD:  'asd123123',
} as const;

export const URLS = {
  LOGIN:     '/login',
  ACCOUNT: '/account',
} as const;

export const MESSAGES = {
  LOGIN_FAILED:   'Username or password is invalid',
  LOGIN_EMTY_USERNAME:   'Username is required',
  LOGIN_EMTY_PASSWORD:  'Password is required'      
} as const;