import { nextTestSetup } from 'e2e-utils'

describe('typescript-build-output', () => {
  const { next, isNextDeploy, skipped } = nextTestSetup({
    files: __dirname,
    skipStart: true,
    skipDeployment: true,
  })

  if (skipped) {
    return
  }

  if (isNextDeploy) {
    it('should skip', () => {})
    return
  }

  it('should show "Finished TypeScript" message in build output', async () => {
    await next.build()
    expect(next.cliOutput).toContain('Finished TypeScript')
  })

  it('should emit cache-life types during build', async () => {
    await next.build()
    const content = await next.readFile('.next/types/cache-life.d.ts')

    expect(content).toContain(
      'export function cacheLife(profile: "frequent"): void'
    )
  })
})
