import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import AdminLayout from '@/layouts/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import Home from '@/pages/Home'

const About = lazy(() => import('@/pages/About'))
const Projects = lazy(() => import('@/pages/Projects'))
const ProjectDetails = lazy(() => import('@/pages/ProjectDetails'))
const Products = lazy(() => import('@/pages/Products'))
const ProductDetails = lazy(() => import('@/pages/ProductDetails'))
const Services = lazy(() => import('@/pages/Services'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const CvPage = lazy(() => import('@/pages/CvPage'))

const AdminLogin = lazy(() => import('@/pages/admin/Login'))
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'))
const ProjectsAdmin = lazy(() => import('@/pages/admin/ProjectsAdmin'))
const ProjectForm = lazy(() => import('@/pages/admin/ProjectForm'))
const ProductsAdmin = lazy(() => import('@/pages/admin/ProductsAdmin'))
const ProductForm = lazy(() => import('@/pages/admin/ProductForm'))
const CategoriesAdmin = lazy(() => import('@/pages/admin/CategoriesAdmin'))
const TechnologiesAdmin = lazy(() => import('@/pages/admin/TechnologiesAdmin'))
const ServicesAdmin = lazy(() => import('@/pages/admin/ServicesAdmin'))
const TestimonialsAdmin = lazy(() => import('@/pages/admin/TestimonialsAdmin'))
const BlogsAdmin = lazy(() => import('@/pages/admin/BlogsAdmin'))
const SocialLinksAdmin = lazy(() => import('@/pages/admin/SocialLinksAdmin'))
const MessagesAdmin = lazy(() => import('@/pages/admin/MessagesAdmin'))
const SettingsAdmin = lazy(() => import('@/pages/admin/SettingsAdmin'))
const AnalyticsAdmin = lazy(() => import('@/pages/admin/AnalyticsAdmin'))

/** Shown while a lazily-loaded page downloads: a slim top progress bar and a content skeleton. */
function PageFallback() {
  return (
    <div role="status" aria-label="Loading page" className="min-h-[60vh]">
      <div className="fixed inset-x-0 top-0 z-[70] h-0.5 overflow-hidden bg-indigo-100">
        <div className="route-progress h-full w-full origin-left bg-indigo-500" />
      </div>
      <div className="mx-auto max-w-6xl animate-pulse px-4 pt-16 sm:px-6 lg:px-8">
        <div className="h-3 w-28 rounded-full bg-neutral-900/[0.06]" />
        <div className="mt-6 h-12 w-3/4 rounded-2xl bg-neutral-900/[0.06]" />
        <div className="mt-4 h-5 w-1/2 rounded-full bg-neutral-900/[0.05]" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="h-72 rounded-2xl bg-neutral-900/[0.05]" />
          <div className="h-72 rounded-2xl bg-neutral-900/[0.05]" />
        </div>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/cv" element={<CvPage />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analytics" element={<AnalyticsAdmin />} />
            <Route path="projects" element={<ProjectsAdmin />} />
            <Route path="projects/new" element={<ProjectForm />} />
            <Route path="projects/:slug/edit" element={<ProjectForm />} />
            <Route path="products" element={<ProductsAdmin />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/:slug/edit" element={<ProductForm />} />
            <Route path="categories" element={<CategoriesAdmin />} />
            <Route path="technologies" element={<TechnologiesAdmin />} />
            <Route path="services" element={<ServicesAdmin />} />
            <Route path="testimonials" element={<TestimonialsAdmin />} />
            <Route path="blogs" element={<BlogsAdmin />} />
            <Route path="social-links" element={<SocialLinksAdmin />} />
            <Route path="messages" element={<MessagesAdmin />} />
            <Route path="settings" element={<SettingsAdmin />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
