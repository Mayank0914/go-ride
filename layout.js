export const metadata = {
  title: 'GoRide',
  description: 'Ride sharing application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
