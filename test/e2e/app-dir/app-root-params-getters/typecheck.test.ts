import { nextTestSetup } from 'e2e-utils'
import { join } from 'path'
import fs from 'fs'

describe('app-root-param-getters - typecheck (simple)', () => {
  const { next } = nextTestSetup({
    files: join(__dirname, 'fixtures', 'simple'),
  })

  it('should generate root-params.d.ts with correct types', async () => {
    const rootParamsTypesPath = join(
      next.testDir,
      '.next',
      'types',
      'root-params.d.ts'
    )

    const content = fs.readFileSync(rootParamsTypesPath, 'utf8')

    // lang and locale should be universal (single root layout branch for [lang]/[locale])
    // but there are also catch-all and optional-catch-all branches, so they're not in ALL root layouts
    expect(content).toContain(
      'export function lang(): Promise<string | undefined>'
    )
    expect(content).toContain(
      'export function locale(): Promise<string | undefined>'
    )

    // path appears in both catch-all and optional-catch-all root layouts
    expect(content).toContain(
      'export function path(): Promise<string[] | undefined>'
    )

    // Should be a proper module declaration
    expect(content).toContain("declare module 'next/root-params'")
  })

  it('should be included via tsconfig glob pattern', async () => {
    // root-params.d.ts is picked up by the {distDir}/types/**/*.ts glob
    // in tsconfig, so no explicit import in next-env.d.ts is needed
    const rootParamsTypesPath = join(
      next.testDir,
      '.next',
      'types',
      'root-params.d.ts'
    )
    expect(fs.existsSync(rootParamsTypesPath)).toBe(true)
  })
})

describe('app-root-param-getters - typecheck (multiple-roots)', () => {
  const { next } = nextTestSetup({
    files: join(__dirname, 'fixtures', 'multiple-roots'),
  })

  it('should generate root-params.d.ts with non-universal param', async () => {
    const rootParamsTypesPath = join(
      next.testDir,
      '.next',
      'types',
      'root-params.d.ts'
    )

    const content = fs.readFileSync(rootParamsTypesPath, 'utf8')

    // id is only in dashboard root layout, not in landing root layout
    // so it should be non-universal → Promise<string | undefined>
    expect(content).toContain(
      'export function id(): Promise<string | undefined>'
    )

    expect(content).toContain("declare module 'next/root-params'")
  })
})
