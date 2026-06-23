export const metadata = {
  title: "AI Travel Planner",
  description: "AI Powered Travel Planner",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}