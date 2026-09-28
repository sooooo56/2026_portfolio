/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // base를 명시해 실행 위치(cwd)와 상관없이 이 프로젝트 소스를 스캔하도록 고정
    '@tailwindcss/postcss': { base: import.meta.dirname },
  },
}

export default config
