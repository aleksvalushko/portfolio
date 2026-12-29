import type { NextConfig } from 'next';
import { EN } from '@/constants';

const nextConfig: NextConfig = {
	/* config options here */
	cacheComponents: true,
	partialPrefetching: true,
	turbopack: {
		rules: {
			'*.css': {
				loaders: ['@tailwindcss/turbopack'],
				as: '*.css',
			},
		},
	},
	async redirects() {
		return [
			{
				source: '/',
				destination: `/${EN}`,
				permanent: false,
			},
		];
	},
};

export default nextConfig;
