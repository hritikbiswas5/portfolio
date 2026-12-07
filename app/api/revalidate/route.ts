import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { parseBody } from 'next-sanity/webhook'

// The site is small, so one full revalidation per publish is acceptable.
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET

  // parseBody validates the `sanity-webhook-signature` header (HMAC) and waits
  // for Content Lake eventual consistency before we re-query. It never logs
  // the body or the secret.
  const { isValidSignature } = await parseBody(request, secret)

  if (isValidSignature !== true) {
    return NextResponse.json({ revalidated: false }, { status: 401 })
  }

  revalidatePath('/', 'layout')

  return NextResponse.json({ revalidated: true })
}
