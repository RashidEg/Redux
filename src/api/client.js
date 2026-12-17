export async function client(endpoint, { body, ...customConfig } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const config = {
    method: body ? 'POST' : 'GET',
    ...customConfig,
    headers: { ...headers, ...customConfig.headers },
  }
  if (body) config.body = JSON.stringify(body)

  const response = await fetch(endpoint, config)
  const data = await response.json()
  if (response.ok) return { status: response.status, data, headers: response.headers, url: response.url }
  throw new Error(response.statusText)
}

client.get = (endpoint, customConfig = {}) => client(endpoint, { ...customConfig, method: 'GET' })
