import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        // 테스트 사이트는 검색 색인 대상이 아님
        rules: {
            userAgent: '*',
            disallow: '/',
        },
    };
}
