const config = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3003',
  JWT_KEY: 'adminToken',
  RESPONSE_FORMAT: {
    success: true,
    message: '',
    data: {},
    error: {}
  }
};

export default config;
