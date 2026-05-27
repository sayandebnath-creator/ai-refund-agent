const API_URL =
  process.env.NEXT_PUBLIC_API_URL

export async function sendMessage(
  message: string
) {
  try {
    const response = await fetch(
      `${API_URL}/chat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
        }),
      }
    )

    if (!response.ok) {
      throw new Error(
        'Failed to process request'
      )
    }

    return await response.json()

  } catch (error) {
    console.error(error)

    return {
      reply:
        'Backend service unavailable.',
      logs: [],
    }
  }
}