import pg from 'pg';

const { Pool } = pg;

export const db = {
  query: async (text, params) => {
    console.log('Query executed:', text);
    // Mocking database response for now
    return { rows: [] };
  }
};
