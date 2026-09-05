type Props = {
  message: string
}

export function ErrorBanner({ message }: Props) {
  return (
    <div className="banner" role="alert">
      {message}
    </div>
  )
}
