import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    searchToggle: {
      enabled: false,
    },
    nav: {
      title: (
        <span className="text-lg font-semibold">
          xymbol<span className="text-fd-primary">.log</span>
        </span>
      ),
      url: '/',
    },
    links: [
      {
        type: 'main',
        text: 'Blog',
        url: '/docs',
      },
    ],
  };
}
