import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import projects from '../../data/projects.json'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function ProjectPage() {
  const router = useRouter()
  const { slug } = router.query

  const project = projects.find(p => p.id === slug)

  if (!project) {
    return (
      <div className="container">
        <Header />
        <main>
          <h1>Project not found</h1>
          <p>Sorry — could not find that project.</p>
          <p><Link href="/">Back home</Link></p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>{project.title} — Aria Balaei</title>
        <meta name="description" content={project.short} />
      </Head>
      <Header />
      <main className="container">
        <section style={{paddingTop: '2rem'}}>
          <h1>{project.title}</h1>
          <p className="lead">{project.description}</p>
          <div style={{marginTop:'1rem'}}>
            <p>{project.content}</p>
          </div>
          <p style={{marginTop:'1rem'}}><Link href="/">← Back to home</Link></p>
        </section>
      </main>
      <Footer />
    </>
  )
}
