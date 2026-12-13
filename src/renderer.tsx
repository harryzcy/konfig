import styleUrl from '@/style.css?url'
import { reactRenderer } from '@hono/react-renderer'

export const renderer = reactRenderer(({ children }) => {
  return (
    <html>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Konfig</title>
        <meta
          name="description"
          content="Centralized configuration infrastructure"
        />
        <link href={styleUrl} rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
})
