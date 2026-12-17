import Seo from '@/components/common/Seo'
import Container from '@/components/common/Container'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist." noindex />
      <section className="flex min-h-[60vh] items-center py-24">
        <Container className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.18em] text-indigo-600">404</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-neutral-950 sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-md text-neutral-500">The page you're looking for doesn't exist or may have been moved.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button to="/">Go home</Button>
            <Button to="/projects" variant="secondary">View projects</Button>
          </div>
        </Container>
      </section>
    </>
  )
}
