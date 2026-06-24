import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.js')

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default withNextIntl(nextConfig)
