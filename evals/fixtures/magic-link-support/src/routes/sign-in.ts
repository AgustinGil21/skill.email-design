// GET /sign-in/:token
export async function signIn(token: string, session: Session, tokens: TokenStore) {
  const record = await tokens.consume(token); // deletes the token
  if (!record) return { status: 410, body: 'This link has already been used' };
  await session.create(record.userId);
  return { status: 302, location: '/payroll' };
}
