import Head from 'next/head'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'
import HeroCanvas from '../components/HeroCanvas'
import projects from '../data/projects.json'

export default function Home() {
  const [status, setStatus] = useState(null)

  async function handleContact(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    const body = {
      name: fd.get('name'),
      email: fd.get('email'),
      message: fd.get('message')
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      const j = await res.json()
      if (res.ok) setStatus('sent')
      else setStatus(j.error || 'error')
    } catch (err) {
      setStatus('error')
    }
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <>
      <Head>
        <title>Aria Balaei — Portfolio</title>
        <meta name="description" content="Fun & creative portfolio of Aria Balaei" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />

      <main className="container">
        <section className="hero">
          <div className="hero-left">
            <h1 className="title">Hi, I'm Aria — I make playful web experiences 🌈</h1>
            <p className="lead">Designer, tinkerer, and friendly code explorer. I build delightful things on the web — animated, interactive, and just a little weird.</p>
            <a className="cta" href="#projects">See my work</a>
          </div>
          <div className="hero-right">
            <div style={{width:220}}>
              <HeroCanvas width={220} height={220} />
            </div>
          </div>
        </section>

        <section id="projects" className="projects">
          <h2>Selected Projects</h2>
          <div className="grid">
            {projects.map(p => (
              <ProjectCard key={p.id} title={p.title} desc={p.short} url={`/projects/${p.id}`} />
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Get in touch</h2>
          <form onSubmit={handleContact} className="contact-form">
            <input name="name" placeholder="Your name" required />
            <input name="email" type="email" placeholder="Your email" required />
            <textarea name="message" placeholder="Say hi or pitch a weird idea" required />
            <button type="submit">Send</button>
            <div className="status">{status === 'sending' ? 'Sending…' : status === 'sent' ? 'Thanks! 🎉' : status === 'error' ? 'Oops, try again' : ''}</div>
          </form>
        </section>
      </main>

      <Footer />
    </>
  )
}
