const version = '__VERSION__'
const filename = `castleaf-${version}.zip`

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/download/castleaf.zip') return env.ASSETS.fetch(request)
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
    }
    const head = request.method === 'HEAD'
    const file = head ? await env.RELEASES?.head(filename) : await env.RELEASES?.get(filename)
    if (!file) return Response.redirect(`https://github.com/HePudding/castleaf/releases/download/v${version}/${filename}`, 302)
    return new Response(head ? null : file.body, { headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="castleaf-' + version + '-docs.zip"',
      'Content-Length': String(file.size),
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      'ETag': file.httpEtag
    }})
  }
}
