const COOKIE = 'aftertaste'
const SESSION_TTL = 1800
const enc = new TextEncoder()
let manifestCache = null

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('')
}

async function safeEqual(a, b) {
  const ha = await hmacHex('cmp', String(a))
  const hb = await hmacHex('cmp', String(b))
  let diff = 0
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i)
  return diff === 0
}

async function sessionSecret(env) {
  if (env.SESSION_SECRET) return String(env.SESSION_SECRET)
  if (!env.VAULT_PIN) return ''
  return hmacHex('aftertaste-derived', String(env.VAULT_PIN).trim())
}

function parseCookie(header, name) {
  if (!header) return ''
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx < 0) continue
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim()
  }
  return ''
}

async function isAuthed(request, env) {
  const secret = await sessionSecret(env)
  if (!secret) return false
  const raw = parseCookie(request.headers.get('Cookie'), COOKIE)
  const dot = raw.indexOf('.')
  if (dot < 1) return false
  const exp = Number(raw.slice(0, dot))
  const sig = raw.slice(dot + 1)
  if (!Number.isFinite(exp) || exp <= Math.floor(Date.now() / 1000)) return false
  const expected = await hmacHex(secret, String(exp))
  return safeEqual(sig, expected)
}

async function issueCookie(request, env) {
  const secret = await sessionSecret(env)
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL
  const sig = await hmacHex(secret, String(exp))
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE}=${exp}.${sig}; Path=/; Max-Age=${SESSION_TTL}; HttpOnly; SameSite=Strict${secure}`
}

async function loadManifest(env, origin) {
  if (manifestCache) return manifestCache
  const res = await env.ASSETS.fetch(new Request(new URL('/_vault/manifest.json', origin)))
  if (!res.ok) return {}
  manifestCache = await res.json()
  return manifestCache
}

function withNoStore(res, extra = {}) {
  const headers = new Headers(res.headers)
  headers.set('Cache-Control', 'no-store')
  for (const [k, v] of Object.entries(extra)) headers.set(k, v)
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
}

export async function onRequest(context) {
  const { request, env } = context
  const url = new URL(request.url)
  const path = url.pathname

  // Never expose internal gated static files directly.
  if (path === '/_vault' || path.startsWith('/_vault/')) {
    return new Response('Not Found', { status: 404 })
  }

  // Unlock endpoint
  if (path === '/api/unlock' && request.method === 'POST') {
    if (request.headers.get('X-Gallery') !== '1') {
      return json({ detail: 'Forbidden.' }, 403)
    }
    const expectedPin = String(env.VAULT_PIN || '').trim()
    if (!expectedPin) {
      return json({ detail: 'Vault PIN not set in Cloudflare Pages yet.' }, 503)
    }
    let body
    try {
      body = await request.json()
    } catch {
      return json({ detail: 'Invalid request.' }, 400)
    }
    const pin = String(body?.pin || '').trim()
    if (!(await safeEqual(pin, expectedPin))) {
      return json({ detail: 'Wrong code. Try again.' }, 401)
    }
    return json({ ok: true }, 200, { 'Set-Cookie': await issueCookie(request, env) })
  }

  // Lock endpoint
  if (path === '/api/lock' && request.method === 'POST') {
    if (request.headers.get('X-Gallery') !== '1') {
      return json({ detail: 'Forbidden.' }, 403)
    }
    const secure = url.protocol === 'https:' ? '; Secure' : ''
    return json({ ok: true }, 200, {
      'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${secure}`,
    })
  }

  const isProtected = path === '/stash' || path.startsWith('/stash/') || path.startsWith('/api/')
  if (!isProtected) {
    return context.next()
  }

  // Require valid signed session cookie for all Vault & API routes.
  if (!(await isAuthed(request, env))) {
    return json({ detail: 'Sign in required.' }, 401)
  }

  if (path === '/api/bgm') {
    return new Response('Not Found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  if (path === '/stash' || path === '/stash/') {
    const res = await env.ASSETS.fetch(new Request(new URL('/_vault/stash.html', url.origin)))
    return withNoStore(res, { 'Content-Type': 'text/html; charset=utf-8' })
  }

  if (path.startsWith('/stash/')) {
    if (path.includes('..')) return new Response('Not Found', { status: 404 })
    const rest = path.slice('/stash/'.length)
    const target = rest.endsWith('/') ? rest + 'index.html' : rest
    const res = await env.ASSETS.fetch(
      new Request(new URL('/_vault/stash/' + target, url.origin), { method: request.method }),
    )
    const ct = res.headers.get('Content-Type') || ''
    if (!res.ok || (!target.endsWith('.html') && ct.includes('text/html'))) {
      return new Response('Not Found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
    }
    return withNoStore(res)
  }

  if (path === '/api/files') {
    if (request.method === 'POST') {
      return json({ detail: 'Uploads work in local mode. Add files locally and push to update the live vault.' }, 400)
    }
    const res = await env.ASSETS.fetch(new Request(new URL('/_vault/files.json', url.origin)))
    return withNoStore(res, { 'Content-Type': 'application/json; charset=utf-8' })
  }

  if (path.startsWith('/api/files/')) {
    const tail = path.slice('/api/files/'.length)
    const isPreview = tail.endsWith('/preview')
    const uid = decodeURIComponent(isPreview ? tail.slice(0, -'/preview'.length) : tail)
    const manifest = await loadManifest(env, url.origin)
    const entry = manifest[uid]
    if (!entry) return json({ detail: 'File not found.' }, 404)

    if (isPreview) {
      if (!entry.preview) return json({ detail: 'Preview unavailable.' }, 404)
      const res = await env.ASSETS.fetch(new Request(new URL('/_vault/previews/' + entry.preview, url.origin)))
      const extra = { 'Content-Type': entry.previewType }
      if (entry.sandbox) extra['Content-Security-Policy'] = "default-src 'none'; sandbox"
      return withNoStore(res, extra)
    }

    const safeName = String(entry.name || uid).replace(/["\r\n]/g, '')
    const headers = {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${safeName}"`,
      'Content-Length': String(entry.size),
      'Cache-Control': 'no-store',
    }
    if (entry.parts.length === 1) {
      const res = await env.ASSETS.fetch(new Request(new URL('/_vault/blobs/' + entry.parts[0], url.origin)))
      return new Response(res.body, { status: res.status, headers })
    }
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for (const part of entry.parts) {
            const r = await env.ASSETS.fetch(new Request(new URL('/_vault/blobs/' + part, url.origin)))
            if (!r.ok || !r.body) throw new Error('Missing chunk')
            const reader = r.body.getReader()
            while (true) {
              const { done, value } = await reader.read()
              if (done) break
              controller.enqueue(value)
            }
          }
          controller.close()
        } catch (err) {
          controller.error(err)
        }
      },
    })
    return new Response(stream, { status: 200, headers })
  }

  return json({ detail: 'Not found.' }, 404)
}
